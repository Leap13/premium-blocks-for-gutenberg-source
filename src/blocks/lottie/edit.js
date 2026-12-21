/**
 * External dependencies
 */
import { Player } from "@lottiefiles/react-lottie-player";
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose } from "@wordpress/compose";
import {
    useEffect,
    Fragment,
    useRef,
    useMemo,
    useCallback,
} from "@wordpress/element";
import { useBlockProps } from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import LottiePlaceholder from "./LottiePlaceholder.js";
import { BlockContent, addPreviewType, PBGCssLoader, useBlockId } from "@pbg/components";
import { getMarginCss } from "@pbg/helpers";
import Inspector from "./inspector";
import LoadStyles from "./styling";

function Edit(props) {
    const { setAttributes, className, clientId, attributes, deviceType } =
        props;

    const {
        blockId,
        lottieURl,
        loop,
        reverse,
        speed,
        trigger,
        bottom,
        top,
        margin,
    } = attributes;

    const lottieplayer = useRef();
    const blockRef = useRef(null);

    const reversedir = reverse ? -1 : 1;

    const isValidJson = lottieURl && lottieURl.endsWith(".json");

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    const handleLottieMouseEnter = () => {
        lottieplayer?.current?.play();
    };

    const handleLottieMouseLeave = () => {
        lottieplayer?.current?.pause();
    };

    const onSelectLottieJSON = (media) => {
        if (!media || !media.url) {
            setAttributes({ lottieURl: null });
            return;
        }

        setAttributes({ lottieURl: media.url });
    };

    /**
     * Initialize Lottie animation with scroll/viewport triggers
     */
    const initLottieAnimation = useCallback(() => {
        if (
            !lottieplayer.current ||
            (trigger !== "scroll" && trigger !== "viewport")
        ) {
            return;
        }

        const doc = blockRef.current?.ownerDocument ?? document;
        // If block is inside an iframe (WP7 or WP6 FSE), use its html element;
        // otherwise fall back to the skeleton content in the outer document.
        const scrollElement = doc !== document
            ? doc.querySelector("html")
            : document.querySelector(".interface-interface-skeleton__content");

        if (!scrollElement) return;

        const startPercent = bottom / 100;
        const endPercent = top / 100;

        let animationFrameId = null;

        const handleScroll = () => {
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
            }

            animationFrameId = requestAnimationFrame(() => {
                if (!lottieplayer.current) return;

                const animate = lottieplayer.current;
                const containerBounds =
                    animate.container.getBoundingClientRect();
                const pageRange = scrollElement.clientHeight;

                // Calculate viewport boundaries
                const adjustedViewportTop =
                    Math.abs(endPercent - 1) * pageRange;
                const adjustedViewportBottom =
                    pageRange - startPercent * pageRange;

                // Check if element is in viewport range
                const isInViewport =
                    containerBounds.top <= adjustedViewportBottom &&
                    containerBounds.bottom >= adjustedViewportTop;

                if (!isInViewport) {
                    if (
                        trigger === "viewport" &&
                        animate.state.playerState === "playing"
                    ) {
                        animate.pause();
                    }
                    return;
                }

                if (trigger === "viewport") {
                    if (animate.state.playerState !== "playing") {
                        animate.play();
                    }
                } else if (trigger === "scroll") {
                    const stopFrame = animate.state.instance.totalFrames;
                    const scrollProgress = containerBounds.top / pageRange;
                    const currentFrame = Math.abs(
                        Math.round(scrollProgress * stopFrame),
                    );

                    animate.setSeeker(currentFrame, true);
                }
            });
        };

        if (iframe) {
            iframe.addEventListener("scroll", handleScroll, { passive: true });
        } else {
            scrollElement.addEventListener("scroll", handleScroll, {
                passive: true,
            });
        }

        handleScroll();

        return () => {
            scrollElement.removeEventListener("scroll", handleScroll);
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
            }
        };
    }, [trigger, bottom, top, lottieplayer]);

    useBlockId(props, "premium-lottie");

    useEffect(() => {
        if (!lottieplayer.current) return;

        if (trigger === "none") {
            lottieplayer.current.play();
        } else {
            lottieplayer.current.stop();
        }

        const cleanup = initLottieAnimation();

        return () => {
            if (cleanup && typeof cleanup === "function") {
                cleanup();
            }
        };
    }, [trigger, initLottieAnimation]);

    useEffect(() => {
        if (lottieplayer.current) {
            lottieplayer.current.setPlayerSpeed(Number(speed));
            lottieplayer.current.setPlayerDirection(reversedir);
            lottieplayer.current.setLoop(loop);
            if (loop) {
                lottieplayer.current.play();
            }
        }
    }, [speed, reversedir, loop]);

    if (!isValidJson) {
        return (
            <div
                {...useBlockProps({
                    className: clsx(className, `premium-lottie-animation-wrap`),
                    ref: blockRef,
                })}
            >
                <LottiePlaceholder
                    className={className}
                    value={lottieURl}
                    attributes={attributes}
                    onSelectURL={(value) => setAttributes({ lottieURl: value })}
                    onSelect={onSelectLottieJSON}
                />
            </div>
        );
    }

    return (
        <Fragment>
            <Inspector {...{ attributes, setAttributes }} />
            <div
                {...useBlockProps({
                    className: clsx(
                        className,
                        `premium-lottie-wrap ${blockId}`,
                    ),
                    ref: blockRef,
                })}
                style={{
                    ...props.style,
                    ...getMarginCss(margin, deviceType),
                }}
            >
                <PBGCssLoader {...{ blockStyles }} />
                <BlockContent blockProps={props}>
                    <div
                        className={`premium-lottie-animation`}
                        onMouseEnter={
                            "hover" === trigger
                                ? handleLottieMouseEnter
                                : () => null
                        }
                        onMouseLeave={
                            "hover" === trigger
                                ? handleLottieMouseLeave
                                : () => null
                        }
                    >
                        {/* Note: Always use SVG renderer in editor for preview.
                            Canvas rendering is only applied on the frontend via data-render attribute.
                            This ensures the animation is visible while editing. */}
                        <Player
                            ref={lottieplayer}
                            src={lottieURl}
                            loop={loop}
                            autoplay={trigger === "none" ? true : false}
                            style={{
                                transition: "all 0.3s ease-in-out",
                            }}
                            renderer="svg"
                        />
                    </div>
                </BlockContent>
            </div>
        </Fragment>
    );
}
export default compose(addPreviewType)(Edit);
