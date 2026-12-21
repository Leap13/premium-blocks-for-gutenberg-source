/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * Wordpress dependencies
 */
import { useBlockProps } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import { filterJsCss } from "@pbg/helpers";
import { GenIcon, FaIco, Ico } from "@pbg/components";

const save = (props) => {
    const { className } = props;

    const {
        blockId,
        selectedIcon,
        hoverEffect,
        urlCheck,
        link,
        target,
        lottieURl,
        loop,
        reversedir,

        containerBorder,
        containerShadow,
        iconTypeSelect,
        imageID,
        imageURL,
        alt,
        hoversEffect,
        svgUrl,
        imgTagHeight,
        imgTagWidth,
        icons,
        classes,
        follow,
    } = props.attributes;
    return (
        <div
            {...useBlockProps.save({
                className: clsx(
                    className,
                    `premium-icon ${blockId} premium-icon__container ${classes}`,
                ),
            })}
            data-icontype={iconTypeSelect}
            id={blockId}
        >
            <div
                className={`premium-icon-container premium-icon-class-css`}
                style={filterJsCss({
                    borderStyle: containerBorder.borderType,
                    borderColor: containerBorder.borderColor,
                    boxShadow: `${containerShadow.horizontal}px ${containerShadow.vertical}px ${containerShadow.blur}px ${containerShadow.color} ${containerShadow.position}`,
                })}
            >
                {urlCheck && link ? (
                    <a
                        className={`premium-icon__link`}
                        href={urlCheck ? link : ""}
                        rel={`noopener noreferrer ${follow ? "nofollow" : ""}`}
                        target={target ? "_blank" : "_self"}
                    >
                        <div
                            className={`premium-icon-content premium-icon__${
                                hoverEffect !== "none" || !hoversEffect
                                    ? hoverEffect
                                    : hoversEffect
                            }`}
                        >
                            {"icon" === iconTypeSelect && (
                                <GenIcon
                                    className={`premium-icon premium-icon-type ${selectedIcon}`}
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
                                    style={filterJsCss({
                                        cursor: urlCheck
                                            ? "pointer"
                                            : "default",
                                    })}
                                />
                            )}
                            {imageURL && "img" === iconTypeSelect && (
                                <img
                                    src={imageURL}
                                    className={`wp-image-${imageID}`}
                                    alt={alt}
                                    loading="lazy"
                                    width={imgTagWidth}
                                    height={imgTagHeight}
                                />
                            )}
                            {"svg" === iconTypeSelect && (
                                <div
                                    id={`premium-icon-svg-${blockId}`}
                                    className="premium-icon-svg-class"
                                    data-src={svgUrl}
                                ></div>
                            )}
                            {lottieURl && iconTypeSelect == "lottie" && (
                                <span
                                    className="premium-icon premium-lottie-animation"
                                    data-loop={loop}
                                    data-lottieurl={`${lottieURl}`}
                                    data-reverse={reversedir}
                                    data-trigger={"none"}
                                ></span>
                            )}
                        </div>
                    </a>
                ) : (
                    <div
                        className={`premium-icon-content premium-icon__${
                            hoverEffect !== "none" || !hoversEffect
                                ? hoverEffect
                                : hoversEffect
                        }`}
                    >
                        {"icon" === iconTypeSelect && (
                            <GenIcon
                                className={`premium-icon premium-icon-type ${selectedIcon}`}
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
                                style={filterJsCss({
                                    cursor: urlCheck ? "pointer" : "default",
                                })}
                            />
                        )}
                        {imageURL && "img" === iconTypeSelect && (
                            <img
                                src={imageURL}
                                className={`wp-image-${imageID}`}
                                alt={alt}
                                width={imgTagWidth}
                                height={imgTagHeight}
                            />
                        )}
                        {"svg" === iconTypeSelect && (
                            <div
                                id={`premium-icon-svg-${blockId}`}
                                className="premium-icon-svg-class"
                                data-src={svgUrl}
                            ></div>
                        )}
                        {lottieURl && iconTypeSelect == "lottie" && (
                            <span
                                className="premium-icon premium-lottie-animation"
                                data-loop={loop}
                                data-lottieurl={`${lottieURl}`}
                                data-reverse={reversedir}
                                data-trigger={"none"}
                            ></span>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default save;
