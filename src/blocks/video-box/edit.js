/**
 * External dependencies
 */
/**
 * External dependencies
 */
import clsx from 'clsx';

/**
 * WordPress dependencies
 */
/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { compose } from '@wordpress/compose';
import { useEffect, Fragment, useState, useMemo, useRef } from '@wordpress/element';
import { RichText, useBlockProps } from '@wordpress/block-editor';
import { Placeholder, Button } from '@wordpress/components';

/**
 * Internal dependencies
 */
import { DefaultImage, BlockContent, addPreviewType, PBGCssLoader, useBlockId } from '@pbg/components';
/**
 * Internal dependencies
 */
import onChangeVideoURL from './index';
import Inspector from './inspector';
import LoadStyles from './styling';

/**
 * Renders a YouTube/Vimeo embed inside a sandboxed iframe.
 * Using sandbox="allow-scripts allow-same-origin" re-establishes the correct
 * HTTP origin (instead of null/blob:) so YouTube/Vimeo accept the embed
 * in the Gutenberg iframed editor canvas.
 */
function VideoSandbox( { embedUrl } ) {
    const sandboxRef = useRef();

    useEffect( () => {
        const iframe = sandboxRef.current;
        if ( ! iframe || ! embedUrl ) {
            return;
        }
        const doc = iframe.contentDocument || iframe.contentWindow?.document;
        if ( doc ) {
            doc.open();
            doc.write(
                `<!DOCTYPE html><html><head><style>*{margin:0;padding:0;box-sizing:border-box}body{background:#000;overflow:hidden}iframe{width:100%;height:100%;border:0;position:absolute;top:0;left:0}</style></head><body><iframe src="${ embedUrl }" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></body></html>`
            );
            doc.close();
        }
    }, [ embedUrl ] );

    return (
        <iframe
            ref={ sandboxRef }
            sandbox="allow-scripts allow-same-origin allow-presentation"
            style={ {
                width: '100%',
                height: '100%',
                border: 0,
                position: 'absolute',
                top: 0,
                left: 0,
            } }
            title="Video Player"
        />
    );
}

function Edit( props ) {
    const { setAttributes, className, clientId, deviceType, attributes } = props;
    const videoboxRef = useRef();
    const [ url, setUrl ] = useState( '' );
    const [ isPlaying, setIsPlaying ] = useState( false );

    const {
        blockId,
        videoType,
        videoURL,
        autoPlay,
        loop,
        controls,
        mute,
        playInline,
        overlay,
        playIcon,
        ratioValue,
        overlayStyles,
        caption,
        uploadCaption,
        description,
        privacyMode,
        hoverEffect,
        thumbnailSize,
        thumbnailSrc,
    } = attributes;

    const blockStyles = useMemo( () => LoadStyles( attributes, deviceType ), [ attributes, deviceType ] );

    /**
     * Fetches and sets the video thumbnail based on video type
     * @param type
     */
    const getVideoThumbnail = async ( type ) => {
        if ( ! videoURL ) {
            return false;
        }

        try {
            let thumbnailUrl = '';

            switch ( type ) {
                case 'youtube': {
                    const videoID = videoURL.includes( '=' )
                        ? videoURL.split( '=' )[ 1 ]?.split( '&' )[ 0 ]
                        : videoURL.split( '/' ).pop();

                    if ( videoID ) {
                        thumbnailUrl = `https://i.ytimg.com/vi/${ videoID }/${ thumbnailSize }.jpg`;
                    }
                    break;
                }

                case 'vimeo': {
                    const videoID = videoURL.startsWith( 'http' )
                        ? videoURL.split( '/video/' )[ 1 ]?.split( '?' )[ 0 ] || videoURL.split( '/' ).pop()
                        : videoURL;

                    if ( videoID ) {
                        const response = await fetch( `https://vimeo.com/api/v2/video/${ videoID }.json` );

                        if ( response.ok ) {
                            const data = await response.json();
                            thumbnailUrl = data[ 0 ]?.thumbnail_large || '';
                        }
                    }
                    break;
                }

                case 'daily': {
                    const videoID = videoURL.includes( '/video/' )
                        ? videoURL.split( '/video/' )[ 1 ]?.split( '?' )[ 0 ]
                        : videoURL;

                    if ( videoID ) {
                        const response = await fetch(
                            `https://api.dailymotion.com/video/${ videoID }?fields=thumbnail_url`
                        );

                        if ( response.ok ) {
                            const data = await response.json();
                            thumbnailUrl = data?.thumbnail_url || '';
                        }
                    }
                    break;
                }
            }

            setAttributes( { thumbnailSrc: thumbnailUrl } );
            return true;
        } catch ( error ) {
            console.error( `Error fetching ${ type } thumbnail:`, error );
            return false;
        }
    };

    /**
     * Generates YouTube loop parameter with playlist
     */
    const getLoopParameter = () => {
        if ( ! loop || videoType !== 'youtube' ) {
            return loop ? '1' : '0';
        }

        try {
            let videoId = '';

            if ( videoURL.startsWith( 'http' ) ) {
                const urlObj = new URL( videoURL.trim() );
                videoId = urlObj.searchParams.get( 'v' ) || urlObj.pathname.split( '/' ).pop();
            } else {
                videoId = videoURL;
            }

            return videoId ? `1&playlist=${ videoId }` : '1';
        } catch ( error ) {
            console.error( 'Error processing YouTube loop:', error );
            return '1';
        }
    };

    /**
     * Builds the embed URL with parameters for the video type.
     * @param withAutoplay
     */
    const getEmbedUrl = ( withAutoplay = false ) => {
        const videoSrc = onChangeVideoURL( videoType, videoURL, privacyMode );
        if ( ! videoSrc ) {
            return '';
        }

        const muteParam = videoType === 'vimeo' ? 'muted' : 'mute';
        const separator = videoSrc.includes( '?' ) ? '&' : '?';
        const autoPlayValue = withAutoplay ? 1 : autoPlay ? 1 : 0;

        const params =
            videoType === 'youtube'
                ? [
                      `autoplay=${ autoPlayValue }`,
                      `loop=${ getLoopParameter() }`,
                      `mute=${ mute ? 1 : 0 }`,
                      `rel=0`,
                      `controls=${ controls ? 1 : 0 }`,
                      `playsinline=${ playInline ? 1 : 0 }`,
                  ].join( '&' )
                : [
                      `autoplay=${ withAutoplay || autoPlay }`,
                      `loop=${ loop }`,
                      `${ muteParam }=${ mute }`,
                      `controls=${ controls }`,
                      `playsinline=${ playInline }`,
                  ].join( '&' );

        return `${ videoSrc }${ separator }${ params }`;
    };

    /**
     * Initializes video box: resets state, fetches thumbnail, handles autoplay
     */
    const initVideoBox = () => {
        if ( ! videoURL || ! videoType ) {
            return;
        }

        // Reset playing state on re-init
        setIsPlaying( false );

        // Fetch video thumbnail
        getVideoThumbnail( videoType );

        // Trigger autoplay if enabled
        if ( autoPlay ) {
            setIsPlaying( true );
        }
    };

    /**
     * Handles video box click: shows iframe (for external) or plays video (for self-hosted)
     */
    const handleBoxClick = () => {
        if ( ! videoURL ) {
            return;
        }

        const isSelfHosted = videoType === 'self';

        if ( ! isSelfHosted ) {
            // For external videos, toggle React state to render the iframe in JSX
            setIsPlaying( true );
        } else {
            // For self-hosted videos, play the video element directly
            const videoBox = videoboxRef.current;
            if ( ! videoBox ) {
                return;
            }

            videoBox.classList.add( 'video-overlay-false' );

            const overlayEl = videoBox.querySelector( '.premium-video-box__overlay' );
            if ( overlayEl ) {
                overlayEl.style.opacity = 0;
            }

            const video = videoBox.querySelector( 'video' );
            if ( video ) {
                setTimeout( () => {
                    video?.play()?.catch( ( error ) => {
                        console.error( 'Error playing video:', error );
                    } );
                }, 300 );
            }
        }
    };

    useBlockId( props, 'premium-video-box' );

    useEffect( () => {
        initVideoBox();
    }, [ videoType, videoURL, autoPlay, loop, mute, privacyMode, overlay, thumbnailSize, controls ] );

    // Determine if overlay should be hidden (video is playing)
    const isSelfHosted = videoType === 'self';
    const showOverlay = ! isPlaying || isSelfHosted;

    return (
        <Fragment>
            <Inspector attributes={ attributes } setAttributes={ setAttributes } />
            <div
                { ...useBlockProps( {
                    className: clsx( className, `premium-video-box ${ blockId }` ),
                } ) }
                style={ { ...props.style } }
            >
                <PBGCssLoader { ...{ blockStyles } } />
                <div
                    className={ `premium-video-box video-overlay-${
                        showOverlay ? overlay : false
                    } premium-aspect-ratio-${ ratioValue }` }
                    ref={ videoboxRef }
                >
                    { ! videoURL && 'self' !== videoType && (
                        <Placeholder
                            label={ __( 'Video Box', 'premium-blocks-for-gutenberg' ) }
                            instructions={ __( 'Enter URL For Video', 'premium-blocks-for-gutenberg' ) }
                            className={ className }
                        >
                            <form
                                onSubmit={ ( e ) => {
                                    e.preventDefault();
                                    setAttributes( { videoURL: url } );
                                } }
                            >
                                <input
                                    type="url"
                                    value={ url }
                                    className="components-placeholder__input"
                                    aria-label={ __( 'Video Box', 'premium-blocks-for-gutenberg' ) }
                                    placeholder={ __( 'Enter URL to embed here…', 'premium-blocks-for-gutenberg' ) }
                                    onChange={ ( e ) => setUrl( e.target.value ) }
                                />
                                <Button isPrimary disabled={ ! url } type="submit">
                                    { __( 'Embed', 'premium-blocks-for-gutenberg' ) }
                                </Button>
                            </form>
                        </Placeholder>
                    ) }
                    { ! videoURL && 'self' === videoType && (
                        <p>{ __( 'Select Video in the Block Settings Panel', 'premium-blocks-for-gutenberg' ) }</p>
                    ) }
                    { videoURL && (
                        <BlockContent blockProps={ props }>
                            <div className={ `premium-video-box__container` } onClick={ () => handleBoxClick() }>
                                <div className={ `premium-video-box-inner-wrap` }>
                                    <div
                                        className={ `premium-video-box-video-container` }
                                        style={ isPlaying && ! isSelfHosted ? { background: '#000' } : {} }
                                    >
                                        { 'self' === videoType && (
                                            <video
                                                src={ videoURL }
                                                loop={ loop }
                                                muted={ mute }
                                                autoPlay={ autoPlay }
                                                controls={ controls }
                                                playsInline={ playInline }
                                            />
                                        ) }
                                        { isPlaying && 'self' !== videoType && videoURL && (
                                            <VideoSandbox embedUrl={ getEmbedUrl( true ) } />
                                        ) }
                                    </div>
                                    { showOverlay && (
                                        <>
                                            { overlay && overlayStyles?.[ 0 ]?.overlayImgURL ? (
                                                <div className={ `premium-video-box__overlay ${ hoverEffect }` } />
                                            ) : (
                                                thumbnailSrc && (
                                                    <div
                                                        className={ `premium-video-box__overlay-image premium-video-box__overlay ${ hoverEffect }` }
                                                    />
                                                )
                                            ) }
                                            { overlay && ! overlayStyles?.[ 0 ]?.overlayImgURL && ! thumbnailSrc && (
                                                <DefaultImage
                                                    className={ `premium-video-box-image-container-block ${ hoverEffect }` }
                                                />
                                            ) }
                                        </>
                                    ) }
                                    { playIcon && showOverlay && (
                                        <div className={ `premium-video-box__play` }>
                                            <svg
                                                className="premium-video-box__play_icon"
                                                fill="#000000"
                                                height="800px"
                                                width="800px"
                                                version="1.1"
                                                id="Layer_1"
                                                xmlns="http://www.w3.org/2000/svg"
                                                xlink="http://www.w3.org/1999/xlink"
                                                viewBox="0 0 330 330"
                                                space="preserve"
                                            >
                                                <path
                                                    id="XMLID_308_"
                                                    d="M37.728,328.12c2.266,1.256,4.77,1.88,7.272,1.88c2.763,0,5.522-0.763,7.95-2.28l240-149.999
                                            c4.386-2.741,7.05-7.548,7.05-12.72c0-5.172-2.664-9.979-7.05-12.72L52.95,2.28c-4.625-2.891-10.453-3.043-15.222-0.4
                                            C32.959,4.524,30,9.547,30,15v300C30,320.453,32.959,325.476,37.728,328.12z"
                                                />
                                            </svg>
                                        </div>
                                    ) }
                                    { description && (
                                        <div className={ `premium-video-box__desc` }>
                                            <RichText
                                                tagName="span"
                                                className={ `premium-video-box__desc_text` }
                                                value={ description }
                                                placeholder="Add Description"
                                                onChange={ ( newText ) =>
                                                    setAttributes( {
                                                        description: newText,
                                                    } )
                                                }
                                            />
                                        </div>
                                    ) }
                                </div>
                            </div>
                            <div className={ `premium-video-box__caption` }>
                                { 'self' === videoType ? (
                                    <RichText
                                        tagName="span"
                                        className={ `premium-video-box__caption_text` }
                                        value={ uploadCaption }
                                        placeholder="Add caption"
                                        allowedformats={ [] }
                                        onChange={ ( newText ) =>
                                            setAttributes( {
                                                uploadCaption: newText,
                                            } )
                                        }
                                    />
                                ) : (
                                    <RichText
                                        tagName="span"
                                        className={ `premium-video-box__caption_text` }
                                        value={ caption }
                                        placeholder="Add caption"
                                        allowedformats={ [] }
                                        onChange={ ( newText ) =>
                                            setAttributes( {
                                                caption: newText,
                                            } )
                                        }
                                    />
                                ) }
                            </div>
                        </BlockContent>
                    ) }
                </div>
            </div>
        </Fragment>
    );
}
export default compose( addPreviewType )( Edit );
