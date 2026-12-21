/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";
import { Fragment } from "@wordpress/element";

/**
 * Internal dependencies
 */
import { renderSVGIcon } from "@pbg/helpers";
import { GenIcon, FaIco, Ico } from "@pbg/components";

const save = (props) => {
    const { className } = props;

    const {
        blockId,
        contentStyles,
        triggerSettings,
        iconTypeSelect,
        imageID,
        imageURL,
        alt,
        svgUrl,
        imgTagWidth,
        imgTagHeight,
        lottieURl,
        loop,
        reversedir,
        selectedIcon,
    } = props.attributes;

    // Handling backward compatibility for contentAnimation 2_2_11a
    const contentAnimation =
        (typeof contentStyles?.[0]?.animationType === "object"
            ? contentStyles?.[0]?.animationType?.value
            : contentStyles?.[0]?.animationType) || "";

    return (
        <div
            {...useBlockProps.save({
                className: clsx(className, `premium-modal-box ${blockId}`),
            })}
            data-trigger={triggerSettings?.[0]?.triggerType}
        >
            <div className={`premium-modal-trigger-container`}>
                {triggerSettings?.[0]?.triggerType === "button" && (
                    <button
                        className={`premium-modal-trigger-btn wp-block-button__link premium-button premium-button__${triggerSettings?.[0]?.btnSize} premium-button__${triggerSettings?.[0]?.iconPosition}`}
                        data-icontype={iconTypeSelect}
                        id={blockId}
                    >
                        {triggerSettings?.[0]?.showIcon && (
                            <Fragment>
                                {"icon" === iconTypeSelect && (
                                    <GenIcon
                                        className={`premium-modal-box-icon ${selectedIcon}`}
                                        name={selectedIcon}
                                        icon={
                                            "fa" ===
                                            selectedIcon.substring(0, 2)
                                                ? FaIco[selectedIcon]
                                                : Ico[selectedIcon]
                                        }
                                    />
                                )}
                                {imageURL && "img" === iconTypeSelect && (
                                    <img
                                        src={imageURL}
                                        alt={alt}
                                        className={`wp-image-${imageID}`}
                                        width={imgTagWidth}
                                        height={imgTagHeight}
                                    />
                                )}
                                {"svg" === iconTypeSelect && (
                                    <div
                                        id={`premium-modal-svg-${blockId}`}
                                        className="premium-modal-svg-class"
                                    >
                                        {renderSVGIcon(svgUrl)}
                                    </div>
                                )}
                                {lottieURl && iconTypeSelect == "lottie" && (
                                    <span
                                        className="premium-lottie-animation"
                                        data-loop={loop}
                                        data-lottieurl={`${lottieURl}`}
                                        data-reverse={reversedir}
                                        data-trigger={"none"}
                                    ></span>
                                )}
                            </Fragment>
                        )}
                        <span>{triggerSettings?.[0]?.btnText}</span>
                    </button>
                )}
                {triggerSettings?.[0]?.triggerType === "image" && (
                    <img
                        alt={triggerSettings?.[0]?.triggerImgAlt}
                        src={triggerSettings?.[0]?.triggerImgURL}
                        width={triggerSettings?.[0]?.imgTagWidth}
                        height={triggerSettings?.[0]?.imgTagHeight}
                        loading="lazy"
                        className={`premium-modal-trigger-img wp-image-${triggerSettings?.[0]?.triggerImgID}`}
                    />
                )}
                {triggerSettings?.[0]?.triggerType === "text" && (
                    <span className={`premium-modal-trigger-text`}>
                        {triggerSettings?.[0]?.triggerText}
                    </span>
                )}
                {triggerSettings?.[0]?.triggerType === "lottie" && (
                    <div
                        className={`premium-lottie-animation`}
                        data-lottieurl={triggerSettings?.[0]?.lottieTriggerURL}
                        data-loop={triggerSettings?.[0]?.triggerLoopLottie}
                        data-reverse={
                            triggerSettings?.[0]?.triggerReverseLottie
                        }
                        data-trigger={
                            triggerSettings?.[0]?.triggerPlayLottie
                                ? "hover"
                                : "none"
                        }
                    ></div>
                )}
            </div>
            <div
                className={`premium-popup__modal_wrap ${blockId} `}
                style={{ display: "none" }}
                role="dialog"
            >
                <div
                    role="presentation"
                    className="premium-popup__modal_wrap_overlay"
                ></div>
                <div
                    className={`premium-popup__modal_content animated ${contentAnimation} animation-${contentStyles?.[0]?.animationSpeed}`}
                    data-delay={triggerSettings?.[0]?.delayTime}
                    data-animation={`${contentAnimation} ${contentStyles?.[0]?.animationSpeed}`}
                >
                    <div className={`premium-modal-box-modal-body`}>
                        <div className="premium-modal-box-modal-body-content">
                            <InnerBlocks.Content />
                        </div>
                    </div>
                    <div className="premium-modal-box-close-button-container">
                        <button
                            type="button"
                            className="premium-modal-box-modal-close close-button"
                            data-dismiss="premium-modal"
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M17.414 6.586a2 2 0 0 0-2.828 0L12 9.172L9.414 6.586a2 2 0 1 0-2.828 2.828L9.171 12l-2.585 2.586a2 2 0 1 0 2.828 2.828L12 14.828l2.586 2.586c.39.391.902.586 1.414.586s1.024-.195 1.414-.586a2 2 0 0 0 0-2.828L14.829 12l2.585-2.586a2 2 0 0 0 0-2.828z"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default save;
