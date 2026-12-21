/**
 * External dependencies
 */
import clsx from "clsx";
import Typed from "typed.js";
/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose } from "@wordpress/compose";
import { useEffect, Fragment, useRef, useMemo } from "@wordpress/element";
import { useBlockProps } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import { BlockContent, addPreviewType, PBGCssLoader, useBlockId } from "@pbg/components";

import { getPaddingCss, getMarginCss } from "@pbg/helpers";
import Inspector from "./inspector";
import LoadStyles from "./styling";

const highlightedSVGs = {
    circle: '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M325,18C228.7-8.3,118.5,8.3,78,21C22.4,38.4,4.6,54.6,5.6,77.6c1.4,32.4,52.2,54,142.6,63.7 c66.2,7.1,212.2,7.5,273.5-8.3c64.4-16.6,104.3-57.6,33.8-98.2C386.7-4.9,179.4-1.4,126.3,20.7"></path></svg>',
    wavy: '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M3,146.1c17.1-8.8,33.5-17.8,51.4-17.8c15.6,0,17.1,18.1,30.2,18.1c22.9,0,36-18.6,53.9-18.6 c17.1,0,21.3,18.5,37.5,18.5c21.3,0,31.8-18.6,49-18.6c22.1,0,18.8,18.8,36.8,18.8c18.8,0,37.5-18.6,49-18.6c20.4,0,17.1,19,36.8,19 c22.9,0,36.8-20.6,54.7-18.6c17.7,1.4,7.1,19.5,33.5,18.8c17.1,0,47.2-6.5,61.1-15.6"></path></svg>',
    underline:
        '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M7.7,145.6C109,125,299.9,116.2,401,121.3c42.1,2.2,87.6,11.8,87.3,25.7"></path></svg>',
    double: '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M5,125.4c30.5-3.8,137.9-7.6,177.3-7.6c117.2,0,252.2,4.7,312.7,7.6"></path><path d="M26.9,143.8c55.1-6.1,126-6.3,162.2-6.1c46.5,0.2,203.9,3.2,268.9,6.4"></path></svg>',
    zigzag: '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M9.3,127.3c49.3-3,150.7-7.6,199.7-7.4c121.9,0.4,189.9,0.4,282.3,7.2C380.1,129.6,181.2,130.6,70,139 c82.6-2.9,254.2-1,335.9,1.3c-56,1.4-137.2-0.3-197.1,9"></path></svg>',
    strike: '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M3,75h493.5"></path></svg>',
    cross: '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M497.4,23.9C301.6,40,155.9,80.6,4,144.4"></path><path d="M14.1,27.6c204.5,20.3,393.8,74,467.3,111.7"></path></svg>',
    diagonal:
        '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M7,2.1C157.5,31.2,300.2,77,432.7,125.2c20.3,7.4,40.4,15,60.3,22.7"></path></svg>',
    doubleLine:
        '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M495,8.7C330.7,2.1,165.9,7.7,2.8,25.5"></path><path d="M3,145c163.2-14.8,327.7-19.5,491.8-13.9"></path></svg>',
};

function Edit(props) {
    const { attributes, setAttributes, className, clientId, deviceType } =
        props;

    const typedElementRef = useRef(null);
    const typedInstanceRef = useRef(null);
    const animationRef = useRef(null);
    const blockRef = useRef(null);
    const intervalRef = useRef(null);
    const timeoutRef = useRef(null);
    const currentRef = useRef(0);
    const isInitialRender = useRef(true);

    const {
        blockId,
        prefix,
        suffix,
        repeaterFancyText,
        effect,
        loop,
        cursorShow,
        cursorMark,
        typeSpeed,
        backdelay,
        startdelay,
        backSpeed,
        animationSpeed,
        pauseTime,
        hoverPause,
        fancyMargin,
        fancyPadding,
        fancyTag,
        highlightedEffect,
        animationStyles,
        highlightedText,
        highlightedAnimationSpeed,
        highlightedAnimationDelay,
    } = attributes;

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType]
    );

    useBlockId(props, "premium-fancy-text");

    // Handle highlighted animation in editor
    useEffect(() => {
        if (animationStyles === "highlighted" && animationRef.current) {
            const highlightedElement = animationRef.current;

            // Add pbg-highlighted-draw-shape class to start animation
            highlightedElement.classList.add("pbg-highlighted-draw-shape");

            // Set up continuous animation loop
            const animationSpeed = highlightedAnimationSpeed || 3;
            const animationDelay = highlightedAnimationDelay || 4;
            const intervalDuration = (animationSpeed + animationDelay) * 1000;

            const animationInterval = setInterval(() => {
                highlightedElement.classList.add("pbg-highlighted-hide-shape");

                setTimeout(() => {
                    highlightedElement.classList.remove(
                        "pbg-highlighted-hide-shape"
                    );
                }, 1000);
            }, intervalDuration);

            return () => {
                clearInterval(animationInterval);
                highlightedElement.classList.remove(
                    "pbg-highlighted-draw-shape",
                    "pbg-highlighted-hide-shape"
                );
            };
        }
    }, [
        animationStyles,
        highlightedAnimationSpeed,
        highlightedAnimationDelay,
        fancyTag,
    ]);

    const handleAnimation = () => {
        if (!animationRef.current) return;

        const children = animationRef.current.children;

        for (const element of children) {
            element.setAttribute("class", "");
        }

        const currentElement = children[currentRef.current];
        if (!currentElement) return;

        const elementWidth = currentElement.offsetWidth;
        currentElement.classList.add("is-visible");

        if (animationRef.current) {
            animationRef.current.style.width = `${elementWidth + 5}px`;
        }

        if (effect === "clip") {
            timeoutRef.current = setTimeout(() => {
                if (animationRef.current)
                    animationRef.current.style.width = `0px`;
            }, pauseTime - animationSpeed);

            currentRef.current = (currentRef.current + 1) % children.length;
        } else if (effect === "slide") {
            currentElement.classList.add("fancy-slide-in");

            timeoutRef.current = setTimeout(() => {
                currentElement.classList.add("fancy-slide-out");
            }, pauseTime - animationSpeed);

            currentRef.current = (currentRef.current + 1) % children.length;
        } else if (effect === "letter-flow") {
            const doc = blockRef.current?.ownerDocument ?? document;
            Array.from(children).forEach((word) => {
                const letters = word.textContent.split("");
                word.textContent = "";

                letters.forEach((letter) => {
                    const span = doc.createElement("span");
                    span.style.transitionDuration = `${animationSpeed / letters.length
                        }ms`;
                    span.textContent = letter;
                    word.appendChild(span);
                });
            });

            currentRef.current = (currentRef.current + 1) % children.length;
            const nextElement = children[currentRef.current];
            const currentLetters = Array.from(currentElement.children);
            const nextLetters = Array.from(nextElement.children);

            currentLetters.forEach((letter, index) => {
                timeoutRef.current = setTimeout(() => {
                    letter.classList.add("letter-flow-out");
                }, pauseTime - animationSpeed + index * 0.25 * (animationSpeed / currentLetters.length));
            });

            nextLetters.forEach((letter, index) => {
                timeoutRef.current = setTimeout(() => {
                    letter.classList.add("letter-flow-in");
                    if (animationRef.current) {
                        animationRef.current.style.width = `${nextElement.offsetWidth}px`;
                    }
                }, pauseTime - animationSpeed + index * 0.25 * (animationSpeed / currentLetters.length));
            });
        } else {
            currentElement.classList.add(`fancy-${effect}`);
            currentRef.current = (currentRef.current + 1) % children.length;
        }
    };

    const renderFancyText = () => {
        if (!repeaterFancyText) return null;

        // Typed.js writes the words and the cursor with innerHTML. Escaping "<"
        // keeps them text, as on the front end, where no markup is parsed.
        const asText = (value) => String(value ?? "").replace(/</g, "&lt;");

        let txt = repeaterFancyText.map((item) => {
            return asText(item.title);
        });

        if (animationStyles === "text" && effect === "typing") {
            const options = {
                strings: txt,
                typeSpeed: typeSpeed,
                backSpeed: backSpeed,
                backDelay: backdelay,
                startDelay: startdelay,
                loop: loop,
                showCursor: cursorShow,
                cursorChar:
                    asText(
                        Array.from(String(cursorMark ?? ""))
                            .slice(0, 32)
                            .join("")
                    ) || "|",
            };
            typedInstanceRef.current = new Typed(
                typedElementRef.current,
                options
            );
        }
    };

    const handleMouseEnter = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            if (effect === "clip" || effect === "slide") {
                clearTimeout(timeoutRef.current);
            }
        }
    };

    const handleMouseLeave = () => {
        if (animationStyles === "text" && effect !== "typing") {
            intervalRef.current = setInterval(() => {
                handleAnimation();
            }, pauseTime);

            if (effect === "clip") {
                timeoutRef.current = setTimeout(() => {
                    if (animationRef.current) {
                        animationRef.current.style.width = "0px";
                    }
                }, pauseTime - animationSpeed);
            }
        }
    };

    useEffect(() => {
        if (animationStyles === "text" && effect == "typing") {
            renderFancyText();
        }

        return () => {
            if (typedInstanceRef.current) {
                typedInstanceRef.current.destroy();
            }
        };
    }, [
        animationStyles,
        effect,
        repeaterFancyText,
        cursorMark,
        typeSpeed,
        backSpeed,
        backdelay,
        startdelay,
        loop,
        cursorShow,
        fancyTag,
    ]);

    useEffect(() => {
        if (effect === "letter-flow") {
            setAttributes({ animationSpeed: 1000 });
        }

        if (!isInitialRender.current && animationRef.current) {
            currentRef.current = 0;
            animationRef.current.style.removeProperty("width");
            const children = animationRef.current.children;

            for (const element of children) {
                element.setAttribute("class", "");
            }

            if (effect === "letter-flow") {
                Array.from(children)?.forEach((word) => {
                    word.setAttribute("class", "");
                });
            }
            clearTimeout(timeoutRef.current);
            handleAnimation();
        }
    }, [effect, animationStyles === "text"]);

    useEffect(() => {
        if (animationStyles === "text" && effect !== "typing") {
            if (isInitialRender.current) {
                handleAnimation();
                isInitialRender.current = false;
            }

            intervalRef.current = setInterval(() => {
                handleAnimation();
            }, pauseTime);
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [
        effect,
        pauseTime,
        animationSpeed,
        hoverPause,
        isInitialRender.current,
        fancyTag,
        animationStyles,
    ]);

    return (
        <Fragment key={animationStyles}>
            <Inspector attributes={attributes} setAttributes={setAttributes} />
            <div
                {...useBlockProps({
                    className: clsx(className, `premium-fancy-text ${blockId}`),
                    ref: blockRef,
                })}
                style={{
                    ...props.style,
                    ...getPaddingCss(fancyPadding, deviceType),
                    ...getMarginCss(fancyMargin, deviceType),
                }}
            >
                <PBGCssLoader {...{ blockStyles }} />
                <BlockContent blockProps={props}>
                    {animationStyles === "text"
                        ? effect === "typing"
                            ? React.createElement(
                                fancyTag,
                                {
                                    id: `${blockId}`,
                                    className: `premium-fancy-text`,
                                    "data-effect": `${effect}`,
                                    "data-strings": `${repeaterFancyText.map(
                                        (item) => {
                                            return item.title;
                                        }
                                    )}`,
                                    "data-typespeed": `${typeSpeed}`,
                                    "data-backspeed": `${backSpeed}`,
                                    "data-startdelay": `${startdelay}`,
                                    "data-backdelay": `${backdelay}`,
                                    "data-loop": `${loop}`,
                                    "data-cursorshow": `${cursorShow}`,
                                    "data-cursormark": `${cursorMark}`,
                                },
                                <Fragment>
                                    <span
                                        className={`premium-fancy-text-suffix-prefix premium-fancy-text-prefix-text`}
                                    >
                                        {prefix}{" "}
                                    </span>
                                    <span
                                        className={`premium-fancy-text-title premium-fancy-text-title-type`}
                                        ref={typedElementRef}
                                    ></span>
                                    <span
                                        className={`premium-fancy-text-suffix-prefix premium-fancy-text-suffix-text`}
                                    >
                                        {" "}
                                        {suffix}
                                    </span>
                                </Fragment>
                            )
                            : React.createElement(
                                fancyTag,
                                {
                                    id: `${blockId}`,
                                    className: `premium-fancy-text premium-fancy-slide`,
                                    "data-effect": `${effect}`,
                                    "data-strings": `${repeaterFancyText.map(
                                        (item) => {
                                            return item.title;
                                        }
                                    )}`,
                                    "data-animationspeed": `${animationSpeed}`,
                                    "data-pausetime": `${pauseTime}`,
                                    "data-hoverpause": `${hoverPause}`,
                                    onMouseEnter: hoverPause
                                        ? handleMouseEnter
                                        : null,
                                    onMouseLeave: hoverPause
                                        ? handleMouseLeave
                                        : null,
                                },
                                <Fragment>
                                    <span
                                        className={`premium-fancy-text-suffix-prefix premium-fancy-text-prefix-text`}
                                    >
                                        {prefix}{" "}
                                    </span>
                                    <div
                                        className={`premium-fancy-text-title premium-fancy-text-title-slide`}
                                    >
                                        <ul
                                            className={`premium-fancy-text-title-slide-list ${effect}`}
                                            ref={animationRef}
                                        >
                                            {repeaterFancyText.map(
                                                (item, index) => (
                                                    <li
                                                        key={`fancy-text-${index}`} // Unique key for each list item
                                                    >
                                                        {item.title}
                                                    </li>
                                                )
                                            )}
                                        </ul>
                                    </div>
                                    <span
                                        className={`premium-fancy-text-suffix-prefix premium-fancy-text-suffix-text`}
                                    >
                                        {" "}
                                        {suffix}
                                    </span>
                                </Fragment>
                            )
                        : React.createElement(
                            fancyTag,
                            {
                                id: `${blockId}`,
                                className: `premium-fancy-text premium-fancy-text-highlighted`,
                                style: {
                                    "--pbg-animation-duration": `${highlightedAnimationSpeed || 3
                                        }s`,
                                    "--pbg-animation-delay": `${highlightedAnimationDelay || 4
                                        }s`,
                                },
                            },
                            <Fragment>
                                <span
                                    className={`premium-fancy-text-suffix-prefix premium-fancy-text-prefix-text`}
                                >
                                    {prefix}{" "}
                                </span>
                                <span
                                    className={`premium-fancy-text-title premium-fancy-text-title-highlighted`}
                                    ref={animationRef}
                                >
                                    {/* The text as text: it is read from the saved HTML, decoded, so writing
                                        it as HTML would run a Contributor's markup here. */}
                                    <span className="premium-fancy-text-highlighted-value">
                                        {highlightedText ||
                                            repeaterFancyText?.[0]?.title ||
                                            ""}
                                    </span>
                                    {/* Only the plugin's own shapes are inserted as markup. */}
                                    <span
                                        style={{ display: "contents" }}
                                        dangerouslySetInnerHTML={{
                                            __html: Object.prototype.hasOwnProperty.call(
                                                highlightedSVGs,
                                                highlightedEffect
                                            )
                                                ? highlightedSVGs[highlightedEffect]
                                                : "",
                                        }}
                                    />
                                </span>
                                <span
                                    className={`premium-fancy-text-suffix-prefix premium-fancy-text-suffix-text`}
                                >
                                    {" "}
                                    {suffix}
                                </span>
                            </Fragment>
                        )}
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
