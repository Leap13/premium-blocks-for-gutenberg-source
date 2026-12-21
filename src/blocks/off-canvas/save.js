/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * Wordpress dependencies
 */
import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";
import { Fragment } from "@wordpress/element";

/**
 * Internal dependencies
 */
import { GenIcon, FaIco, Ico, Icons } from "@pbg/components";

export default function save({ attributes, className }) {
    const {
        blockId,
        triggerSettings,
        showIcon,
        iconPosition,
        contentStyles,
        closeIcon,
        closePosition,
        closeOnESC,
        closeOnClickOutside,
        icons,
        iconTypeSelect,
        selectedIcon,
        imageID,
        imageURL,
        imageAlt,
        imgTagWidth,
        imgTagHeight,
        svgUrl,
        lottieURl,
        loop,
        reversedir,
        effect,
        effectDir,
        contentEntranceAnimation,
    } = attributes;

    const blockProps = useBlockProps.save({
        className: clsx(className, `premium-off-canvas ${blockId}`),
    });

    return (
        <div
            {...blockProps}
            data-blockId={blockId}
            data-triggerType={triggerSettings.trigger}
            data-contentPosition={contentStyles.position}
            data-contentTransition={contentStyles.transition}
            data-contentCornerTransition={contentStyles.cornerTransition}
            data-offCanvasType={contentStyles.offCanvasType}
            data-closeOnESC={closeOnESC}
            data-closeOnClickOutside={closeOnClickOutside}
            data-iconTypeSelect={iconTypeSelect}
            data-svgUrl={svgUrl}
            data-contentEntranceAnimation={JSON.stringify(
                contentEntranceAnimation,
            )}
        >
            <div className={`premium-off-canvas-trigger`}>
                {triggerSettings.trigger === "button" && (
                    <button
                        className={`premium-off-canvas-trigger-btn premium-button wp-block-button__link premium-button__${triggerSettings.btnSize} premium-button__${effect} premium-button__${effectDir} premium-button__${iconPosition}`}
                        data-icontype={iconTypeSelect}
                        id={blockId}
                    >
                        {showIcon && (
                            <Fragment>
                                {iconTypeSelect == "icon" && (
                                    <GenIcon
                                        className={`premium-off-canvas-icon ${selectedIcon} ${triggerSettings.iconType} 
`}
                                        name={selectedIcon}
                                        icon={
                                            "fa" ===
                                            selectedIcon.substring(0, 2)
                                                ? FaIco[selectedIcon]
                                                : Ico[selectedIcon]
                                        }
                                        strokeWidth={
                                            "fe" ===
                                            selectedIcon.substring(0, 2)
                                                ? icons[0].width
                                                : undefined
                                        }
                                    />
                                )}
                                {iconTypeSelect == "img" && (
                                    <img
                                        src={imageURL}
                                        alt={imageAlt}
                                        className={`wp-image-${imageID}`}
                                        width={imgTagWidth}
                                        height={imgTagHeight}
                                        loading="lazy"
                                    />
                                )}
                                {iconTypeSelect === "svg" && (
                                    <div
                                        id={`premium-off-canvas-svg-${blockId}`}
                                        className="premium-off-canvas-svg-class"
                                    ></div>
                                )}
                                {iconTypeSelect == "lottie" && lottieURl && (
                                    <span
                                        className="premium-off-canvas-lottie-animation premium-lottie-animation"
                                        data-loop={loop}
                                        data-lottieurl={`${lottieURl}`}
                                        data-reverse={reversedir}
                                        data-trigger={"none"}
                                    ></span>
                                )}
                            </Fragment>
                        )}
                        <span>{triggerSettings.btnText}</span>
                    </button>
                )}
                {triggerSettings.trigger === "icon" && (
                    <GenIcon
                        className={`premium-off-canvas-trigger-icon ${selectedIcon} ${triggerSettings.iconType}`}
                        name={selectedIcon}
                        icon={
                            "fa" === selectedIcon.substring(0, 2)
                                ? FaIco[selectedIcon]
                                : Ico[selectedIcon]
                        }
                        strokeWidth={
                            "fe" === selectedIcon.substring(0, 2)
                                ? icons[0].width
                                : undefined
                        }
                    />
                )}
                {triggerSettings.trigger === "image" &&
                    triggerSettings.triggerImgURL && (
                        <img
                            src={triggerSettings.triggerImgURL}
                            alt={triggerSettings.triggerImgAlt}
                            className={`premium-off-canvas-trigger-img wp-image-${triggerSettings.triggerImgID}`}
                            width={triggerSettings.imgTagWidth}
                            height={triggerSettings.imgTagHeight}
                            loading="lazy"
                        />
                    )}
                {triggerSettings.trigger === "svg" && (
                    <div
                        id={`premium-off-canvas-trigger-svg-${blockId}`}
                        className="premium-off-canvas-trigger-svg-class"
                    ></div>
                )}
                {triggerSettings.trigger === "lottie" && lottieURl && (
                    <span
                        className="premium-off-canvas-trigger-lottie-animation premium-lottie-animation"
                        data-loop={loop}
                        data-lottieurl={`${lottieURl}`}
                        data-reverse={reversedir}
                        data-trigger={"none"}
                    ></span>
                )}
            </div>

            <div
                className={`${blockId} premium-off-canvas-wrapper`}
                aria-hidden="true"
            >
                <div
                    className={clsx(
                        "premium-off-canvas-content",
                        contentStyles.offCanvasType,
                        {
                            [`off-canvas-position-${contentStyles.position}`]:
                                contentStyles.offCanvasType === "slide" &&
                                (contentStyles.transition === "overlay" ||
                                    contentStyles.transition === "push"),
                            "off-canvas-overlay":
                                contentStyles.offCanvasType === "slide" &&
                                contentStyles.transition === "overlay",
                            "off-canvas-push":
                                contentStyles.offCanvasType === "slide" &&
                                contentStyles.transition === "push",
                            "off-canvas-slide":
                                contentStyles.offCanvasType === "corner" &&
                                contentStyles.cornerTransition === "slide",
                            "off-canvas-bounce-in":
                                contentStyles.offCanvasType === "corner" &&
                                contentStyles.cornerTransition === "bounce-in",
                            [contentStyles.cornerPosition]:
                                contentStyles.offCanvasType === "corner" &&
                                (contentStyles.cornerTransition === "slide" ||
                                    contentStyles.cornerTransition ===
                                        "bounce-in"),
                        },
                    )}
                >
                    <div className="premium-off-canvas-content-body">
                        <div className="premium-off-canvas-content-body-inner-blocks-wrapper">
                            <InnerBlocks.Content />
                        </div>
                    </div>

                    {closeIcon !== "none" && (
                        <div
                            className={`premium-off-canvas-content-close-button ${closePosition}`}
                        >
                            {Icons[closeIcon]}
                        </div>
                    )}
                </div>
                <div
                    className={`premium-off-canvas-overlay ${
                        contentStyles.hasOverlay &&
                        contentStyles.changeOverlayCursor
                            ? "off-canvas-cursor-close"
                            : ""
                    }`}
                    style={
                        contentStyles.hasOverlay
                            ? { backgroundColor: contentStyles.overlayColor }
                            : { backgroundColor: "unset" }
                    }
                ></div>
            </div>
        </div>
    );
}
