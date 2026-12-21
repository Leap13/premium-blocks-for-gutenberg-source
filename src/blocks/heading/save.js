/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * Wordpress dependencies
 */
import { Fragment } from "@wordpress/element";
import { RichText, useBlockProps } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import { GenIcon, FaIco, Ico } from "@pbg/components";

export default function save(props) {
    const { attributes, className } = props;

    const {
        blockId,
        titleTag,
        style,
        title,
        iconValue,
        iconTypeSelect,
        selectedIcon,
        lottieURl,
        loop,
        reversedir,
        iconPosition,
        imageID,
        imageURL,
        alt,
        link,
        url,
        stripePosition,
        titleStyles,
        backgroundText,
        BackText,
        imgTagWidth,
        imgTagHeight,
        svgUrl,
        follow,
        target,
        textColorType,
        clipBackground
    } = attributes;

    const styleContainer = title.split("").map((letter, index) => {
        return (
            <RichText.Content
                key={index}
                tagName="span"
                className={`premium-title-style9-letter`}
                value={letter}
                {...(textColorType == 'noise-effect' && { title })}
            />
        );
    });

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
                        className={`wp-image-${imageID}`}
                        alt={alt}
                        loading="lazy"
                        width={imgTagWidth}
                        height={imgTagHeight}
                    />
                );
            case "lottie":
                return lottieURl ? (
                    <span
                        className="premium-lottie-animation"
                        data-loop={loop}
                        data-lottieurl={`${lottieURl}`}
                        data-reverse={reversedir}
                        data-trigger={"none"}
                    ></span>
                ) : null;
            case "svg":
                return (
                    <div
                        id={`premium-title-svg-${blockId}`}
                        className="premium-title-svg-class"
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
                    `premium-heading ${style} ${blockId}`
                ),
            })}
        >
            <div
                className={`premium-title-container ${style !== "style8" && style !== "style9" && textColorType == 'noise-effect'
                    ? `premium-title-container-noise-${textColorType == 'noise-effect' && 'true'}`
                    : ""
                    } ${style} ${backgroundText ? "premium-title-bg-text" : ""}`}
                {...(textColorType == 'noise-effect' && { title })}
                data-backgroundtext={backgroundText ? BackText : ""}
                id={blockId}
                data-icontype={iconTypeSelect}
            >
                {React.createElement(
                    titleTag,
                    {
                        className: `premium-title-header premium-title-${style}__wrap ${iconValue ? iconPosition : ""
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
                        {style === "style7" ? (
                            <Fragment>
                                {((iconPosition != "top" && iconValue) ||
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
                                    {iconPosition === "top" && (
                                        <span
                                            className={`premium-title-style7-stripe__wrap premium-stripe-${stripePosition}`}
                                        >
                                            <span
                                                className={`premium-title-style7-stripe-span`}
                                            ></span>
                                        </span>
                                    )}
                                    <RichText.Content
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
                                        {...(textColorType == 'noise-effect' && { title })}
                                    />
                                </span>
                            </Fragment>
                        ) : style === "style9" ? (
                            <Fragment>
                                {renderIcon()}
                                <span
                                    className={`premium-letters-container`}
                                    {...(textColorType == 'noise-effect' && { title })}
                                >
                                    {styleContainer}
                                </span>
                            </Fragment>
                        ) : (
                            <Fragment>
                                {renderIcon()}
                                <RichText.Content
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
                                    {...(textColorType == 'noise-effect' && { title })}
                                />
                            </Fragment>
                        )}
                        {link && url !== " " && (
                            <a
                                className="premium-title-header-link"
                                rel={`noopener noreferrer ${follow ? "nofollow" : ""
                                    }`}
                                target={target ? "_blank" : "_self"}
                                href={`${url}`}
                            ></a>
                        )}
                    </Fragment>
                )}
            </div>
        </div>
    );
}
