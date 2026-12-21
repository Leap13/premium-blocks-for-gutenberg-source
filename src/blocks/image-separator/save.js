/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { useBlockProps } from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import { GenIcon, FaIco, Ico } from "@pbg/components";
import { renderSVGIcon } from "@pbg/helpers";

export default function save(props) {
    const { className } = props;

    const {
        blockId,
        imageID,
        imageURL,
        alt,
        link,
        url,
        linkTarget,
        iconStyles,
        selectedIcon,
        imgTagHeight,
        imgTagWidth,
        svgUrl,
        lottieURl,
        loop,
        reversedir,
        iconTypeSelect,
        follow,
    } = props.attributes;

    let target = linkTarget ? "_blank" : "_self";

    return (
        <div
            {...useBlockProps.save({
                className: clsx(
                    className,
                    `premium-image-separator ${blockId}`,
                ),
            })}
            data-icontype={iconTypeSelect}
            id={blockId}
        >
            <div className={`premium-image-separator-container`}>
                {iconTypeSelect === "icon" && (
                    <GenIcon
                        className={`premium-image-separator-icon ${selectedIcon} premium-image-separator-${iconStyles[0].advancedBorder}`}
                        name={selectedIcon}
                        icon={
                            "fa" === selectedIcon.substring(0, 2)
                                ? FaIco[selectedIcon]
                                : Ico[selectedIcon]
                        }
                    />
                )}
                {iconTypeSelect === "img" && imageURL && (
                    <img
                        src={imageURL}
                        alt={alt}
                        loading="lazy"
                        className={`wp-image-${imageID}`}
                        width={imgTagWidth}
                        height={imgTagHeight}
                    />
                )}
                {"svg" === iconTypeSelect && (
                    <div
                        id={`premium-image-separator-svg-${blockId}`}
                        className="premium-image-separator-svg-class"
                        data-src={svgUrl}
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
                {link && (
                    <a
                        className="premium-image-separator-link"
                        href={link ? url : ""}
                        target={target}
                        rel={`noopener noreferrer ${follow ? "nofollow" : ""}`}
                    ></a>
                )}
            </div>
        </div>
    );
}
