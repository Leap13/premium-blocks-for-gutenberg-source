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
import { filterJsCss } from "@pbg/helpers";
import { GenIcon, FaIco, Ico } from "@pbg/components";

const deprecatedAttributes_2_2_2 = {
    blockId: {
        type: "string",
    },
    classMigrate: {
        type: "boolean",
        default: false,
    },
    align: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    imgTagHeight: {
        type: "number",
        default: 0,
    },
    imgTagWidth: {
        type: "number",
        default: 0,
    },
    style: {
        type: "string",
        default: "default",
        isStyle: true,
    },
    title: {
        type: "string",
        default: "Premium Title",
    },
    iconValue: {
        type: "boolean",
        default: false,
    },
    iconTypeSelect: {
        type: "string",
        default: "icon",
    },
    icons: {
        type: "array",
        default: [
            {
                iconn: "dashicons admin-site",
                link: "",
                target: "_self",
                size: "40",
                width: "2",
                title: "",
                style: "default",
            },
        ],
    },
    icon: {
        type: "string",
        default: "dashicons admin-site",
    },
    iconPosition: {
        type: "string",
        default: "before",
        isStyle: true,
    },
    imageID: {
        type: "number",
    },
    imageURL: {
        type: "string",
    },
    alt: {
        type: "string",
        default: "",
    },
    link: {
        type: "boolean",
        default: false,
    },
    backgroundText: {
        type: "boolean",
        default: false,
        isStyle: true,
    },
    BackText: {
        type: "string",
        default: "Awesome Title",
    },
    textWidth: {
        type: "number",
        isStyle: true,
    },
    url: {
        type: "string",
        default: "#",
    },
    iconAlign: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
        isStyle: true,
    },
    stripePosition: {
        type: "string",
        default: "top",
        isStyle: true,
    },
    titleStyles: {
        type: "array",
        default: [
            {
                titleColor: "",
                shinyColor: "#fff",
                blurColor: "#000",
                BGColor: "#EAEAEA",
                lineColor: "var(--pbg-global-color1,#0085BA)",
                triangleColor: "var(--pbg-global-color1,#0085BA)",
                stripeColor: "var(--pbg-global-color1,#0085BA)",
                blurShadow: "120",
                animateDelay: "2",
                animateduration: "1",
            },
        ],
        isStyle: true,
    },
    titlePadding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
        isStyle: true,
    },
    titleMargin: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
        isStyle: true,
    },
    titleBorder: {
        type: "object",
        default: {
            borderType: "none",
            borderColor: "",
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
        },
        isStyle: true,
    },
    titleShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
        },
        isStyle: true,
    },
    titleTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            textDecoration: "",
            textTransform: "",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
        },
        isStyle: true,
    },
    stripeAlign: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
        isStyle: true,
    },
    stripeWidth: {
        type: "object",
        default: {
            Desktop: 120,
            Tablet: 120,
            Mobile: 120,
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    stripeHeight: {
        type: "object",
        default: {
            Desktop: 5,
            Tablet: 5,
            Mobile: 5,
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    stripeTopSpacing: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    stripeBottomSpacing: {
        type: "object",
        default: {
            Desktop: 0,
            Tablet: 0,
            Mobile: 0,
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    textStyles: {
        type: "array",
        default: [
            {
                textBackColor: "",
                rotateText: 0,
                rotateTextTablet: 0,
                rotateTextMobile: 0,
            },
        ],
        isStyle: true,
    },
    textTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            textDecoration: "",
            textTransform: "",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
        },
        isStyle: true,
    },
    textBackshadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
        },
        isStyle: true,
    },
    horizontalText: {
        type: "object",
        default: {
            Desktop: 0,
            Tablet: 0,
            Mobile: 0,
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    verticalText: {
        type: "object",
        default: {
            Desktop: 0,
            Tablet: 0,
            Mobile: 0,
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    rotateText: {
        type: "object",
        default: {
            Desktop: 1,
            Tablet: 1,
            Mobile: 1,
            unit: "deg",
        },
        isStyle: true,
    },
    iconStyles: {
        type: "array",
        default: [
            {
                iconColor: "",
            },
        ],
        isStyle: true,
    },
    iconshadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
        },
        isStyle: true,
    },
    iconPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
        isStyle: true,
    },
    iconMargin: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
        isStyle: true,
    },
    iconBG: {
        type: "object",
        default: {
            backgroundType: "",
            backgroundColor: "",
            backgroundImageID: "",
            backgroundImageURL: "",
            backgroundPosition: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
            },
            backgroundRepeat: {
                Desktop: "no-repeat",
                Tablet: "",
                Mobile: "",
            },
            backgroundSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
            },
            fixed: false,
            gradientLocationOne: "0",
            gradientColorTwo: "",
            gradientLocationTwo: "100",
            gradientAngle: "180",
            gradientPosition: "center center",
            gradientType: "linear",
        },
        isStyle: true,
    },
    iconSize: {
        type: "object",
        default: {
            Desktop: "40",
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    imgWidth: {
        type: "object",
        default: {
            Desktop: "40",
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    iconBorder: {
        type: "object",
        default: {
            borderType: "none",
            borderColor: "",
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
        },
        isStyle: true,
    },
    strokeStyles: {
        type: "array",
        default: [
            {
                stroke: false,
                strokeColor: "",
            },
        ],
        isStyle: true,
    },
    strokeFull: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    iconBGColor: {
        type: "string",
        isStyle: true,
    },
    z_index: {
        type: "number",
        isStyle: true,
    },
    blend: {
        type: "string",
    },
    lottieURl: {
        type: "string",
    },
    loop: {
        type: "boolean",
        default: true,
    },
    reversedir: {
        type: "boolean",
        default: false,
    },
    target: {
        type: "boolean",
        default: false,
    },
    zIndex: {
        type: "number",
        isStyle: true,
    },
    titleTag: {
        type: "string",
        default: "h2",
    },
    svgUrl: {
        type: "string",
        default: "",
    },
    iconHoverColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    iconHoverBG: {
        type: "object",
        default: {
            backgroundType: "",
            backgroundColor: "",
            backgroundImageID: "",
            backgroundImageURL: "",
            backgroundPosition: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
            },
            backgroundRepeat: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
            },
            backgroundSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
            },
            fixed: false,
            gradientLocationOne: "0",
            gradientColorTwo: "",
            gradientLocationTwo: "100",
            gradientAngle: "180",
            gradientPosition: "center center",
            gradientType: "linear",
        },
        isStyle: true,
    },
    borderHoverColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    selectedIcon: {
        type: "string",
        default: "dashicons admin-site",
    },
    iconColor: {
        type: "string",
        default: "",
    },
    follow: {
        type: "boolean",
        default: false,
    },
};

const deprecatedContent = {
    attributes: deprecatedAttributes_2_2_2,
    save: (props) => {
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
            imageURL,
            alt,
            link,
            url,
            iconAlign,
            stripePosition,
            titleStyles,
            backgroundText,
            BackText,
            titleShadow,
            icons,
            imgTagWidth,
            imgTagHeight,
            svgUrl,
            follow,
            target,
        } = attributes;

        const styleContainer = title.split("").map((letter, index) => {
            return (
                <RichText.Content
                    key={index}
                    tagName="span"
                    className={`premium-title-style9-letter`}
                    value={letter}
                    style={filterJsCss({
                        color: titleStyles[0].titleColor,
                    })}
                />
            );
        });

        return (
            <div
                {...useBlockProps.save({
                    className: clsx(
                        className,
                        `premium-heading ${style} ${blockId}`,
                    ),
                })}
            >
                <div
                    className={`premium-title-container ${style} ${
                        backgroundText ? "premium-title-bg-text" : ""
                    }`}
                    data-backgroundtext={backgroundText ? BackText : ""}
                    id={blockId}
                    data-icontype={iconTypeSelect}
                >
                    {React.createElement(
                        titleTag,
                        {
                            className: `premium-title-header premium-title-${style}__wrap ${
                                iconValue ? iconPosition : ""
                            } ${
                                iconPosition == "top"
                                    ? `premium-title-${iconAlign?.["Desktop"]} premium-title-tablet-${iconAlign?.["Tablet"]} premium-title-mobile-${iconAlign?.["Mobile"]}`
                                    : ""
                            }`,
                            "data-blur-delay": `${
                                style === "style8" || style === "style9"
                                    ? titleStyles[0].animateDelay
                                    : ""
                            }`,
                            "data-shiny-dur": `${
                                style === "style8" || style === "style9"
                                    ? titleStyles[0].animateduration
                                    : ""
                            }`,
                        },

                        <Fragment>
                            {style === "style7" ? (
                                <Fragment>
                                    {iconPosition != "top" && iconValue && (
                                        <span
                                            className={`premium-title-style7-stripe__wrap premium-stripe-${stripePosition}`}
                                        >
                                            <span
                                                className={`premium-title-style7-stripe-span`}
                                            ></span>
                                        </span>
                                    )}
                                    {!iconValue && (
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
                                        {iconValue &&
                                            iconTypeSelect == "icon" && (
                                                <GenIcon
                                                    className={`premium-title-icon ${selectedIcon}`}
                                                    name={selectedIcon}
                                                    htmltag={"span"}
                                                    icon={
                                                        "fa" ===
                                                        selectedIcon.substring(
                                                            0,
                                                            2,
                                                        )
                                                            ? FaIco[
                                                                  selectedIcon
                                                              ]
                                                            : Ico[selectedIcon]
                                                    }
                                                    strokeWidth={
                                                        "fe" ===
                                                        selectedIcon.substring(
                                                            0,
                                                            2,
                                                        )
                                                            ? icons[0].width
                                                            : undefined
                                                    }
                                                />
                                            )}
                                        {iconValue &&
                                            iconTypeSelect == "img" && (
                                                <img
                                                    src={imageURL}
                                                    srcSet={imageURL}
                                                    sizes="(max-width: 480px) 150px"
                                                    alt={alt}
                                                    loading="lazy"
                                                    width={imgTagWidth}
                                                    height={imgTagHeight}
                                                />
                                            )}
                                        {iconValue &&
                                            iconTypeSelect == "lottie" && (
                                                <span
                                                    className="premium-lottie-animation"
                                                    data-loop={loop}
                                                    data-lottieurl={`${lottieURl}`}
                                                    data-reverse={reversedir}
                                                    data-trigger={"none"}
                                                ></span>
                                            )}
                                        {iconValue &&
                                            "svg" === iconTypeSelect && (
                                                <div
                                                    id={`premium-title-svg-${blockId}`}
                                                    className="premium-title-svg-class"
                                                    data-src={svgUrl}
                                                ></div>
                                            )}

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
                                            className={`premium-title-text-title`}
                                            value={title}
                                            style={filterJsCss({
                                                color: titleStyles[0]
                                                    .titleColor,
                                                textShadow: `${titleShadow.horizontal}px ${titleShadow.vertical}px ${titleShadow.blur}px ${titleShadow.color}`,
                                            })}
                                        />
                                    </span>
                                </Fragment>
                            ) : style === "style9" ? (
                                <Fragment>
                                    {iconValue && iconTypeSelect == "icon" && (
                                        <GenIcon
                                            className={`premium-title-icon ${selectedIcon}`}
                                            name={selectedIcon}
                                            htmltag={"span"}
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
                                    {iconValue && iconTypeSelect == "img" && (
                                        <img
                                            src={imageURL}
                                            alt={alt}
                                            srcSet={imageURL}
                                            sizes="(max-width: 480px) 150px"
                                            loading="lazy"
                                            width={imgTagWidth}
                                            height={imgTagHeight}
                                        />
                                    )}
                                    {iconValue &&
                                        iconTypeSelect == "lottie" && (
                                            <span
                                                className="premium-lottie-animation"
                                                data-loop={loop}
                                                data-lottieurl={`${lottieURl}`}
                                                data-reverse={reversedir}
                                                data-trigger={"none"}
                                            ></span>
                                        )}
                                    {iconValue && "svg" === iconTypeSelect && (
                                        <div
                                            id={`premium-title-svg-${blockId}`}
                                            className="premium-title-svg-class"
                                            data-src={svgUrl}
                                        ></div>
                                    )}
                                    <span
                                        className={`premium-letters-container`}
                                        style={filterJsCss({
                                            color: titleStyles[0].titleColor,
                                            textShadow: `${titleShadow.horizontal}px ${titleShadow.vertical}px ${titleShadow.blur}px ${titleShadow.color}`,
                                        })}
                                    >
                                        {styleContainer}
                                    </span>
                                </Fragment>
                            ) : (
                                <Fragment>
                                    {iconValue && iconTypeSelect == "icon" && (
                                        <GenIcon
                                            className={`premium-title-icon ${selectedIcon}`}
                                            name={selectedIcon}
                                            htmltag={"span"}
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
                                    {iconValue && iconTypeSelect == "img" && (
                                        <img
                                            src={imageURL}
                                            srcSet={imageURL}
                                            sizes="(max-width: 480px) 150px"
                                            alt={alt}
                                            loading="lazy"
                                            width={imgTagWidth}
                                            height={imgTagHeight}
                                        />
                                    )}
                                    {iconValue &&
                                        iconTypeSelect == "lottie" && (
                                            <span
                                                className=" premium-lottie-animation"
                                                data-loop={loop}
                                                data-lottieurl={`${lottieURl}`}
                                                data-reverse={reversedir}
                                                data-trigger={"none"}
                                            ></span>
                                        )}
                                    {iconValue && "svg" === iconTypeSelect && (
                                        <div
                                            id={`premium-title-svg-${blockId}`}
                                            className="premium-title-svg-class"
                                            data-src={svgUrl}
                                        ></div>
                                    )}
                                    <RichText.Content
                                        tagName="span"
                                        className={`premium-title-text-title`}
                                        value={title}
                                        style={filterJsCss({
                                            minHeight: "15px",
                                            color: titleStyles[0].titleColor,
                                            textShadow: `${titleShadow.horizontal}px ${titleShadow.vertical}px ${titleShadow.blur}px ${titleShadow.color}`,
                                        })}
                                    />
                                </Fragment>
                            )}
                            {link && url !== " " && (
                                <a
                                    rel={`noopener noreferrer ${
                                        follow ? "nofollow" : ""
                                    }`}
                                    target={target ? "_blank" : "_self"}
                                    href={`${url}`}
                                ></a>
                            )}
                        </Fragment>,
                    )}
                </div>
            </div>
        );
    },
};

export default deprecatedContent;
