/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { RichText, useBlockProps, InnerBlocks } from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import { GenIcon, FaIco, Ico } from "@pbg/components";

export default function save(props) {
    const { attributes, className } = props;

    const {
        blockId,
        showLabel,
        firstLabel,
        secondLabel,
        display,
        labelTag,
        switchType,
        firstLabelIcon,
        firstLabelIconType,
        firstLabelImageURL,
        firstLabelLottieURl,
        firstLabelLoop,
        firstLabelReversedir,
        firstLabelSvgUrl,
        firstAlt,
        secondLabelIcon,
        secondLabelIconType,
        secondLabelImageURL,
        secondLabelLottieURl,
        secondLabelLoop,
        secondLabelReversedir,
        secondLabelSvgUrl,
        secondAlt,
        firstLabelImageID,
        secondLabelImageID,
        showFirstToggleIcon,
        showSecondToggleIcon,
    } = attributes;

    const renderLabelIcon = (
        selectedIcon,
        iconType,
        imageURL,
        lottieURl,
        loop,
        reversedir,
        svgUrl,
        alt,
        type,
        imageID,
    ) => {
        if (!selectedIcon && iconType === "icon") return null;

        switch (iconType) {
            case "icon":
                return (
                    <GenIcon
                        className={`premium-content-switcher-icon premium-content-switcher-icon-${type} ${selectedIcon}`}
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
                        className={`wp-image-${imageID} premium-content-switcher-icon-${type}`}
                        src={imageURL}
                        alt={alt}
                        loading="lazy"
                    />
                );
            case "lottie":
                return lottieURl ? (
                    <span
                        className={`premium-lottie-animation premium-content-switcher-icon-${type}`}
                        data-loop={loop}
                        data-lottieurl={`${lottieURl}`}
                        data-reverse={reversedir}
                        data-trigger={"none"}
                    ></span>
                ) : null;
            case "svg":
                return (
                    <div
                        id={`premium-content-switcher-svg-${type}-${blockId}`}
                        className={`premium-content-switcher-svg-class premium-content-switcher-icon-${type}`}
                        data-src={svgUrl}
                    ></div>
                );
            default:
                return null;
        }
    };

    return (
        <div
            {...useBlockProps.save({
                className: clsx(
                    className,
                    `premium-content-switcher ${blockId}`
                ),
            })}
        >
            <div className={`premium-content-switcher`} id={blockId}
                data-icontypefirst={firstLabelIconType}
                data-icontypesecond={secondLabelIconType}>
                <div className={`premium-content-switcher-toggle-${display}`}>
                    {switchType === "rounded" ? (
                        <>
                            {showLabel && (
                                <div className="premium-content-switcher-first-label premium-content-switcher-first-label-active">
                                    <RichText.Content
                                        tagName={labelTag.toLowerCase()}
                                        className={`premium-content-switcher-${display}-editing`}
                                        value={firstLabel}
                                    />
                                </div>
                            )}
                            <div className="premium-content-switcher-toggle-switch">
                                <label
                                    className={`premium-content-switcher-toggle-switch-label`}
                                >
                                    <input
                                        type="checkbox"
                                        className={`premium-content-switcher-toggle-switch-input ${blockId}`}
                                    />
                                    <span className={`premium-content-switcher-toggle-switch-slider round premium-icon-type-first-${firstLabelIconType} premium-icon-type-second-${secondLabelIconType}`}>
                                        {showFirstToggleIcon && renderLabelIcon(
                                            firstLabelIcon,
                                            firstLabelIconType,
                                            firstLabelImageURL,
                                            firstLabelLottieURl,
                                            firstLabelLoop,
                                            firstLabelReversedir,
                                            firstLabelSvgUrl,
                                            firstAlt,
                                            "first",
                                            firstLabelImageID
                                        )}
                                        {showSecondToggleIcon && renderLabelIcon(
                                            secondLabelIcon,
                                            secondLabelIconType,
                                            secondLabelImageURL,
                                            secondLabelLottieURl,
                                            secondLabelLoop,
                                            secondLabelReversedir,
                                            secondLabelSvgUrl,
                                            secondAlt,
                                            "second",
                                            secondLabelImageID
                                        )}
                                    </span>
                                </label>
                            </div>
                            {showLabel && (
                                <div className="premium-content-switcher-second-label">
                                    <RichText.Content
                                        tagName={labelTag.toLowerCase()}
                                        className={`premium-content-switcher-${display}-editing`}
                                        value={secondLabel}
                                    />
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="premium-content-switcher-toggle-wrapper">
                            <button
                                className={`premium-content-switcher-toggle-btn premium-content-switcher-first-label premium-content-switcher-toggle-btn-active`}
                            >
                                <RichText.Content
                                    tagName={labelTag.toLowerCase()}
                                    className={`premium-content-switcher-${display}-editing premium-content-switcher-editing`}
                                    value={firstLabel}
                                />
                            </button>
                            <button
                                className={`premium-content-switcher-toggle-btn premium-content-switcher-second-label`}
                            >
                                <RichText.Content
                                    tagName={labelTag.toLowerCase()}
                                    className={`premium-content-switcher-${display}-editing premium-content-switcher-editing`}
                                    value={secondLabel}
                                />
                            </button>
                        </div>
                    )}
                </div>
                <div className={`premium-content-switcher-list`}>
                    <div
                        className="premium-content-switcher-two-content"
                        style={{ display: "none" }}
                    >
                        <InnerBlocks.Content
                            template={[
                                ["premium/switcher-child"],
                                ["premium/switcher-child"],
                            ]}
                            templateLock="all"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
