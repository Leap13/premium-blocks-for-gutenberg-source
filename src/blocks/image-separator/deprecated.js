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
import { filterJsCss } from "@pbg/helpers";
import { GenIcon, FaIco, Ico } from "@pbg/components";

const newAttributes_2_1_54 = {
    blockId: {
        type: "string",
    },
    cover: {
        type: "string",
        default: "",
    },
    imgTagHeight: {
        type: "number",
        default: "",
    },
    imgTagWidth: {
        type: "number",
        default: "",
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
    iconType: {
        type: "string",
        default: "image",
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
    },
    url: {
        type: "string",
    },
    gutter: {
        type: "number",
        default: -50,
        isStyle: true,
    },
    imgFilter: {
        type: "object",
        default: {
            contrast: "100",
            blur: "0",
            bright: "100",
            saturation: "100",
            hue: "0",
        },
        isStyle: true,
    },
    imgFilterHover: {
        type: "object",
        default: {
            contrast: "",
            blur: "",
            bright: "",
            saturation: "",
            hue: "",
        },
        isStyle: true,
    },
    linkTarget: {
        type: "boolean",
        default: false,
    },
    imgFit: {
        type: "string",
        value: "fill",
        isStyle: true,
    },
    imgMask: {
        type: "boolean",
        default: false,
    },
    imgMaskURL: {
        type: "string",
    },
    imgMaskID: {
        type: "number",
    },
    maskSize: {
        type: "string",
        default: "contain",
        isStyle: true,
    },
    maskPosition: {
        type: "string",
        default: "center center",
        isStyle: true,
    },
    iconStyles: {
        type: "array",
        default: [
            {
                advancedBorder: false,
                icon: "dashicons admin-site",
                iconColor: "",
                iconBGColor: "",
                iconColorHover: "",
                iconBGColorHover: "",
                advancedBorderValue: "",
                imgHeightType: "px",
            },
        ],
        isStyle: true,
    },
    icons: {
        type: "array",
        default: [
            {
                iconn: "dashicons admin-site",
                link: "",
                target: "_self",
                size: "200",
                width: "2",
                title: "",
                style: "default",
            },
        ],
    },
    iconSize: {
        type: "object",
        default: {
            Desktop: "200",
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
    imgHeight: {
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
    svgUrl: {
        type: "string",
        default: "",
    },
    iconTypeSelect: {
        type: "string",
        default: "img",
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
    iconColor: {
        type: "string",
        default: "",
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
    iconHoverColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    borderHoverColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    imgWidth: {
        type: "object",
        default: {
            Desktop: "200",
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
    selectedIcon: {
        type: "string",
        default: "dashicons admin-site",
    },
    follow: {
        type: "boolean",
        default: false,
    },
};

const deprecatedAttributes_2_2_2 = {
    blockId: {
        type: "string",
    },
    cover: {
        type: "string",
        default: "",
    },
    imgTagHeight: {
        type: "number",
        default: "",
    },
    imgTagWidth: {
        type: "number",
        default: "",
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
    iconType: {
        type: "string",
        default: "image",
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
    },
    url: {
        type: "string",
    },
    gutter: {
        type: "number",
        default: -50,
        isStyle: true,
    },
    imgFilter: {
        type: "object",
        default: {
            contrast: "100",
            blur: "0",
            bright: "100",
            saturation: "100",
            hue: "0",
        },
        isStyle: true,
    },
    imgFilterHover: {
        type: "object",
        default: {
            contrast: "",
            blur: "",
            bright: "",
            saturation: "",
            hue: "",
        },
        isStyle: true,
    },
    linkTarget: {
        type: "boolean",
        default: false,
    },
    imgFit: {
        type: "string",
        value: "fill",
        isStyle: true,
    },
    imgMask: {
        type: "boolean",
        default: false,
    },
    imgMaskURL: {
        type: "string",
    },
    imgMaskID: {
        type: "number",
    },
    maskSize: {
        type: "string",
        default: "contain",
        isStyle: true,
    },
    maskPosition: {
        type: "string",
        default: "center center",
        isStyle: true,
    },
    iconStyles: {
        type: "array",
        default: [
            {
                advancedBorder: false,
                icon: "dashicons admin-site",
                iconColor: "",
                iconBGColor: "",
                iconColorHover: "",
                iconBGColorHover: "",
                advancedBorderValue: "",
                imgHeightType: "px",
            },
        ],
        isStyle: true,
    },
    icons: {
        type: "array",
        default: [
            {
                iconn: "dashicons admin-site",
                link: "",
                target: "_self",
                size: "200",
                width: "2",
                title: "",
                style: "default",
            },
        ],
    },
    iconSize: {
        type: "object",
        default: {
            Desktop: "200",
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
    imgHeight: {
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
    svgUrl: {
        type: "string",
        default: "",
    },
    iconTypeSelect: {
        type: "string",
        default: "img",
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
    iconColor: {
        type: "string",
        default: "",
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
    iconHoverColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    borderHoverColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    imgWidth: {
        type: "object",
        default: {
            Desktop: "200",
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
    selectedIcon: {
        type: "string",
        default: "dashicons admin-site",
    },
    follow: {
        type: "boolean",
        default: false,
    },
};

const deprecatedAttributes_2_2_21 = {
    blockId: {
        type: "string",
    },
    cover: {
        type: "string",
        default: "",
    },
    imgTagHeight: {
        type: "number",
        default: "",
    },
    imgTagWidth: {
        type: "number",
        default: "",
    },
    iconAlign: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    iconType: {
        type: "string",
        default: "image",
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
    },
    url: {
        type: "string",
    },
    gutter: {
        type: "number",
        default: -50,
        isStyle: true,
    },
    imgFilter: {
        type: "object",
        default: {
            contrast: "100",
            blur: "0",
            bright: "100",
            saturation: "100",
            hue: "0",
        },
        isStyle: true,
    },
    imgFilterHover: {
        type: "object",
        default: {
            contrast: "",
            blur: "",
            bright: "",
            saturation: "",
            hue: "",
        },
        isStyle: true,
    },
    linkTarget: {
        type: "boolean",
        default: false,
    },
    imgFit: {
        type: "string",
        value: "fill",
        isStyle: true,
    },
    imgMask: {
        type: "boolean",
        default: false,
    },
    imgMaskURL: {
        type: "string",
    },
    imgMaskID: {
        type: "number",
    },
    maskSize: {
        type: "string",
        default: "contain",
        isStyle: true,
    },
    maskPosition: {
        type: "string",
        default: "center center",
        isStyle: true,
    },
    iconStyles: {
        type: "array",
        default: [
            {
                advancedBorder: false,
                icon: "dashicons admin-site",
                iconColor: "",
                iconBGColor: "",
                iconColorHover: "",
                iconBGColorHover: "",
                advancedBorderValue: "",
                imgHeightType: "px",
            },
        ],
        isStyle: true,
    },
    icons: {
        type: "array",
        default: [
            {
                iconn: "dashicons admin-site",
                link: "",
                target: "_self",
                size: "200",
                width: "2",
                title: "",
                style: "default",
            },
        ],
    },
    iconSize: {
        type: "object",
        default: {
            Desktop: "200",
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
    imgHeight: {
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
    svgUrl: {
        type: "string",
        default: "",
    },
    iconTypeSelect: {
        type: "string",
        default: "img",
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
    iconColor: {
        type: "string",
        default: "",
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
    iconHoverColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    borderHoverColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    imgWidth: {
        type: "object",
        default: {
            Desktop: "200",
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
    selectedIcon: {
        type: "string",
        default: "dashicons admin-site",
    },
    follow: {
        type: "boolean",
        default: false,
    },
};

const deprecated = [
    {
        attributes: deprecatedAttributes_2_2_21,
        save: (props) => {
            const { className } = props;

            const {
                blockId,
                imageID,
                imageURL,
                alt,
                link,
                url,
                gutter,
                imgFilter,
                linkTarget,
                iconStyles,
                imgFit,
                imgMaskURL,
                maskSize,
                maskPosition,
                selectedIcon,
                iconBorder,
                icons,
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
                    <div
                        className={`premium-image-separator-container`}
                        style={filterJsCss({
                            transform: `translateY(${gutter}%)`,
                            filter:
                                iconTypeSelect === "img"
                                    ? `brightness( ${imgFilter?.bright}% ) contrast( ${imgFilter?.contrast}% ) saturate( ${imgFilter?.saturation}% ) blur( ${imgFilter?.blur}px ) hue-rotate( ${imgFilter?.hue}deg )`
                                    : "",
                        })}
                    >
                        {iconTypeSelect === "icon" && (
                            <GenIcon
                                className={`premium-image-separator-icon ${selectedIcon} premium-image-separator-${iconStyles[0].advancedBorder}`}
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
                        {iconTypeSelect === "img" && imageURL && (
                            <img
                                src={imageURL}
                                alt={alt}
                                loading="lazy"
                                className={`wp-image-${imageID}`}
                                width={imgTagWidth}
                                height={imgTagHeight}
                                style={filterJsCss({
                                    borderColor: iconStyles[0].advancedBorder
                                        ? ""
                                        : iconBorder.borderColor,
                                    borderStyle: iconStyles[0].advancedBorder
                                        ? ""
                                        : iconBorder.borderType,
                                    maskSize: `${maskSize}`,
                                    maskPosition: `${maskPosition}`,
                                    maskImage: imgMaskURL
                                        ? `url("${imgMaskURL}")`
                                        : "",
                                    WebkitMaskImage: imgMaskURL
                                        ? `url("${imgMaskURL}")`
                                        : "",
                                    WebkitMaskSize: `${maskSize}`,
                                    WebkitMaskPosition: `${maskPosition}`,
                                    objectFit: `${imgFit}`,
                                })}
                            />
                        )}
                        {"svg" === iconTypeSelect && (
                            <div
                                id={`premium-image-separator-svg-${blockId}`}
                                className="premium-image-separator-svg-class"
                                data-src={svgUrl}
                            ></div>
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
        },
    },
    {
        attributes: deprecatedAttributes_2_2_2,
        save: (props) => {
            const { className } = props;

            const {
                blockId,
                imageURL,
                alt,
                link,
                url,
                gutter,
                imgFilter,
                linkTarget,
                iconStyles,
                imgFit,
                imgMaskURL,
                maskSize,
                maskPosition,
                selectedIcon,
                iconBorder,
                icons,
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
                    <div
                        className={`premium-image-separator-container`}
                        style={filterJsCss({
                            transform: `translateY(${gutter}%)`,
                            filter:
                                iconTypeSelect === "img"
                                    ? `brightness( ${imgFilter?.bright}% ) contrast( ${imgFilter?.contrast}% ) saturate( ${imgFilter?.saturation}% ) blur( ${imgFilter?.blur}px ) hue-rotate( ${imgFilter?.hue}deg )`
                                    : "",
                        })}
                    >
                        {iconTypeSelect === "icon" && (
                            <GenIcon
                                className={`premium-image-separator-icon ${selectedIcon} premium-image-separator-${iconStyles[0].advancedBorder}`}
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
                        {iconTypeSelect === "img" && imageURL && (
                            <img
                                src={imageURL}
                                alt={alt}
                                loading="lazy"
                                srcSet={imageURL}
                                sizes="(max-width: 480px) 150px"
                                width={imgTagWidth}
                                height={imgTagHeight}
                                style={filterJsCss({
                                    borderColor: iconStyles[0].advancedBorder
                                        ? ""
                                        : iconBorder.borderColor,
                                    borderStyle: iconStyles[0].advancedBorder
                                        ? ""
                                        : iconBorder.borderType,
                                    maskSize: `${maskSize}`,
                                    maskPosition: `${maskPosition}`,
                                    maskImage: imgMaskURL
                                        ? `url("${imgMaskURL}")`
                                        : "",
                                    WebkitMaskImage: imgMaskURL
                                        ? `url("${imgMaskURL}")`
                                        : "",
                                    WebkitMaskSize: `${maskSize}`,
                                    WebkitMaskPosition: `${maskPosition}`,
                                    objectFit: `${imgFit}`,
                                })}
                            />
                        )}
                        {"svg" === iconTypeSelect && (
                            <div
                                id={`premium-image-separator-svg-${blockId}`}
                                className="premium-image-separator-svg-class"
                                data-src={svgUrl}
                            ></div>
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
                                rel={`noopener noreferrer ${
                                    follow ? "nofollow" : ""
                                }`}
                            ></a>
                        )}
                    </div>
                </div>
            );
        },
    },
    {
        attributes: newAttributes_2_1_54,
        isEligible: (attributes) => {
            return typeof attributes.follow === "boolean";
        },
        migrate: (attributes) => {
            let newAttributes = {
                follow: false,
            };
            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
            const { attributes, className } = props;

            const {
                blockId,
                imageURL,
                alt,
                link,
                url,
                gutter,
                imgFilter,
                linkTarget,
                iconStyles,
                imgFit,
                imgMaskURL,
                maskSize,
                maskPosition,
                selectedIcon,
                iconBorder,
                icons,
                imgTagHeight,
                imgTagWidth,
                svgUrl,
                lottieURl,
                loop,
                reversedir,
                iconTypeSelect,
            } = attributes;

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
                    <div
                        className={`premium-image-separator-container`}
                        style={filterJsCss({
                            transform: `translateY(${gutter}%)`,
                            filter:
                                iconTypeSelect === "img"
                                    ? `brightness( ${imgFilter?.bright}% ) contrast( ${imgFilter?.contrast}% ) saturate( ${imgFilter?.saturation}% ) blur( ${imgFilter?.blur}px ) hue-rotate( ${imgFilter?.hue}deg )`
                                    : "",
                        })}
                    >
                        {iconTypeSelect === "icon" && (
                            <GenIcon
                                className={`premium-image-separator-icon ${selectedIcon} premium-image-separator-${iconStyles[0].advancedBorder}`}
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
                        {iconTypeSelect === "img" && imageURL && (
                            <img
                                src={imageURL}
                                alt={alt}
                                loading="lazy"
                                srcSet={imageURL}
                                sizes="(max-width: 480px) 150px"
                                width={imgTagWidth}
                                height={imgTagHeight}
                                style={filterJsCss({
                                    borderColor: iconStyles[0].advancedBorder
                                        ? ""
                                        : iconBorder.borderColor,
                                    borderStyle: iconStyles[0].advancedBorder
                                        ? ""
                                        : iconBorder.borderType,
                                    maskSize: `${maskSize}`,
                                    maskPosition: `${maskPosition}`,
                                    maskImage: imgMaskURL
                                        ? `url("${imgMaskURL}")`
                                        : "",
                                    WebkitMaskImage: imgMaskURL
                                        ? `url("${imgMaskURL}")`
                                        : "",
                                    WebkitMaskSize: `${maskSize}`,
                                    WebkitMaskPosition: `${maskPosition}`,
                                    objectFit: `${imgFit}`,
                                })}
                            />
                        )}
                        {"svg" === iconTypeSelect && (
                            <div
                                id={`premium-image-separator-svg-${blockId}`}
                                className="premium-image-separator-svg-class"
                                data-src={svgUrl}
                            ></div>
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
                                rel="noopener noreferrer"
                            ></a>
                        )}
                    </div>
                </div>
            );
        },
    },
];
export default deprecated;
