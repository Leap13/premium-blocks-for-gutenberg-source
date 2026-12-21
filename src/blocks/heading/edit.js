/**
 * External dependencies
 */
import clsx from "clsx";
import { Player } from "@lottiefiles/react-lottie-player";
/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import {
    useEffect,
    Fragment,
    useRef,
    useMemo,
    useCallback,
} from "@wordpress/element";
import { useBlockProps, RichText } from "@wordpress/block-editor";
import { compose } from "@wordpress/compose";
/**
 * Internal dependencies
 */
import { renderSVGIcon } from "@pbg/helpers";
import {
    GenIcon,
    FaIco,
    Ico,
    BlockContent,
    addPreviewType,
    PBGCssLoader,
    useBlockId
} from "@pbg/components";
import Inspector from "./inspector";
import LoadStyles from "./styling";

function Edit(props) {
    const { setAttributes, className, attributes } = props;

    const lottieplayer = useRef(null);
    const intervalRef = useRef(null);

    const editorCanvas = document.querySelector('[name="editor-canvas"]');
    const documentSelector = editorCanvas
        ? editorCanvas.contentDocument
        : document;

    const {
        blockId,
        titleTag,
        style,
        title,
        iconValue,
        iconTypeSelect,
        lottieURl,
        loop,
        reversedir,
        iconPosition,
        imageURL,
        alt,
        iconAlign,
        stripePosition,
        titleStyles,
        backgroundText,
        BackText,
        imgTagWidth,
        imgTagHeight,
        svgUrl,
        selectedIcon,
        textColorType,
        clipBackground
    } = attributes;

    const reverse = reversedir ? -1 : 1;

    const blockStyles = useMemo(
        () => LoadStyles(attributes, props.deviceType),
        [attributes, props.deviceType]
    );

    const SVGIcon = useMemo(() => renderSVGIcon(svgUrl), [svgUrl]);

    const renderIcon = () => {
        if (!iconValue) return null;

        switch (iconTypeSelect) {
            case "icon":
                return (
                    <GenIcon
                        className={`premium-title-icon ${selectedIcon}`}
                        name={selectedIcon}
                        htmltag={"span"}
                        icon={
                            "fa" === selectedIcon.substring(0, 2)
                                ? FaIco[selectedIcon]
                                : Ico[selectedIcon]
                        }
                    />
                );
            case "img":
                return (
                    <img
                        src={imageURL}
                        alt={alt}
                        loading="lazy"
                        width={imgTagWidth}
                        height={imgTagHeight}
                    />
                );
            case "lottie":
                return lottieURl ? (
                    <span className="premium-lottie-animation">
                        <Player
                            ref={lottieplayer}
                            src={lottieURl}
                            loop={loop}
                            autoplay={true}
                        />
                    </span>
                ) : null;
            case "svg":
                return (
                    <div
                        id={`premium-title-svg-${blockId}`}
                        className="premium-title-svg-class"
                        data-src={svgUrl}
                    >
                        {SVGIcon}
                    </div>
                );
            default:
                return null;
        }
    };

    const styleContainer = title.split("").map((letter, index) => {
        return (
            <RichText
                key={index}
                tagName="span"
                className={`premium-title-style9-letter`}
                value={letter}
                allowedformats={[]}
            />
        );
    });

    const clearIntervalRefs = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    };

    const handleStyle = useCallback(() => {
        if (!blockId || !titleStyles?.[0]) return;

        const containers = documentSelector.querySelectorAll(`.${blockId}`);
        if (!containers.length) return;

        const titleContainers = containers[0].querySelector(
            ".premium-title-container"
        );
        if (!titleContainers) return;

        clearIntervalRefs();

        if (titleContainers.classList.contains("style8")) {
            const titleElement = titleContainers.querySelector(
                ".premium-title-text-title"
            );
            if (!titleElement) return;

            const holdTime = (titleStyles[0]?.animateDelay || 0) * 1000;
            const duration = (titleStyles[0]?.animateduration || 0) * 1000;
            const intervalTime =
                duration > holdTime ? duration + holdTime : holdTime;

            const shinyEffect = () => {
                titleElement.setAttribute("data-animation", "shiny");
                setTimeout(() => {
                    titleElement.removeAttribute("data-animation");
                }, duration);
            };

            shinyEffect();

            intervalRef.current = setInterval(shinyEffect, intervalTime);
        }

        if (titleContainers.classList.contains("style9")) {
            const style9Elements = documentSelector.querySelectorAll(
                ".premium-title-style9__wrap"
            );
            if (!style9Elements.length) return;

            const holdTime = (titleStyles[0]?.animateDelay || 0) * 1000;
            const isRTL = documentSelector?.body?.classList.contains("rtl") ?? false;

            style9Elements.forEach((style) => {
                style.setAttribute("data-animation-blur", "process");

                const letters = style.querySelectorAll(
                    ".premium-title-style9-letter"
                );
                letters.forEach((letter, index) => {
                    const delayTime = isRTL
                        ? `${0.2 / (index + 1)}s`
                        : `${(index + 1) / 20}s`;
                    letter.style.animationDelay = delayTime;
                });

                intervalRef.current = setInterval(() => {
                    style.setAttribute("data-animation-blur", "done");
                    setTimeout(() => {
                        style.setAttribute("data-animation-blur", "process");
                    }, 150);
                }, holdTime);
            });
        }
    }, [blockId, titleStyles, documentSelector, clearIntervalRefs]);

    useEffect(() => {
        handleStyle();

        return () => {
            clearIntervalRefs();
        };
    }, [
        attributes.style,
        titleStyles[0].animateDelay,
        titleStyles[0].animateduration,
    ]);

    useBlockId(props, "premium-heading");

    useEffect(() => {
        if (lottieplayer.current) {
            lottieplayer.current.setPlayerDirection(reverse);
            lottieplayer.current.setLoop(loop);

            if (loop) {
                lottieplayer.current.play();
            }
        }
    }, [reverse, loop]);

    return (
        <Fragment>
            <Inspector attributes={attributes} setAttributes={setAttributes} />
            <div
                {...useBlockProps({
                    className: clsx(
                        className,
                        `premium-heading ${style} ${blockId}`
                    ),
                })}
                style={{
                    ...props.style,
                }}
            >
                <PBGCssLoader {...{ blockStyles }} />
                <BlockContent blockProps={props}>
                    <div
                        className={`premium-title-container ${style !== "style8" && style !== "style9"
                            ? `premium-title-container-noise-${textColorType == 'noise-effect' && 'true'}`
                            : ""
                            } ${style}  ${backgroundText ? "premium-title-bg-text" : ""
                            }`}
                        data-backgroundtext={backgroundText ? BackText : ""}
                        id={blockId}
                        data-icontype={iconTypeSelect}
                    >
                        {React.createElement(
                            titleTag,
                            {
                                className: `premium-title-type premium-title-header premium-title-${style}__wrap ${iconValue ? iconPosition : ""
                                    }`,
                                "data-blur-delay": `${style === "style8" || style === "style9"
                                    ? titleStyles[0].animateDelay
                                    : ""
                                    }`,
                                "data-shiny-dur": `${style === "style8" || style === "style9"
                                    ? titleStyles[0].animateduration
                                    : ""
                                    }`,
                            },

                            <Fragment>
                                {style === "style7" && (
                                    <Fragment>
                                        {((iconPosition != "top" &&
                                            iconValue) ||
                                            !iconValue) && (
                                                <span
                                                    className={`premium-title-style7-stripe__wrap premium-stripe-${stripePosition}`}
                                                >
                                                    <span
                                                        className={`premium-title-style7-stripe-span`}
                                                    ></span>
                                                </span>
                                            )}
                                        <span
                                            className={`premium-title-style7-inner-title`}
                                        >
                                            {renderIcon()}
                                            {iconValue &&
                                                iconPosition === "top" && (
                                                    <span
                                                        className={`premium-title-style7-stripe__wrap premium-stripe-${stripePosition}`}
                                                    >
                                                        <span
                                                            className={`premium-title-style7-stripe-span`}
                                                        ></span>
                                                    </span>
                                                )}
                                            <RichText
                                                tagName="span"
                                                className={`premium-title-text-title ${titleStyles?.[0]?.clip &&
                                                    style !== "style8"
                                                    ? ` premium-headingc-${titleStyles?.[0]?.clip}`
                                                    : ""
                                                    }${textColorType == 'animated' &&
                                                        style !== "style8"
                                                        ? ` premium-headinga-${textColorType == 'animated' && 'true'}`
                                                        : ""
                                                    }${titleStyles?.[0]?.stroke && titleStyles?.[0]?.clip && textColorType == 'solid' &&
                                                        style !== "style8"
                                                        ? ` premium-headings-${titleStyles?.[0]?.stroke}`
                                                        : ""
                                                    }${titleStyles?.[0]?.anim && titleStyles?.[0]?.clip && textColorType == 'solid' &&
                                                        style !== "style8"
                                                        ? ` premium-headinganim${clipBackground?.backgroundType === "gradient" ? "gradient" : ""}-${titleStyles?.[0]?.anim}`
                                                        : ""
                                                    }`}
                                                value={title}
                                                onChange={(newText) =>
                                                    setAttributes({
                                                        title: newText,
                                                    })
                                                }
                                                allowedformats={[]}
                                                {...(textColorType == 'noise-effect' && { title })}
                                            />
                                        </span>
                                    </Fragment>
                                )}
                                {style === "style9" && (
                                    <Fragment>
                                        {renderIcon()}
                                        <span
                                            className={`premium-letters-container`}
                                        >
                                            {styleContainer}
                                        </span>
                                    </Fragment>
                                )}
                                {style !== "style9" && style !== "style7" && (
                                    <Fragment>
                                        {renderIcon()}
                                        <RichText
                                            tagName="span"
                                            className={`premium-title-text-title ${titleStyles?.[0]?.clip &&
                                                style !== "style8"
                                                ? ` premium-headingc-${titleStyles?.[0]?.clip}`
                                                : ""
                                                }${textColorType == 'animated' &&
                                                    style !== "style8"
                                                    ? ` premium-headinga-${textColorType == 'animated' && 'true'}`
                                                    : ""
                                                }${titleStyles?.[0]?.stroke && titleStyles?.[0]?.clip && textColorType == 'solid' &&
                                                    style !== "style8"
                                                    ? ` premium-headings-${titleStyles?.[0]?.stroke}`
                                                    : ""
                                                }${titleStyles?.[0]?.anim && titleStyles?.[0]?.clip && textColorType == 'solid' &&
                                                    style !== "style8"
                                                    ? ` premium-headinganim${clipBackground?.backgroundType === "gradient" ? "gradient" : ""}-${titleStyles?.[0]?.anim}`
                                                    : ""
                                                }`}
                                            onChange={(newValue) =>
                                                setAttributes({
                                                    title: newValue,
                                                })
                                            }
                                            allowedformats={[]}
                                            value={title}
                                            {...(textColorType == 'noise-effect' && { title })}
                                        />
                                    </Fragment>
                                )}
                            </Fragment>
                        )}
                    </div>
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
