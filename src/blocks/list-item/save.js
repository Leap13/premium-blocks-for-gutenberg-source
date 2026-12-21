/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { Fragment } from "@wordpress/element";
import { useBlockProps, RichText } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import { GenIcon, FaIco, Ico } from "@pbg/components";

export default function save({ attributes, className }) {
    const {
        blockId,
        showIcon,
        title,
        iconTypeSelect,
        selectedIcon,
        enableLink,
        linkURL,
        openInNewTab,
        imageID,
        imageURL,
        alt,
        lottieURl,
        loop,
        reversedir,
        svgUrl,
        imgTagWidth,
        imgTagHeight,
        divider,
        layoutPos,
        description,
        follow,
        parentIconTypeSelect,
        parentSelectedIcon,
        parentSvgUrl,
        parentImageID,
        parentImageURL,
        parentImgTagWidth,
        parentImgTagHeight,
        parentLottieURl,
        parentLoop,
        parentReversedir,
    } = attributes;

    const blockProps = useBlockProps.save({
        className: clsx(blockId, "premium-bullet-list__wrapper", className),
    });

    const finalIcon = iconTypeSelect ? selectedIcon : parentSelectedIcon;

    return (
        <Fragment>
            <li {...blockProps}>
                <div
                    className={`premium-bullet-list__content-wrap`}
                    data-icontype={iconTypeSelect || parentIconTypeSelect}
                    id={blockId}
                >
                    {showIcon && (
                        <div className="premium-bullet-list__icon-wrap">
                            {(iconTypeSelect || parentIconTypeSelect) ===
                                "icon" && (
                                <span className="premium-bullet-list__content-icon">
                                    <GenIcon
                                        className={`premium-bullet-list-icon ${finalIcon}`}
                                        htmltag={"span"}
                                        name={finalIcon}
                                        icon={
                                            "fa" === finalIcon.substring(0, 2)
                                                ? FaIco[finalIcon]
                                                : Ico[finalIcon]
                                        }
                                    />
                                </span>
                            )}
                            {(imageURL || parentImageURL) &&
                                (iconTypeSelect || parentIconTypeSelect) ===
                                    "img" && (
                                    <img
                                        src={
                                            iconTypeSelect
                                                ? imageURL
                                                : parentImageURL
                                        }
                                        className={`wp-image-${
                                            iconTypeSelect
                                                ? imageID
                                                : parentImageID
                                        }`}
                                        alt={alt}
                                        loading="lazy"
                                        width={
                                            iconTypeSelect
                                                ? imgTagWidth
                                                : parentImgTagWidth
                                        }
                                        height={
                                            iconTypeSelect
                                                ? imgTagHeight
                                                : parentImgTagHeight
                                        }
                                    />
                                )}
                            {(svgUrl || parentSvgUrl) &&
                                (iconTypeSelect || parentIconTypeSelect) ===
                                    "svg" && (
                                    <div
                                        id={`premium-list-item-svg-${blockId}`}
                                        className="premium-list-item-svg-class"
                                        data-src={
                                            iconTypeSelect
                                                ? svgUrl
                                                : parentSvgUrl
                                        }
                                    ></div>
                                )}
                            {(lottieURl || parentLottieURl) &&
                                (iconTypeSelect || parentIconTypeSelect) ===
                                    "lottie" && (
                                    <span
                                        className="premium-lottie-animation"
                                        data-loop={
                                            iconTypeSelect ? loop : parentLoop
                                        }
                                        data-lottieurl={`${
                                            iconTypeSelect
                                                ? lottieURl
                                                : parentLottieURl
                                        }`}
                                        data-reverse={
                                            iconTypeSelect
                                                ? reversedir
                                                : parentReversedir
                                        }
                                        data-trigger={"none"}
                                    ></span>
                                )}
                        </div>
                    )}
                    {enableLink && (
                        <a
                            className="premium-bullet-list-link"
                            href={linkURL}
                            target={openInNewTab ? "_blank" : "_self"}
                            rel={`noopener noreferrer ${
                                follow ? "nofollow" : ""
                            }`}
                            aria-label="list-item-link"
                        />
                    )}
                    <div className="premium-bullet-list__label-wrap">
                        <RichText.Content
                            tagName="span"
                            value={title}
                            className="premium-bullet-list__label"
                        />
                        {description && (
                            <span className="premium-bullet-list__description">
                                {description}
                            </span>
                        )}
                    </div>
                </div>
            </li>
            {divider && (
                <div
                    className={`premium-bullet-list-divider-${layoutPos}`}
                ></div>
            )}
        </Fragment>
    );
}
