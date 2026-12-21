/**
 * SVG Draw: draws the strokes of an SVG on browser APIs only ( stroke dashes and requestAnimationFrame ).
 *
 * It keeps the behaviour the block had up to 2.3.22, measured on that version:
 * - Each shape's visible stroke runs from the start point to the whole shape ( from the whole shape down to the
 *   end point when reversed ), easing out ( quadratic ). Shapes draw one after another, each in speed / count
 *   seconds, or all together in speed seconds.
 * - "Colours after draw" blend fill and stroke over half a second once the drawing ends.
 * - Loop repeats after the loop delay; yoyo plays every second round backwards.
 * - Viewport: plays when the block's top passes the start line. With "restart" it also pauses once the block has
 *   left the top of the screen, plays again when it comes back, and plays backwards when scrolled back above the
 *   start line.
 * - Scroll: the drawing follows the scroll from the offset line over "duration" × 1000 pixels ( one and a half
 *   screens when the duration is 0 ), catching up over duration × 10 seconds. Changes in the first half second,
 *   and those caused by loading or resizing the page, are applied at once.
 * - Hover: plays while the pointer is on the drawing and pauses when it leaves.
 *
 * Visitors who ask their system for reduced motion see the drawing's end state, with no animation.
 */

export const SVG_DRAW_SHAPES = 'path, circle, rect, square, ellipse, polyline, polygon, line';

const FILL_DURATION = 0.5;
// Scroll changes in this time after the start are applied at once, as they were in 2.3.22.
const STARTUP = 500;

// Block defaults ( blocks-config/svg-draw/block.json ), for settings saved by older versions without them.
const DEFAULTS = {
    reverse: false,
    action: 'viewport',
    startPoint: 0,
    endPoint: 0,
    speed: 3,
    loop: false,
    yoyoEffect: false,
    // Settings saved before the loop delay existed repeated without a delay in 2.3.22 ( new blocks save 1 ).
    loopDelay: 0,
    drawAllTogether: false,
    fillAfterDraw: false,
    restart: false,
    restartDelay: 0.3,
    startPosition: 'center',
    offset: 50,
    afterDrawStrokeColor: '',
    afterDrawFillColor: '',
};

const easeOutQuad = ( p ) => 1 - ( 1 - p ) * ( 1 - p );
const easeOutExpo = ( p ) => ( p >= 1 ? 1 : 1 - Math.pow( 2, -10 * p ) );
const clamp = ( value, min, max ) => Math.min( max, Math.max( min, value ) );
const toNumber = ( value, fallback ) => {
    const number = parseFloat( value );
    return Number.isFinite( number ) ? number : fallback;
};

// The stroke length in the shape's own units; Chrome under-measures circles, so they are computed.
function strokeLength( shape ) {
    if ( 'circle' === shape.tagName.toLowerCase() && shape.r ) {
        return 2 * Math.PI * shape.r.baseVal.value;
    }
    try {
        return shape.getTotalLength();
    } catch {
        return 0;
    }
}

// How much a "non-scaling-stroke" shape is scaled on screen: its dashes are measured in screen pixels.
function screenScale( element ) {
    const matrix = element.getScreenCTM && element.getScreenCTM();
    if ( ! matrix ) {
        return 1;
    }
    return ( Math.hypot( matrix.a, matrix.b ) + Math.hypot( matrix.c, matrix.d ) ) / 2;
}

// [ r, g, b, a ] of a computed colour, or null when it is not a plain colour ( "none", a gradient ).
function parseColor( value ) {
    const match = /^rgba?\(([^)]+)\)$/.exec( value || '' );
    if ( ! match ) {
        return null;
    }
    const parts = match[ 1 ].split( ',' ).map( ( part ) => parseFloat( part ) );
    return [ parts[ 0 ], parts[ 1 ], parts[ 2 ], parts.length > 3 ? parts[ 3 ] : 1 ];
}

// The computed value of a colour setting for this shape, resolving variables and named colours.
function resolveColor( win, shape, property, value ) {
    if ( ! value ) {
        return null;
    }
    const inline = shape.style[ property ];
    shape.style[ property ] = value;
    const resolved = win.getComputedStyle( shape )[ property ];
    shape.style[ property ] = inline;
    return resolved;
}

function mixColor( from, to, share ) {
    const channel = ( i ) => from[ i ] + ( to[ i ] - from[ i ] ) * share;
    return `rgba(${ Math.round( channel( 0 ) ) }, ${ Math.round( channel( 1 ) ) }, ${ Math.round(
        channel( 2 )
    ) }, ${ +channel( 3 ).toFixed( 4 ) })`;
}

// Shows the share ( 0 to 1 ) of a shape's stroke, from its start; the whole stroke is the shape's own styling.
function showStroke( shape, share ) {
    const style = shape.element.style;
    if ( share >= 1 ) {
        style.strokeDasharray = shape.inline.strokeDasharray;
        style.strokeDashoffset = shape.inline.strokeDashoffset;
        return;
    }
    const length = shape.nonScaling ? shape.length * screenScale( shape.element ) : shape.length;
    if ( share <= 0 ) {
        // No stroke: one empty dash every 2 × ( length + 1 ), shifted to sit a pixel beyond both ends of the
        // shape, so round or square line caps draw no dot.
        style.strokeDasharray = `0px, ${ 2 * ( length + 1 ) }px`;
        style.strokeDashoffset = `${ length + 1 }px`;
    } else {
        // The drawn part from the start, then a gap as long as the shape.
        style.strokeDasharray = `${ share * length }px, ${ length }px`;
        style.strokeDashoffset = '0px';
    }
}

/**
 * Starts the drawing of one block.
 *
 * @param {Object}  options
 * @param {Element} options.root     Element that holds the SVG.
 * @param {Element} options.trigger  Element whose position starts the viewport and scroll drawings.
 * @param {Object}  options.settings The block's svgDraw attribute.
 * @return {{destroy: Function}|null} Null when there is no SVG or nothing to draw.
 */
export function createSvgDraw( { root, trigger, settings } ) {
    const icon = root && root.querySelector( 'svg' );
    if ( ! icon ) {
        return null;
    }
    const elements = Array.from( icon.querySelectorAll( SVG_DRAW_SHAPES ) );
    if ( ! elements.length ) {
        return null;
    }

    const win = root.ownerDocument.defaultView;
    const config = { ...DEFAULTS, ...( settings || {} ) };
    const speed = Math.max( 0, toNumber( config.speed, DEFAULTS.speed ) );
    const from = config.reverse ? 1 : clamp( toNumber( config.startPoint, 0 ) / 100, 0, 1 );
    const to = config.reverse ? clamp( toNumber( config.endPoint, 0 ) / 100, 0, 1 ) : 1;
    const each = config.drawAllTogether ? speed : speed / elements.length;
    const duration = speed + ( config.fillAfterDraw ? FILL_DURATION : 0 );

    const shapes = elements.map( ( element ) => {
        const computed = win.getComputedStyle( element );
        const colors = {};
        if ( config.fillAfterDraw ) {
            [
                [ 'fill', config.afterDrawFillColor ],
                [ 'stroke', config.afterDrawStrokeColor ],
            ].forEach( ( [ property, value ] ) => {
                const target = resolveColor( win, element, property, value );
                if ( target ) {
                    colors[ property ] = { from: parseColor( computed[ property ] ), to: parseColor( target ), target };
                }
            } );
        }
        return {
            element,
            length: strokeLength( element ),
            nonScaling: 'non-scaling-stroke' === element.getAttribute( 'vector-effect' ),
            colors,
            inline: {
                strokeDasharray: element.style.strokeDasharray,
                strokeDashoffset: element.style.strokeDashoffset,
                fill: element.style.fill,
                stroke: element.style.stroke,
            },
        };
    } );

    // Draws the state at a time ( seconds ) on the drawing's timeline.
    const render = ( time ) => {
        const colorShare = easeOutQuad( clamp( ( time - speed ) / FILL_DURATION, 0, 1 ) );
        shapes.forEach( ( shape, index ) => {
            const begin = config.drawAllTogether ? 0 : index * each;
            const progress = each > 0 ? clamp( ( time - begin ) / each, 0, 1 ) : Number( time >= begin );
            showStroke( shape, from + ( to - from ) * easeOutQuad( progress ) );

            Object.keys( shape.colors ).forEach( ( property ) => {
                const color = shape.colors[ property ];
                if ( colorShare <= 0 ) {
                    shape.element.style[ property ] = shape.inline[ property ];
                } else if ( colorShare >= 1 || ! color.from || ! color.to ) {
                    shape.element.style[ property ] = color.target;
                } else {
                    shape.element.style[ property ] = mixColor( color.from, color.to, colorShare );
                }
            } );
        } );
    };

    const cleanups = [];
    const listen = ( target, type, handler, options ) => {
        target.addEventListener( type, handler, options );
        cleanups.push( () => target.removeEventListener( type, handler, options ) );
    };
    const controller = {
        destroy() {
            cleanups.forEach( ( cleanup ) => cleanup() );
            shapes.forEach( ( shape ) => Object.assign( shape.element.style, shape.inline ) );
        },
    };

    if ( win.matchMedia && win.matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) {
        render( duration );
        return controller;
    }

    // One animation-frame loop drives playback and scroll catch-up.
    let frame = 0;
    let onFrame = null;
    const requestFrame = () => {
        if ( ! frame ) {
            frame = win.requestAnimationFrame( ( now ) => {
                frame = 0;
                if ( onFrame && onFrame( now ) ) {
                    requestFrame();
                }
            } );
        }
    };
    cleanups.push( () => frame && win.cancelAnimationFrame( frame ) );

    if ( 'scroll' === config.action ) {
        const distanceSetting = toNumber( config.restartDelay, 0 );
        const smoothing = distanceSetting * 10 * 1000;
        const startShare = toNumber( config.offset, DEFAULTS.offset ) / 100;
        const startupEnds = win.performance.now() + STARTUP;
        let width = win.innerWidth;
        let current = 0;
        let move = null;
        let lastFrame = null;

        const target = () => {
            const distance = distanceSetting ? distanceSetting * 1000 : 1.5 * win.innerHeight;
            const top = trigger.getBoundingClientRect().top;
            return clamp( ( win.innerHeight * startShare - top ) / distance, 0, 1 );
        };
        onFrame = ( now ) => {
            if ( ! move ) {
                lastFrame = null;
                return false;
            }
            if ( null === move.start ) {
                move.start = now;
            }
            lastFrame = now;
            const share = clamp( ( now - move.start ) / smoothing, 0, 1 );
            current = move.from + ( move.to - move.from ) * easeOutExpo( share );
            render( current * duration );
            if ( share >= 1 ) {
                move = null;
                lastFrame = null;
                return false;
            }
            return true;
        };
        const update = ( event ) => {
            const next = target();
            if ( next === ( move ? move.to : current ) ) {
                return;
            }
            // Loading, and a resize that changes the width, re-measure the page; the drawing jumps there.
            const resized = event && 'resize' === event.type && win.innerWidth !== width;
            width = win.innerWidth;
            if (
                smoothing <= 0 ||
                win.performance.now() < startupEnds ||
                resized ||
                ( event && 'load' === event.type )
            ) {
                move = null;
                current = next;
                render( current * duration );
                return;
            }
            // A new target while catching up starts from where the last frame left the drawing, at that time.
            move = { from: current, to: next, start: move ? lastFrame : null };
            requestFrame();
        };

        render( 0 );
        update();
        listen( win, 'scroll', update, { passive: true, capture: true } );
        listen( win, 'resize', update );
        listen( win, 'load', update );
        return controller;
    }

    // Playback of the timeline: viewport and hover.
    const loop = !! config.loop;
    const repeatDelay = Math.max( 0, toNumber( config.loopDelay, 0 ) );
    const cycle = duration + repeatDelay;
    let elapsed = 0;
    let direction = 0;
    let last = null;

    const timeAt = ( total ) => {
        if ( ! loop || cycle <= 0 ) {
            return Math.min( total, duration );
        }
        const round = Math.floor( total / cycle );
        const time = Math.min( total - round * cycle, duration );
        return config.yoyoEffect && round % 2 ? duration - time : time;
    };
    onFrame = ( now ) => {
        if ( ! direction ) {
            last = null;
            return false;
        }
        const step = null === last ? 0 : ( now - last ) / 1000;
        last = now;
        const end = loop && cycle > 0 ? Infinity : duration;
        elapsed = clamp( elapsed + step * direction, 0, end );
        render( timeAt( elapsed ) );
        if ( ( direction > 0 && elapsed >= end ) || ( direction < 0 && elapsed <= 0 ) ) {
            direction = 0;
            last = null;
            return false;
        }
        return true;
    };
    const play = () => {
        direction = 1;
        requestFrame();
    };
    const reverse = () => {
        direction = -1;
        requestFrame();
    };
    const pause = () => {
        direction = 0;
    };

    render( 0 );

    // Browsers stop animation frames in a hidden tab; on return the drawing goes on from where it stopped.
    listen( root.ownerDocument, 'visibilitychange', () => {
        last = null;
    } );

    if ( 'hover' === config.action ) {
        listen( icon, 'mouseenter', play );
        listen( icon, 'mouseleave', pause );
        return controller;
    }

    // Viewport: 0 before the start line, 1 on screen, 2 once the block has left the top of the screen.
    const startLines = {
        top: 0,
        center: 0.5,
        custom: toNumber( config.offset, DEFAULTS.offset ) / 100,
    };
    const startShare = startLines[ config.startPosition ] ?? 0.5;
    const actions = config.restart
        ? { enter: play, leave: pause, enterBack: play, leaveBack: reverse }
        : { enter: play };
    let state = 0;
    const check = () => {
        const box = trigger.getBoundingClientRect();
        let next = 1;
        if ( box.top > win.innerHeight * startShare ) {
            next = 0;
        } else if ( box.bottom <= 0 ) {
            next = 2;
        }
        while ( state < next ) {
            state += 1;
            const action = 1 === state ? actions.enter : actions.leave;
            if ( action ) {
                action();
            }
        }
        while ( state > next ) {
            state -= 1;
            const action = 1 === state ? actions.enterBack : actions.leaveBack;
            if ( action ) {
                action();
            }
        }
    };

    check();
    listen( win, 'scroll', check, { passive: true, capture: true } );
    listen( win, 'resize', check );
    listen( win, 'load', check );
    return controller;
}
