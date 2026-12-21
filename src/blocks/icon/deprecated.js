/**
 * External dependencies
 */
import hexToRgba from "hex-to-rgba";
import clsx from "clsx";
/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useBlockProps } from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import { gradientBackground, filterJsCss, generateCss } from "@pbg/helpers";
import { GenIcon, FaIco, Ico } from "@pbg/components";

const className = "premium-icon";

const attributes = {
    iconBorder: {
        type: "boolean",
        default: false,
    },
    wrapBorder: {
        type: "boolean",
        default: false,
    },
    iconType: {
        type: "string",
        default: "dash",
    },
    selectedIcon: {
        type: "string",
        default: "dashicons dashicons-admin-site",
    },
    align: {
        type: "string",
        default: "center",
    },
    hoverEffect: {
        type: "string",
        default: "none",
    },
    iconSize: {
        type: "number",
    },
    iconSizeUnit: {
        type: "string",
        default: "px",
    },
    iconColor: {
        type: "string",
        default: "#6ec1e4",
    },
    iconBack: {
        type: "string",
    },
    iconOpacity: {
        type: "number",
        default: "1",
    },
    padding: {
        type: "string",
        default: "up",
    },
    shadowColor: {
        type: "string",
    },
    shadowBlur: {
        type: "number",
        default: "0",
    },
    shadowHorizontal: {
        type: "number",
        default: "0",
    },
    shadowVertical: {
        type: "number",
        default: "0",
    },
    paddingT: {
        type: "number",
    },
    paddingR: {
        type: "number",
    },
    paddingB: {
        type: "number",
    },
    paddingL: {
        type: "number",
    },
    paddingU: {
        type: "string",
        default: "px",
    },
    margin: {
        type: "string",
        default: "up",
    },
    marginT: {
        type: "number",
    },
    marginR: {
        type: "number",
    },
    marginB: {
        type: "number",
    },
    marginL: {
        type: "number",
    },
    borderType: {
        type: "string",
        default: "none",
    },
    borderWidth: {
        type: "number",
        default: "1",
    },
    iconBorderTop: {
        type: "number",
        default: 1,
    },
    iconBorderRight: {
        type: "number",
        default: 1,
    },
    iconBorderBottom: {
        type: "number",
        default: 1,
    },
    iconBorderLeft: {
        type: "number",
        default: 1,
    },
    borderRadius: {
        type: "number",
        default: 100,
    },
    borderColor: {
        type: "string",
    },
    backgroundColor: {
        type: "string",
    },
    backgroundOpacity: {
        type: "number",
        default: "1",
    },
    background: {
        type: "string",
    },
    imageID: {
        type: "string",
    },
    imageURL: {
        type: "string",
    },
    backgroundRepeat: {
        type: "string",
        default: "no-repeat",
    },
    backgroundPosition: {
        type: "string",
        default: "top center",
    },
    backgroundSize: {
        type: "string",
        default: "auto",
    },
    fixed: {
        type: "boolean",
        default: false,
    },
    wrapBorderType: {
        type: "string",
        default: "none",
    },
    wrapBorderWidth: {
        type: "number",
        default: "1",
    },
    wrapBorderTop: {
        type: "number",
        default: 1,
    },
    wrapBorderRight: {
        type: "number",
        default: 1,
    },
    wrapBorderBottom: {
        type: "number",
        default: 1,
    },
    wrapBorderLeft: {
        type: "number",
        default: 1,
    },
    wrapBorderRadius: {
        type: "number",
    },
    wrapBorderColor: {
        type: "string",
    },
    wrapPadding: {
        type: "string",
        default: "up",
    },
    wrapShadowColor: {
        type: "string",
    },
    wrapShadowBlur: {
        type: "number",
        default: "0",
    },
    wrapShadowHorizontal: {
        type: "number",
        default: "0",
    },
    wrapShadowVertical: {
        type: "number",
        default: "0",
    },
    wrapShadowPosition: {
        type: "string",
        default: "",
    },
    wrapPaddingT: {
        type: "number",
    },
    wrapPaddingR: {
        type: "number",
    },
    wrapPaddingB: {
        type: "number",
    },
    wrapPaddingL: {
        type: "number",
    },
    wrapMargin: {
        type: "string",
        default: "up",
    },
    wrapMarginT: {
        type: "number",
    },
    wrapMarginR: {
        type: "number",
    },
    wrapMarginB: {
        type: "number",
    },
    wrapMarginL: {
        type: "number",
    },
    urlCheck: {
        type: "boolean",
    },
    link: {
        type: "string",
    },
    target: {
        type: "boolean",
    },
    hideDesktop: {
        type: "boolean",
        default: false,
    },
    hideTablet: {
        type: "boolean",
        default: false,
    },
    hideMobile: {
        type: "boolean",
        default: false,
    },
};

const new_attributes = {
    iconStyles: {
        type: "array",
        default: [
            {
                iconSizeUnit: "px",
                iconSize: "",
                iconColor: "",
                iconBack: "",
                iconOpacity: "1",
                borderType: "none",
                borderWidth: "1",
                iconBorderTop: "1",
                iconBorderRight: "1",
                iconBorderBottom: "1",
                iconBorderLeft: "1",
                borderColor: "",
                borderRadius: "100",
                shadowColor: "",
                shadowBlur: "",
                shadowHorizontal: "",
                shadowVertical: "",
            },
        ],
    },
    containerStyles: {
        type: "array",
        default: [
            {
                containerBack: "",
                backgroundOpacity: 1,
                backgroundImageID: "",
                backgroundImageURL: "",
                backgroundRepeat: "no-reapet",
                backgroundPosition: "top center",
                backgroundSize: "auto",
                fixed: false,
                wrapBorderType: "none",
                wrapBorderWidth: "1",
                wrapBorderTop: "1",
                wrapBorderRight: "1",
                wrapBorderBottom: "1",
                wrapBorderLeft: "1",
                wrapBorderColor: "",
                wrapBorderRadius: "",
                wrapShadowColor: "",
                wrapShadowBlur: "0",
                wrapShadowHorizontal: "0",
                wrapShadowVertical: "0",
                wrapShadowPosition: "",
                gradientLocationOne: "0",
                gradientColorTwo: "",
                gradientLocationTwo: "100",
                gradientType: "linear",
                gradientAngle: "180",
                gradientPosition: "center center",
            },
        ],
    },
    backgroundType: {
        type: "string",
        default: "",
    },
    paddingTTablet: {
        type: "number",
    },
    paddingRTablet: {
        type: "number",
    },
    paddingBTablet: {
        type: "number",
    },
    paddingLTablet: {
        type: "number",
    },
    paddingTMobile: {
        type: "number",
    },
    paddingRMobile: {
        type: "number",
    },
    paddingBMobile: {
        type: "number",
    },
    paddingLMobile: {
        type: "number",
    },
    wrapPaddingTTablet: {
        type: "number",
    },
    wrapPaddingRTablet: {
        type: "number",
    },
    wrapPaddingBTablet: {
        type: "number",
    },
    wrapPaddingLTablet: {
        type: "number",
    },
    wrapPaddingTMobile: {
        type: "number",
    },
    wrapPaddingRMobile: {
        type: "number",
    },
    wrapPaddingBMobile: {
        type: "number",
    },
    wrapPaddingLMobile: {
        type: "number",
    },
    marginTTablet: {
        type: "number",
    },
    marginRTablet: {
        type: "number",
    },
    marginBTablet: {
        type: "number",
    },
    marginLTablet: {
        type: "number",
    },
    marginTMobile: {
        type: "number",
    },
    marginRMobile: {
        type: "number",
    },
    marginBMobile: {
        type: "number",
    },
    marginLMobile: {
        type: "number",
    },
    wrapMarginTTablet: {
        type: "number",
    },
    wrapMarginRTablet: {
        type: "number",
    },
    wrapMarginBTablet: {
        type: "number",
    },
    wrapMarginLTablet: {
        type: "number",
    },
    wrapMarginTMobile: {
        type: "number",
    },
    wrapMarginRMobile: {
        type: "number",
    },
    wrapMarginBMobile: {
        type: "number",
    },
    wrapMarginLMobile: {
        type: "number",
    },
};

const v7Attributes = {
    blockId: {
        type: "string",
    },
    classMigrate: {
        type: "boolean",
        default: false,
    },
    wrapBorder: {
        type: "boolean",
        default: false,
    },
    iconType: {
        type: "string",
        default: "dash",
    },
    selectedIcon: {
        type: "string",
        default: "dashicons dashicons-admin-site",
    },
    iconAlign: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
    },
    hoverEffect: {
        type: "string",
        default: "none",
    },
    iconStyles: {
        type: "array",
        default: [
            {
                iconColor: "",
                iconBack: "",
                iconHoverColor: "",
                iconHoverBack: "",
                iconOpacity: "1",
            },
        ],
    },
    urlCheck: {
        type: "boolean",
    },
    link: {
        type: "string",
    },
    target: {
        type: "boolean",
    },
    hideDesktop: {
        type: "boolean",
        default: "",
    },
    hideTablet: {
        type: "boolean",
        default: "",
    },
    hideMobile: {
        type: "boolean",
        default: "",
    },
    iconSize: {
        type: "object",
        default: {
            Desktop: "50",
            Tablet: "50",
            Mobile: "50",
            unit: "px",
        },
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
            unit: "px",
        },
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
            unit: "px",
        },
    },
    wrapMargin: {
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
            unit: "px",
        },
    },
    wrapPadding: {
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
            unit: "px",
        },
    },
    iconBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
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
            },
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
            },
        },
    },
    containerBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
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
            },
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
            },
        },
    },
    containerBackground: {
        type: "object",
        default: {
            backgroundType: "",
            backgroundColor: "",
            backgroundImageID: "",
            backgroundImageURL: "",
            backgroundPosition: "",
            backgroundRepeat: "",
            backgroundSize: "",
            fixed: false,
            gradientLocationOne: "0",
            gradientColorTwo: "",
            gradientLocationTwo: "100",
            gradientAngle: "180",
            gradientPosition: "center center",
            gradientType: "linear",
        },
    },
    containerShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    iconShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
        },
    },
    borderHoverColor: {
        type: "string",
        default: "",
    },
};

const v8Attributes = {
    blockId: {
        type: "string",
    },
    classMigrate: {
        type: "boolean",
        default: false,
    },
    wrapBorder: {
        type: "boolean",
        default: false,
    },
    iconType: {
        type: "string",
        default: "dash",
    },
    iconTypeFile: {
        type: "string",
        default: "icon",
    },
    imageID: {
        type: "string",
    },
    imageURL: {
        type: "string",
    },
    selectedIcon: {
        type: "string",
        default: "dashicons dashicons-admin-site",
    },
    iconAlign: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
    },
    hoverEffect: {
        type: "string",
        default: "none",
    },
    iconStyles: {
        type: "array",
        default: [
            {
                iconColor: "",
                iconBack: "",
                iconHoverColor: "",
                iconHoverBack: "",
                iconOpacity: "1",
            },
        ],
    },
    urlCheck: {
        type: "boolean",
    },
    link: {
        type: "string",
    },
    target: {
        type: "boolean",
    },
    hideDesktop: {
        type: "boolean",
        default: "",
    },
    hideTablet: {
        type: "boolean",
        default: "",
    },
    hideMobile: {
        type: "boolean",
        default: "",
    },
    iconSize: {
        type: "object",
        default: {
            Desktop: "50",
            Tablet: "50",
            Mobile: "50",
            unit: "px",
        },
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
            unit: "px",
        },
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
            unit: "px",
        },
    },
    wrapMargin: {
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
            unit: "px",
        },
    },
    wrapPadding: {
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
            unit: "px",
        },
    },
    iconBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "",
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
            },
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
            },
        },
    },
    containerBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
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
            },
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
            },
        },
    },
    containerBackground: {
        type: "object",
        default: {
            backgroundType: "",
            backgroundColor: "",
            backgroundImageID: "",
            backgroundImageURL: "",
            backgroundPosition: "",
            backgroundRepeat: "",
            backgroundSize: "",
            fixed: false,
            gradientLocationOne: "0",
            gradientColorTwo: "",
            gradientLocationTwo: "100",
            gradientAngle: "180",
            gradientPosition: "center center",
            gradientType: "linear",
        },
    },
    containerShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    iconShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
        },
    },
    borderHoverColor: {
        type: "string",
        default: "",
    },
    imgWidth: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
            unit: "px",
        },
    },
};

const v9Attributes = {
    blockId: {
        type: "string",
    },
    classMigrate: {
        type: "boolean",
        default: false,
    },
    wrapBorder: {
        type: "boolean",
        default: false,
    },
    iconType: {
        type: "string",
        default: "dash",
    },
    iconTypeFile: {
        type: "string",
        default: "icon",
    },
    imageID: {
        type: "string",
    },
    imageURL: {
        type: "string",
    },
    selectedIcon: {
        type: "string",
        default: "dashicons dashicons-admin-site",
    },
    iconAlign: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
    },
    hoverEffect: {
        type: "string",
        default: "none",
    },
    hoversEffect: {
        type: "string",
    },
    iconStyles: {
        type: "array",
        default: [
            {
                iconColor: "",
                iconBack: "",
                iconHoverColor: "",
                iconHoverBack: "",
                iconOpacity: "1",
            },
        ],
    },
    urlCheck: {
        type: "boolean",
    },
    link: {
        type: "string",
    },
    target: {
        type: "boolean",
    },
    hideDesktop: {
        type: "boolean",
        default: "",
    },
    hideTablet: {
        type: "boolean",
        default: "",
    },
    hideMobile: {
        type: "boolean",
        default: "",
    },
    iconSize: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
            unit: "px",
        },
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
            unit: "px",
        },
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
            unit: "px",
        },
    },
    wrapMargin: {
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
            unit: "px",
        },
    },
    wrapPadding: {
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
            unit: "px",
        },
    },
    iconBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "",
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
            },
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
            },
        },
    },
    containerBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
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
            },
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
            },
        },
    },
    containerBackground: {
        type: "object",
        default: {
            backgroundType: "",
            backgroundColor: "",
            backgroundImageID: "",
            backgroundImageURL: "",
            backgroundPosition: "",
            backgroundRepeat: "",
            backgroundSize: "",
            fixed: false,
            gradientLocationOne: "0",
            gradientColorTwo: "",
            gradientLocationTwo: "100",
            gradientAngle: "180",
            gradientPosition: "center center",
            gradientType: "linear",
        },
    },
    containerShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    iconShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
        },
    },
    borderHoverColor: {
        type: "string",
        default: "",
    },
    imgWidth: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
            unit: "px",
        },
    },
    svgUrl: {
        type: "string",
        default: "",
    },
};

const v10Attributes = {
    blockId: {
        type: "string",
    },
    classMigrate: {
        type: "boolean",
        default: false,
    },
    wrapBorder: {
        type: "boolean",
        default: false,
    },
    iconType: {
        type: "string",
        default: "dash",
    },
    iconTypeFile: {
        type: "string",
        default: "icon",
    },
    imageID: {
        type: "string",
    },
    imageURL: {
        type: "string",
    },
    icons: {
        type: "array",
        default: [
            {
                iconn: "dashicons admin-site",
                link: "",
                target: "_self",
                size: "50",
                width: "2",
                title: "",
                style: "default",
            },
        ],
    },
    selectedIcon: {
        type: "string",
        default: "dashicons admin-site",
    },
    iconAlign: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
    },
    hoverEffect: {
        type: "string",
        default: "none",
    },
    hoversEffect: {
        type: "string",
    },
    iconStyles: {
        type: "array",
        default: [
            {
                iconColor: "",
                iconBack: "",
                iconHoverColor: "",
                iconHoverBack: "",
                iconOpacity: "1",
            },
        ],
    },
    urlCheck: {
        type: "boolean",
    },
    link: {
        type: "string",
    },
    target: {
        type: "boolean",
    },
    hideDesktop: {
        type: "boolean",
        default: "",
    },
    hideTablet: {
        type: "boolean",
        default: "",
    },
    hideMobile: {
        type: "boolean",
        default: "",
    },
    iconSize: {
        type: "object",
        default: {
            Desktop: "50",
            Tablet: "",
            Mobile: "",
            unit: "px",
        },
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
            unit: "px",
        },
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
            unit: "px",
        },
    },
    wrapMargin: {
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
            unit: "px",
        },
    },
    wrapPadding: {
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
            unit: "px",
        },
    },
    iconBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "",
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
            },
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
            },
        },
    },
    containerBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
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
            },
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
            },
        },
    },
    containerBackground: {
        type: "object",
        default: {
            backgroundType: "",
            backgroundColor: "",
            backgroundImageID: "",
            backgroundImageURL: "",
            backgroundPosition: "",
            backgroundRepeat: "",
            backgroundSize: "",
            fixed: false,
            gradientLocationOne: "0",
            gradientColorTwo: "",
            gradientLocationTwo: "100",
            gradientAngle: "180",
            gradientPosition: "center center",
            gradientType: "linear",
        },
    },
    containerShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    iconShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
        },
    },
    borderHoverColor: {
        type: "string",
        default: "",
    },
    imgWidth: {
        type: "object",
        default: {
            Desktop: "150",
            Tablet: "150",
            Mobile: "150",
            unit: "px",
        },
    },
    svgUrl: {
        type: "string",
        default: "",
    },
};

const v11Attributes = {
    blockId: {
        type: "string",
    },
    classMigrate: {
        type: "boolean",
        default: false,
    },
    iconType: {
        type: "string",
        default: "dash",
    },
    iconTypeFile: {
        type: "string",
        default: "icon",
    },
    imageID: {
        type: "string",
    },
    imageURL: {
        type: "string",
    },
    alt: {
        type: "string",
        source: "attribute",
        selector: "img",
        attribute: "alt",
        default: "",
    },
    icons: {
        type: "array",
        default: [
            {
                size: "50",
                width: "2",
                title: "",
                style: "default",
            },
        ],
    },
    lottieURl: {
        type: "string",
    },
    loop: {
        type: "boolean",
        default: true,
    },
    imgTagHeight: {
        type: "number",
        default: 0,
    },
    imgTagWidth: {
        type: "number",
        default: 0,
    },
    reversedir: {
        type: "boolean",
        default: false,
    },
    selectedIcon: {
        type: "string",
        default: "dashicons admin-site",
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
    hoverEffect: {
        type: "string",
        default: "none",
        isStyle: true,
    },
    hoversEffect: {
        type: "string",
        isStyle: true,
    },
    iconStyles: {
        type: "array",
        default: [
            {
                iconColor: "",
                iconBack: "",
                iconHoverColor: "",
                iconHoverBack: "",
            },
        ],
        isStyle: true,
    },
    urlCheck: {
        type: "boolean",
    },
    link: {
        type: "string",
    },
    target: {
        type: "boolean",
    },
    hideDesktop: {
        type: "boolean",
        default: "",
    },
    hideTablet: {
        type: "boolean",
        default: "",
    },
    hideMobile: {
        type: "boolean",
        default: "",
    },
    iconSize: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
            unit: "px",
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
            unit: "px",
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
            unit: "px",
        },
        isStyle: true,
    },
    wrapMargin: {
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
            unit: "px",
        },
        isStyle: true,
    },
    wrapPadding: {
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
            unit: "px",
        },
        isStyle: true,
    },
    iconBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "",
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
            },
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
            },
        },
        isStyle: true,
    },
    containerBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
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
            },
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
            },
        },
        isStyle: true,
    },
    containerBackground: {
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
                Desktop: "cover",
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
    containerShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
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
            Desktop: "150",
            Tablet: "",
            Mobile: "",
            unit: "px",
        },
        isStyle: true,
    },
    svgUrl: {
        type: "string",
        default: "",
    },
    classes: {
        type: "string",
        default: "",
    },
    iconTypeSelect: {
        type: "string",
        default: "icon",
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
            backgroundRepeat: "",
            backgroundSize: "",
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
            backgroundRepeat: "",
            backgroundSize: "",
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
    },
};

const deprecated_attributes = Object.assign(attributes, new_attributes);

const v12Attributes = {
    blockId: {
        type: "string",
    },
    classMigrate: {
        type: "boolean",
        default: false,
    },
    iconType: {
        type: "string",
        default: "dash",
    },
    iconTypeFile: {
        type: "string",
        default: "icon",
    },
    imageID: {
        type: "string",
    },
    imageURL: {
        type: "string",
    },
    alt: {
        type: "string",
        source: "attribute",
        selector: "img",
        attribute: "alt",
        default: "",
    },
    icons: {
        type: "array",
        default: [
            {
                size: "50",
                width: "2",
                title: "",
                style: "default",
            },
        ],
    },
    lottieURl: {
        type: "string",
    },
    loop: {
        type: "boolean",
        default: true,
    },
    imgTagHeight: {
        type: "number",
        default: 0,
    },
    imgTagWidth: {
        type: "number",
        default: 0,
    },
    reversedir: {
        type: "boolean",
        default: false,
    },
    selectedIcon: {
        type: "string",
        default: "dashicons admin-site",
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
    hoverEffect: {
        type: "string",
        default: "none",
        isStyle: true,
    },
    hoversEffect: {
        type: "string",
        isStyle: true,
    },
    iconStyles: {
        type: "array",
        default: [
            {
                iconColor: "",
                iconBack: "",
                iconHoverColor: "",
                iconHoverBack: "",
            },
        ],
        isStyle: true,
    },
    urlCheck: {
        type: "boolean",
    },
    link: {
        type: "string",
    },
    target: {
        type: "boolean",
    },
    hideDesktop: {
        type: "boolean",
        default: "",
    },
    hideTablet: {
        type: "boolean",
        default: "",
    },
    hideMobile: {
        type: "boolean",
        default: "",
    },
    iconSize: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
            unit: "px",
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
            unit: "px",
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
            unit: "px",
        },
        isStyle: true,
    },
    wrapMargin: {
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
            unit: "px",
        },
        isStyle: true,
    },
    wrapPadding: {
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
            unit: "px",
        },
        isStyle: true,
    },
    iconBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "",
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
            },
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
            },
        },
        isStyle: true,
    },
    containerBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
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
            },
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
            },
        },
        isStyle: true,
    },
    containerBackground: {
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
                Desktop: "cover",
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
    containerShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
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
            Desktop: "150",
            Tablet: "",
            Mobile: "",
            unit: "px",
        },
        isStyle: true,
    },
    svgUrl: {
        type: "string",
        default: "",
    },
    classes: {
        type: "string",
        default: "",
    },
    iconTypeSelect: {
        type: "string",
        default: "icon",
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
    },
};

const newAttributes_2_1_54 = {
    blockId: {
        type: "string",
    },
    classMigrate: {
        type: "boolean",
        default: false,
    },
    iconType: {
        type: "string",
        default: "dash",
    },
    iconTypeFile: {
        type: "string",
        default: "icon",
    },
    imageID: {
        type: "string",
    },
    imageURL: {
        type: "string",
    },
    alt: {
        type: "string",
        source: "attribute",
        selector: "img",
        attribute: "alt",
        default: "",
    },
    icons: {
        type: "array",
        default: [
            {
                size: "50",
                width: "2",
                title: "",
                style: "default",
            },
        ],
    },
    lottieURl: {
        type: "string",
    },
    loop: {
        type: "boolean",
        default: true,
    },
    imgTagHeight: {
        type: "number",
        default: 0,
    },
    imgTagWidth: {
        type: "number",
        default: 0,
    },
    reversedir: {
        type: "boolean",
        default: false,
    },
    selectedIcon: {
        type: "string",
        default: "dashicons star-empty",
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
    hoverEffect: {
        type: "string",
        default: "none",
        isStyle: true,
    },
    hoversEffect: {
        type: "string",
        isStyle: true,
    },
    iconStyles: {
        type: "array",
        default: [
            {
                iconColor: "",
                iconBack: "",
                iconHoverColor: "",
                iconHoverBack: "",
            },
        ],
        isStyle: true,
    },
    urlCheck: {
        type: "boolean",
    },
    link: {
        type: "string",
    },
    target: {
        type: "boolean",
    },
    iconSize: {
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
    wrapMargin: {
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
    wrapPadding: {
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
    iconBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "",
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
        },
        isStyle: true,
    },
    containerBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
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
        },
        isStyle: true,
    },
    containerBackground: {
        type: "object",
        default: {
            backgroundType: "",
            backgroundColor: "rgba(255,255,255,0)",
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
                Desktop: "cover",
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
    containerShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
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
            Desktop: "150",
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
    svgUrl: {
        type: "string",
        default: "",
    },
    classes: {
        type: "string",
        default: "",
    },
    iconTypeSelect: {
        type: "string",
        default: "icon",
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
        isStyle: true,
    },
    iconHoverBG: {
        type: "object",
        default: {
            backgroundType: "",
            backgroundColor: "rgba(255,255,255,0)",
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
    follow: {
        type: "boolean",
        default: false,
    },
};

const deprecatedAttributes_2_2_2 = {
    blockId: {
        type: "string",
    },
    classMigrate: {
        type: "boolean",
        default: false,
    },
    iconType: {
        type: "string",
        default: "dash",
    },
    iconTypeFile: {
        type: "string",
        default: "icon",
    },
    imageID: {
        type: "string",
    },
    imageURL: {
        type: "string",
    },
    alt: {
        type: "string",
        source: "attribute",
        selector: "img",
        attribute: "alt",
        default: "",
    },
    icons: {
        type: "array",
        default: [
            {
                size: "50",
                width: "2",
                title: "",
                style: "default",
            },
        ],
    },
    lottieURl: {
        type: "string",
    },
    loop: {
        type: "boolean",
        default: true,
    },
    imgTagHeight: {
        type: "number",
        default: 0,
    },
    imgTagWidth: {
        type: "number",
        default: 0,
    },
    reversedir: {
        type: "boolean",
        default: false,
    },
    selectedIcon: {
        type: "string",
        default: "dashicons star-empty",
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
    hoverEffect: {
        type: "string",
        default: "none",
        isStyle: true,
    },
    hoversEffect: {
        type: "string",
        isStyle: true,
    },
    iconStyles: {
        type: "array",
        default: [
            {
                iconColor: "",
                iconBack: "",
                iconHoverColor: "",
                iconHoverBack: "",
            },
        ],
        isStyle: true,
    },
    urlCheck: {
        type: "boolean",
    },
    link: {
        type: "string",
    },
    target: {
        type: "boolean",
    },
    iconSize: {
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
    wrapMargin: {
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
    wrapPadding: {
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
    iconBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "",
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
        },
        isStyle: true,
    },
    containerBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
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
        },
        isStyle: true,
    },
    containerBackground: {
        type: "object",
        default: {
            backgroundType: "",
            backgroundColor: "rgba(255,255,255,0)",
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
                Desktop: "cover",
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
    containerShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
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
            Desktop: "150",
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
    svgUrl: {
        type: "string",
        default: "",
    },
    classes: {
        type: "string",
        default: "",
    },
    iconTypeSelect: {
        type: "string",
        default: "icon",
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
        isStyle: true,
    },
    iconHoverBG: {
        type: "object",
        default: {
            backgroundType: "",
            backgroundColor: "rgba(255,255,255,0)",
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
    follow: {
        type: "boolean",
        default: false,
    },
};

const deprecatedContent = [
    {
        attributes: deprecatedAttributes_2_2_2,
        save: (props) => {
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
                                rel={`noopener noreferrer ${
                                    follow ? "nofollow" : ""
                                }`}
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
                                            srcSet={imageURL}
                                            sizes="(max-width: 480px) 150px"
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
                                    {lottieURl &&
                                        iconTypeSelect == "lottie" && (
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
                                        srcSet={imageURL}
                                        sizes="(max-width: 480px) 150px"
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
                imageURL,
                alt,
                hoversEffect,
                svgUrl,
                imgTagHeight,
                imgTagWidth,
                icons,
                classes,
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
                                rel="noopener noreferrer"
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
                                            srcSet={imageURL}
                                            sizes="(max-width: 480px) 150px"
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
                                    {lottieURl &&
                                        iconTypeSelect == "lottie" && (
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
                                        srcSet={imageURL}
                                        sizes="(max-width: 480px) 150px"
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
        },
    },
    {
        attributes: v12Attributes,
        isEligible: (attributes) => {
            const unitValues = [
                attributes?.iconSize?.unit,
                attributes?.iconMargin?.unit,
                attributes?.iconPadding?.unit,
                attributes?.wrapPadding?.unit,
                attributes?.wrapMargin?.unit,
                attributes?.imgWidth?.unit,
            ];

            return unitValues.some((unit) => unit && typeof unit !== "object");
        },
        migrate: (attributes) => {
            let newAttributes = {
                iconSize: {
                    Desktop: attributes?.iconSize?.Desktop,
                    Tablet: attributes?.iconSize?.Tablet,
                    Mobile: attributes?.iconSize?.Mobile,
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                iconMargin: {
                    Desktop: {
                        top: attributes?.iconMargin?.Desktop?.top,
                        right: attributes?.iconMargin?.Desktop?.right,
                        bottom: attributes?.iconMargin?.Desktop?.bottom,
                        left: attributes?.iconMargin?.Desktop?.left,
                    },
                    Tablet: {
                        top: attributes?.iconMargin?.Tablet?.top,
                        right: attributes?.iconMargin?.Tablet?.right,
                        bottom: attributes?.iconMargin?.Tablet?.bottom,
                        left: attributes?.iconMargin?.Tablet?.left,
                    },
                    Mobile: {
                        top: attributes?.iconMargin?.Mobile?.top,
                        right: attributes?.iconMargin?.Mobile?.right,
                        bottom: attributes?.iconMargin?.Mobile?.bottom,
                        left: attributes?.iconMargin?.Mobile?.left,
                    },
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                iconPadding: {
                    Desktop: {
                        top: attributes?.iconPadding?.Desktop?.top,
                        right: attributes?.iconPadding?.Desktop?.right,
                        bottom: attributes?.iconPadding?.Desktop?.bottom,
                        left: attributes?.iconPadding?.Desktop?.left,
                    },
                    Tablet: {
                        top: attributes?.iconPadding?.Tablet?.top,
                        right: attributes?.iconPadding?.Tablet?.right,
                        bottom: attributes?.iconPadding?.Tablet?.bottom,
                        left: attributes?.iconPadding?.Tablet?.left,
                    },
                    Mobile: {
                        top: attributes?.iconPadding?.Mobile?.top,
                        right: attributes?.iconPadding?.Mobile?.right,
                        bottom: attributes?.iconPadding?.Mobile?.bottom,
                        left: attributes?.iconPadding?.Mobile?.left,
                    },
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                wrapMargin: {
                    Desktop: {
                        top: attributes?.wrapMargin?.Desktop?.top,
                        right: attributes?.wrapMargin?.Desktop?.right,
                        bottom: attributes?.wrapMargin?.Desktop?.bottom,
                        left: attributes?.wrapMargin?.Desktop?.left,
                    },
                    Tablet: {
                        top: attributes?.wrapMargin?.Tablet?.top,
                        right: attributes?.wrapMargin?.Tablet?.right,
                        bottom: attributes?.wrapMargin?.Tablet?.bottom,
                        left: attributes?.wrapMargin?.Tablet?.left,
                    },
                    Mobile: {
                        top: attributes?.wrapMargin?.Mobile?.top,
                        right: attributes?.wrapMargin?.Mobile?.right,
                        bottom: attributes?.wrapMargin?.Mobile?.bottom,
                        left: attributes?.wrapMargin?.Mobile?.left,
                    },
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                wrapPadding: {
                    Desktop: {
                        top: attributes?.wrapPadding?.Desktop?.top,
                        right: attributes?.wrapPadding?.Desktop?.right,
                        bottom: attributes?.wrapPadding?.Desktop?.bottom,
                        left: attributes?.wrapPadding?.Desktop?.left,
                    },
                    Tablet: {
                        top: attributes?.wrapPadding?.Tablet?.top,
                        right: attributes?.wrapPadding?.Tablet?.right,
                        bottom: attributes?.wrapPadding?.Tablet?.bottom,
                        left: attributes?.wrapPadding?.Tablet?.left,
                    },
                    Mobile: {
                        top: attributes?.wrapPadding?.Mobile?.top,
                        right: attributes?.wrapPadding?.Mobile?.right,
                        bottom: attributes?.wrapPadding?.Mobile?.bottom,
                        left: attributes?.wrapPadding?.Mobile?.left,
                    },
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                imgWidth: {
                    Desktop: attributes?.imgWidth?.Desktop,
                    Tablet: attributes?.imgWidth?.Tablet,
                    Mobile: attributes?.imgWidth?.Mobile,
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
            };
            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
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
                hideDesktop,
                hideTablet,
                hideMobile,
                containerBorder,
                containerShadow,
                iconTypeSelect,
                imageURL,
                alt,
                hoversEffect,
                svgUrl,
                imgTagHeight,
                imgTagWidth,
                icons,
                classes,
            } = props.attributes;
            return (
                <div
                    {...useBlockProps.save({
                        className: clsx(
                            className,
                            `premium-icon ${blockId} premium-icon__container ${classes}`,
                            {
                                " premium-desktop-hidden": hideDesktop,
                                " premium-tablet-hidden": hideTablet,
                                " premium-mobile-hidden": hideMobile,
                            },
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
                                rel="noopener noreferrer"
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
                                    {lottieURl &&
                                        iconTypeSelect == "lottie" && (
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
        },
    },
    {
        attributes: Object.assign(attributes, v11Attributes),
        migrate: (attributes) => {
            let newAttributes = {
                iconTypeSelect: attributes.iconTypeFile
                    ? attributes.iconTypeFile
                    : "icon",
                iconColor: attributes.iconStyles[0].iconColor
                    ? attributes.iconStyles[0].iconColor
                    : "",
                iconBG: {
                    backgroundType: "solid",
                    backgroundColor: attributes.iconStyles[0].iconBack
                        ? attributes.iconStyles[0].iconBack
                        : "",
                    backgroundImageID: "",
                    backgroundImageURL: "",
                    backgroundPosition: {
                        Desktop: "",
                        Tablet: "",
                        Mobile: "",
                    },
                    backgroundRepeat: "",
                    backgroundSize: "",
                    fixed: false,
                    gradientLocationOne: "0",
                    gradientColorTwo: "",
                    gradientLocationTwo: "100",
                    gradientAngle: "180",
                    gradientPosition: "center center",
                    gradientType: "linear",
                },
                iconHoverColor: attributes.iconStyles[0].iconHoverColor
                    ? attributes.iconStyles[0].iconHoverColor
                    : "",
                iconHoverBG: {
                    backgroundType: "solid",
                    backgroundColor: attributes.iconStyles[0].iconHoverBack
                        ? attributes.iconStyles[0].iconHoverBack
                        : "",
                    backgroundImageID: "",
                    backgroundImageURL: "",
                    backgroundPosition: {
                        Desktop: "",
                        Tablet: "",
                        Mobile: "",
                    },
                    backgroundRepeat: "",
                    backgroundSize: "",
                    fixed: false,
                    gradientLocationOne: "0",
                    gradientColorTwo: "",
                    gradientLocationTwo: "100",
                    gradientAngle: "180",
                    gradientPosition: "center center",
                    gradientType: "linear",
                },
            };
            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
            const { attributes, className } = props;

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
                hideDesktop,
                hideTablet,
                hideMobile,
                containerBorder,
                containerShadow,
                iconTypeFile,
                imageURL,
                alt,
                hoversEffect,
                svgUrl,
                imgTagHeight,
                imgTagWidth,
                icons,
                classes,
            } = attributes;

            return (
                <div
                    {...useBlockProps.save({
                        className: clsx(
                            className,
                            `premium-icon ${blockId} premium-icon__container ${classes}`,
                            {
                                " premium-desktop-hidden": hideDesktop,
                                " premium-tablet-hidden": hideTablet,
                                " premium-mobile-hidden": hideMobile,
                            },
                        ),
                    })}
                    data-icontype={iconTypeFile}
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
                                rel="noopener noreferrer"
                                target={target ? "_blank" : "_self"}
                            >
                                <div
                                    className={`premium-icon-content premium-icon__${
                                        hoverEffect !== "none" || !hoversEffect
                                            ? hoverEffect
                                            : hoversEffect
                                    }`}
                                >
                                    {"icon" === iconTypeFile && (
                                        <GenIcon
                                            className={`premium-icon premium-icon-type ${selectedIcon}`}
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
                                            style={filterJsCss({
                                                cursor: urlCheck
                                                    ? "pointer"
                                                    : "default",
                                            })}
                                        />
                                    )}
                                    {imageURL && "img" === iconTypeFile && (
                                        <img
                                            src={imageURL}
                                            alt={alt}
                                            loading="lazy"
                                            width={imgTagWidth}
                                            height={imgTagHeight}
                                        />
                                    )}
                                    {"svg" === iconTypeFile && (
                                        <div
                                            id={`premium-icon-svg-${blockId}`}
                                            className="premium-icon-svg-class"
                                            data-src={svgUrl}
                                        ></div>
                                    )}
                                    {lottieURl && iconTypeFile == "lottie" && (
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
                                {"icon" === iconTypeFile && (
                                    <GenIcon
                                        className={`premium-icon premium-icon-type ${selectedIcon}`}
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
                                        style={filterJsCss({
                                            cursor: urlCheck
                                                ? "pointer"
                                                : "default",
                                        })}
                                    />
                                )}
                                {imageURL && "img" === iconTypeFile && (
                                    <img
                                        src={imageURL}
                                        alt={alt}
                                        width={imgTagWidth}
                                        height={imgTagHeight}
                                    />
                                )}
                                {"svg" === iconTypeFile && (
                                    <div
                                        id={`premium-icon-svg-${blockId}`}
                                        className="premium-icon-svg-class"
                                        data-src={svgUrl}
                                    ></div>
                                )}
                                {lottieURl && iconTypeFile == "lottie" && (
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
        },
    },
    {
        attributes: Object.assign(attributes, v10Attributes),
        migrate: (attributes) => {
            let newAttributes = {
                icons: [
                    {
                        iconn: attributes.selectedIcon
                            ? attributes.selectedIcon
                            : "dashicons admin-site",
                        link: "",
                        target: "_self",
                        size: attributes.iconSize["Desktop"]
                            ? attributes.iconSize["Desktop"]
                            : "",
                        width: "2",
                        title: "",
                        style: "default",
                    },
                ],
                selectedIcon: attributes.selectedIcon
                    ? attributes.selectedIcon
                    : "dashicons admin-site",
                iconSize: {
                    Desktop: attributes.iconSize["Desktop"]
                        ? attributes.iconSize["Desktop"]
                        : "",
                    Tablet: attributes.iconSize["Tablet"]
                        ? attributes.iconSize["Tablet"]
                        : "",
                    Mobile: attributes.iconSize["Mobile"]
                        ? attributes.iconSize["Mobile"]
                        : "",
                    unit: attributes.iconSize["unit"]
                        ? attributes.iconSize["unit"]
                        : "px",
                },
                imgWidth: {
                    Desktop: attributes.imgWidth["Desktop"]
                        ? attributes.imgWidth["Desktop"]
                        : "150",
                    Tablet: attributes.imgWidth["Tablet"]
                        ? attributes.imgWidth["Tablet"]
                        : "150",
                    Mobile: attributes.imgWidth["Mobile"]
                        ? attributes.imgWidth["Mobile"]
                        : "150",
                    unit: attributes.imgWidth["unit"]
                        ? attributes.imgWidth["unit"]
                        : "px",
                },
            };
            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
            const { attributes, className } = props;

            const {
                blockId,
                iconBorder,
                selectedIcon,
                hoverEffect,
                iconStyles,
                urlCheck,
                link,
                target,
                hideDesktop,
                hideTablet,
                hideMobile,
                containerBorder,
                containerBackground,
                containerShadow,
                iconShadow,
                borderHoverColor,
                iconTypeFile,
                imageURL,
                hoversEffect,
                svgUrl,
            } = attributes;

            const loadStyles = () => {
                const styles = {};
                styles[
                    ` .${blockId} .premium-icon-container .premium-icon-type:hover`
                ] = {
                    color: `${iconStyles[0].iconHoverColor} !important`,
                    fill: `${iconStyles[0].iconHoverColor} !important`,
                    "background-color": `${iconStyles[0].iconHoverBack} !important`,
                    "border-color": `${borderHoverColor}!important`,
                };
                styles[` .${blockId} .premium-icon-container img`] = {
                    "border-color": `${
                        iconBorder && iconBorder.borderColor
                    } !important`,
                    "border-style": `${
                        iconBorder && iconBorder.borderType
                    } !important`,
                };
                styles[` .${blockId} .premium-icon-container svg`] = {
                    fill: `${iconStyles[0].iconColor}`,
                    "background-color": `${iconStyles[0].iconBack}`,
                    "border-color": `${
                        iconBorder && iconBorder.borderColor
                    } !important`,
                    "border-style": `${
                        iconBorder && iconBorder.borderType
                    } !important`,
                };
                styles[` .${blockId} .premium-icon-container svg path`] = {
                    fill: `${iconStyles[0].iconColor}`,
                };
                styles[
                    ` .${blockId} .premium-icon-container .premium-icon-type:hover path`
                ] = {
                    fill: `${iconStyles[0].iconHoverColor} !important`,
                };
                return generateCss(styles);
            };

            return (
                <div
                    {...useBlockProps.save({
                        className: clsx(
                            className,
                            `premium-icon ${blockId} premium-icon__container`,
                            {
                                " premium-desktop-hidden": hideDesktop,
                                " premium-tablet-hidden": hideTablet,
                                " premium-mobile-hidden": hideMobile,
                            },
                        ),
                    })}
                    data-icontype={iconTypeFile}
                >
                    <style
                        dangerouslySetInnerHTML={{
                            __html: loadStyles(),
                        }}
                    />
                    <div
                        className={`premium-icon-container`}
                        style={filterJsCss({
                            ...gradientBackground(containerBackground),
                            borderStyle: containerBorder.borderType,
                            borderColor: containerBorder.borderColor,
                            boxShadow: `${containerShadow.horizontal}px ${containerShadow.vertical}px ${containerShadow.blur}px ${containerShadow.color} ${containerShadow.position}`,
                        })}
                    >
                        <a
                            className={`premium-icon__link`}
                            href={urlCheck && link}
                            rel="noopener noreferrer"
                            target={target ? "_blank" : "_self"}
                        >
                            <div
                                className={`premium-icon-content premium-icon__${
                                    hoverEffect !== "none" || !hoversEffect
                                        ? hoverEffect
                                        : hoversEffect
                                }`}
                            >
                                {"icon" === iconTypeFile && (
                                    <i
                                        className={`premium-icon premium-icon-type ${selectedIcon}`}
                                        style={filterJsCss({
                                            cursor: urlCheck
                                                ? "pointer"
                                                : "default",
                                            color: iconStyles[0].iconColor,
                                            backgroundColor:
                                                iconStyles[0].iconBack,
                                            borderStyle: iconBorder.borderType,
                                            borderColor: iconBorder.borderColor,
                                            textShadow: `${iconShadow.horizontal}px ${iconShadow.vertical}px ${iconShadow.blur}px ${iconShadow.color}`,
                                        })}
                                    />
                                )}
                                {imageURL && "img" === iconTypeFile && (
                                    <img src={imageURL} />
                                )}
                                {"svg" === iconTypeFile && (
                                    <div
                                        id="premium-icon-svg"
                                        data-src={svgUrl}
                                    ></div>
                                )}
                            </div>
                        </a>
                    </div>
                </div>
            );
        },
    },
    {
        attributes: Object.assign(attributes, v9Attributes),
        migrate: (attributes) => {
            let newAttributes = {
                svgUrl: "",
                iconSize: {
                    Desktop: attributes.iconSize["Desktop"]
                        ? attributes.iconSize["Desktop"]
                        : "",
                    Tablet: attributes.iconSize["Tablet"]
                        ? attributes.iconSize["Tablet"]
                        : "",
                    Mobile: attributes.iconSize["Mobile"]
                        ? attributes.iconSize["Mobile"]
                        : "",
                    unit: attributes.iconSize["unit"]
                        ? attributes.iconSize["unit"]
                        : "px",
                },
                hoversEffect: "",
            };
            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
            const { attributes, className } = props;

            const {
                blockId,
                iconBorder,
                selectedIcon,
                hoverEffect,
                iconStyles,
                urlCheck,
                link,
                target,
                hideDesktop,
                hideTablet,
                hideMobile,
                containerBorder,
                containerBackground,
                containerShadow,
                iconShadow,
                borderHoverColor,
                iconTypeFile,
                imageURL,
            } = attributes;

            const loadStyles = () => {
                const styles = {};
                styles[` .${blockId} .premium-icon-container i:hover`] = {
                    color: `${iconStyles[0].iconHoverColor} !important`,
                    "background-color": `${iconStyles[0].iconHoverBack} !important`,
                    "border-color": `${borderHoverColor}!important`,
                };
                styles[` .${blockId} .premium-icon-container img`] = {
                    "border-color": `${
                        iconBorder && iconBorder.borderColor
                    } !important`,
                    "border-style": `${
                        iconBorder && iconBorder.borderType
                    } !important`,
                };
                return generateCss(styles);
            };

            return (
                <div
                    {...useBlockProps.save({
                        className: clsx(
                            className,
                            `premium-icon ${blockId} premium-icon__container`,
                            {
                                " premium-desktop-hidden": hideDesktop,
                                " premium-tablet-hidden": hideTablet,
                                " premium-mobile-hidden": hideMobile,
                            },
                        ),
                    })}
                >
                    <style
                        dangerouslySetInnerHTML={{
                            __html: loadStyles(),
                        }}
                    />
                    <div
                        className={`premium-icon-container`}
                        style={filterJsCss({
                            ...gradientBackground(containerBackground),
                            borderStyle: containerBorder.borderType,
                            borderColor: containerBorder.borderColor,
                            boxShadow: `${containerShadow.horizontal}px ${containerShadow.vertical}px ${containerShadow.blur}px ${containerShadow.color} ${containerShadow.position}`,
                        })}
                    >
                        <a
                            className={`premium-icon__link`}
                            href={urlCheck && link}
                            rel="noopener noreferrer"
                            target={target ? "_blank" : "_self"}
                        >
                            <div
                                className={`premium-icon-hover premium-icon__${hoverEffect}`}
                            >
                                {"icon" === iconTypeFile && (
                                    <i
                                        className={`premium-icon ${selectedIcon}`}
                                        style={filterJsCss({
                                            cursor: urlCheck
                                                ? "pointer"
                                                : "default",
                                            color: iconStyles[0].iconColor,
                                            backgroundColor:
                                                iconStyles[0].iconBack,
                                            borderStyle: iconBorder.borderType,
                                            borderColor: iconBorder.borderColor,
                                            textShadow: `${iconShadow.horizontal}px ${iconShadow.vertical}px ${iconShadow.blur}px ${iconShadow.color}`,
                                        })}
                                    />
                                )}
                                {imageURL && "img" === iconTypeFile && (
                                    <img src={imageURL} />
                                )}
                            </div>
                        </a>
                    </div>
                </div>
            );
        },
    },
    {
        attributes: Object.assign(attributes, v8Attributes),
        migrate: (attributes) => {
            let newAttributes = {
                iconTypeFile: "icon",
                imageID: "",
                imageURL: "",
                imgWidth: "",
                iconBorder: {
                    borderColor: attributes.iconBorder.borderColor || "",
                    borderType: attributes.iconBorder.borderType || "",
                    borderRadius: {
                        Desktop: {
                            top:
                                attributes.iconBorder.borderRadius["Desktop"]
                                    .top || "",
                            right:
                                attributes.iconBorder.borderRadius["Desktop"]
                                    .right || "",
                            bottom:
                                attributes.iconBorder.borderRadius["Desktop"]
                                    .bottom || "",
                            left:
                                attributes.iconBorder.borderRadius["Desktop"]
                                    .left || "",
                        },
                        Tablet: {
                            top:
                                attributes.iconBorder.borderRadius["Tablet"]
                                    .top || "",
                            right:
                                attributes.iconBorder.borderRadius["Tablet"]
                                    .right || "",
                            bottom:
                                attributes.iconBorder.borderRadius["Tablet"]
                                    .bottom || "",
                            left:
                                attributes.iconBorder.borderRadius["Tablet"]
                                    .left || "",
                        },
                        Mobile: {
                            top:
                                attributes.iconBorder.borderRadius["Mobile"]
                                    .top || "",
                            right:
                                attributes.iconBorder.borderRadius["Mobile"]
                                    .right || "",
                            bottom:
                                attributes.iconBorder.borderRadius["Mobile"]
                                    .bottom || "",
                            left:
                                attributes.iconBorder.borderRadius["Mobile"]
                                    .left || "",
                        },
                    },
                    borderWidth: {
                        Desktop: {
                            top:
                                attributes.iconBorder.borderWidth["Desktop"]
                                    .top || "",
                            right:
                                attributes.iconBorder.borderWidth["Desktop"]
                                    .right || "",
                            bottom:
                                attributes.iconBorder.borderWidth["Desktop"]
                                    .bottom || "",
                            left:
                                attributes.iconBorder.borderWidth["Desktop"]
                                    .left || "",
                        },
                        Tablet: {
                            top:
                                attributes.iconBorder.borderWidth["Tablet"]
                                    .top || "",
                            right:
                                attributes.iconBorder.borderWidth["Tablet"]
                                    .right || "",
                            bottom:
                                attributes.iconBorder.borderWidth["Tablet"]
                                    .bottom || "",
                            left:
                                attributes.iconBorder.borderWidth["Tablet"]
                                    .left || "",
                        },
                        Mobile: {
                            top:
                                attributes.iconBorder.borderWidth["Mobile"]
                                    .top || "",
                            right:
                                attributes.iconBorder.borderWidth["Mobile"]
                                    .right || "",
                            bottom:
                                attributes.iconBorder.borderWidth["Mobile"]
                                    .bottom || "",
                            left:
                                attributes.iconBorder.borderWidth["Mobile"]
                                    .left || "",
                        },
                    },
                },
            };
            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
            const { attributes, className } = props;

            const {
                blockId,
                iconBorder,
                selectedIcon,
                hoverEffect,
                iconStyles,
                urlCheck,
                link,
                target,
                hideDesktop,
                hideTablet,
                hideMobile,
                containerBorder,
                containerBackground,
                containerShadow,
                iconShadow,
                borderHoverColor,
            } = attributes;

            const loadStyles = () => {
                const styles = {};
                styles[` .${blockId} .premium-icon-container i:hover`] = {
                    color: `${iconStyles[0].iconHoverColor} !important`,
                    "background-color": `${iconStyles[0].iconHoverBack} !important`,
                    "border-color": `${borderHoverColor}!important`,
                };
                return generateCss(styles);
            };

            return (
                <div
                    {...useBlockProps.save({
                        className: clsx(
                            className,
                            `premium-icon ${blockId} premium-icon__container`,
                            {
                                " premium-desktop-hidden": hideDesktop,
                                " premium-tablet-hidden": hideTablet,
                                " premium-mobile-hidden": hideMobile,
                            },
                        ),
                    })}
                >
                    <style
                        dangerouslySetInnerHTML={{
                            __html: loadStyles(),
                        }}
                    />
                    <div
                        className={`premium-icon-container`}
                        style={filterJsCss({
                            ...gradientBackground(containerBackground),
                            borderStyle: containerBorder.borderType,
                            borderColor: containerBorder.borderColor,
                            boxShadow: `${containerShadow.horizontal}px ${containerShadow.vertical}px ${containerShadow.blur}px ${containerShadow.color} ${containerShadow.position}`,
                        })}
                    >
                        <a
                            className={`premium-icon__link`}
                            href={urlCheck && link}
                            rel="noopener noreferrer"
                            target={target ? "_blank" : "_self"}
                        >
                            <div
                                className={`premium-icon-hover premium-icon__${hoverEffect}`}
                            >
                                <i
                                    className={`premium-icon ${selectedIcon}`}
                                    style={filterJsCss({
                                        color: iconStyles[0].iconColor,
                                        backgroundColor: iconStyles[0].iconBack,
                                        borderStyle: iconBorder.borderType,
                                        borderColor: iconBorder.borderColor,
                                        textShadow: `${iconShadow.horizontal}px ${iconShadow.vertical}px ${iconShadow.blur}px ${iconShadow.color}`,
                                    })}
                                />
                            </div>
                        </a>
                    </div>
                </div>
            );
        },
    },
    {
        attributes: Object.assign(attributes, v7Attributes),
        migrate: (attributes) => {
            let newAttributes = {
                borderHoverColor: "",
            };
            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
            const {
                blockId,
                iconBorder,
                selectedIcon,
                hoverEffect,
                iconStyles,
                urlCheck,
                link,
                target,
                hideDesktop,
                hideTablet,
                hideMobile,
                containerBorder,
                containerBackground,
                containerShadow,
                iconShadow,
            } = props.attributes;

            const loadStyles = () => {
                const styles = {};
                styles[` .${blockId} .premium-icon-container i:hover`] = {
                    color: `${iconStyles[0].iconHoverColor} !important`,
                    "background-color": `${iconStyles[0].iconHoverBack} !important`,
                };
                return generateCss(styles);
            };

            return (
                <div
                    {...useBlockProps.save({
                        className: clsx(
                            className,
                            `premium-icon ${blockId} premium-icon__container`,
                            {
                                " premium-desktop-hidden": hideDesktop,
                                " premium-tablet-hidden": hideTablet,
                                " premium-mobile-hidden": hideMobile,
                            },
                        ),
                    })}
                >
                    <style
                        dangerouslySetInnerHTML={{
                            __html: loadStyles(),
                        }}
                    />
                    <div
                        className={`premium-icon-container`}
                        style={filterJsCss({
                            ...gradientBackground(containerBackground),
                            borderStyle: containerBorder.borderType,
                            borderColor: containerBorder.borderColor,
                            boxShadow: `${containerShadow.horizontal}px ${containerShadow.vertical}px ${containerShadow.blur}px ${containerShadow.color} ${containerShadow.position}`,
                        })}
                    >
                        <a
                            className={`premium-icon__link`}
                            href={urlCheck && link}
                            rel="noopener noreferrer"
                            target={target ? "_blank" : "_self"}
                        >
                            <div
                                className={`premium-icon-hover premium-icon__${hoverEffect}`}
                            >
                                <i
                                    className={`premium-icon ${selectedIcon}`}
                                    style={filterJsCss({
                                        color: iconStyles[0].iconColor,
                                        backgroundColor: iconStyles[0].iconBack,
                                        borderStyle: iconBorder.borderType,
                                        borderColor: iconBorder.borderColor,
                                        textShadow: `${iconShadow.horizontal}px ${iconShadow.vertical}px ${iconShadow.blur}px ${iconShadow.color}`,
                                    })}
                                />
                            </div>
                        </a>
                    </div>
                </div>
            );
        },
    },
    {
        attributes: attributes,
        migrate: (attributes) => {
            let newAttributes = {
                blockId: "",
                classMigrate: "",
                iconAlign: {
                    Desktop: attributes.align,
                    Tablet: attributes.align,
                    Mobile: attributes.align,
                },
                iconSize: {
                    unit: attributes.iconStyles[0].iconSizeUnit,
                    Desktop: attributes.iconStyles[0].iconSize,
                },
                iconMargin: {
                    Desktop: {
                        top: attributes.marginT,
                        right: attributes.marginR,
                        bottom: attributes.marginB,
                        left: attributes.marginL,
                    },
                    Tablet: {
                        top: attributes.marginTTablet,
                        right: attributes.marginRTablet,
                        bottom: attributes.marginBTablet,
                        left: attributes.marginLTablet,
                    },
                    Mobile: {
                        top: attributes.marginTMobile,
                        right: attributes.marginRMobile,
                        bottom: attributes.marginBMobile,
                        left: attributes.marginLMobile,
                    },
                    unit: "px",
                },
                iconPadding: {
                    Desktop: {
                        top: attributes.paddingT,
                        right: attributes.paddingR,
                        bottom: attributes.paddingB,
                        left: attributes.paddingL,
                    },
                    Tablet: {
                        top: attributes.paddingTTablet,
                        right: attributes.paddingRTablet,
                        bottom: attributes.paddingBTablet,
                        left: attributes.paddingLTablet,
                    },
                    Mobile: {
                        top: attributes.paddingTMobile,
                        right: attributes.paddingRMobile,
                        bottom: attributes.paddingBMobile,
                        left: attributes.paddingLMobile,
                    },
                    unit: attributes.paddingU,
                },
                wrapMargin: {
                    Desktop: {
                        top: attributes.wrapMarginT,
                        right: attributes.wrapMarginR,
                        bottom: attributes.wrapMarginB,
                        left: attributes.wrapMarginL,
                    },
                    Tablet: {
                        top: attributes.wrapMarginTTablet,
                        right: attributes.wrapMarginRTablet,
                        bottom: attributes.wrapMarginBTablet,
                        left: attributes.wrapMarginLTablet,
                    },
                    Mobile: {
                        top: attributes.wrapMarginTMobile,
                        right: attributes.wrapMarginRMobile,
                        bottom: attributes.wrapMarginBMobile,
                        left: attributes.wrapMarginLMobile,
                    },
                    unit: "px",
                },
                wrapPadding: {
                    Desktop: {
                        top: attributes.wrapPaddingT,
                        right: attributes.wrapPaddingR,
                        bottom: attributes.wrapPaddingB,
                        left: attributes.wrapPaddingL,
                    },
                    Tablet: {
                        top: attributes.wrapPaddingTTablet,
                        right: attributes.wrapPaddingRTablet,
                        bottom: attributes.wrapPaddingBTablet,
                        left: attributes.wrapPaddingLTablet,
                    },
                    Mobile: {
                        top: attributes.wrapPaddingTMobile,
                        right: attributes.wrapPaddingRMobile,
                        bottom: attributes.wrapPaddingBMobile,
                        left: attributes.wrapPaddingLMobile,
                    },
                    unit: "px",
                },
                iconBorder: {
                    borderColor: attributes.iconStyles[0].borderColor,
                    borderType: attributes.iconStyles[0].borderType,
                    borderRadius: {
                        Desktop: {
                            top: attributes.iconStyles[0].borderRadius,
                            right: attributes.iconStyles[0].borderRadius,
                            bottom: attributes.iconStyles[0].borderRadius,
                            left: attributes.iconStyles[0].borderRadius,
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
                    },
                    borderWidth: {
                        Desktop: {
                            top: attributes.iconBorderTop,
                            right: attributes.iconBorderRight,
                            bottom: attributes.iconBorderBottom,
                            left: attributes.iconBorderLeft,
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
                    },
                },
                containerBorder: {
                    borderColor: attributes.containerStyles[0].wrapBorderColor,
                    borderType: attributes.containerStyles[0].wrapBorderType,
                    borderRadius: {
                        Desktop: {
                            top: attributes.containerStyles[0].wrapBorderRadius,
                            right: attributes.containerStyles[0]
                                .wrapBorderRadius,
                            bottom: attributes.containerStyles[0]
                                .wrapBorderRadius,
                            left: attributes.containerStyles[0]
                                .wrapBorderRadius,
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
                    },
                    borderWidth: {
                        Desktop: {
                            top: attributes.wrapBorderTop,
                            right: attributes.wrapBorderRight,
                            bottom: attributes.wrapBorderBottom,
                            left: attributes.wrapBorderLeft,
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
                    },
                },
                containerBackground: {
                    backgroundType: attributes.backgroundType,
                    backgroundColor:
                        attributes.containerStyles[0].containerBack,
                    backgroundImageID:
                        attributes.containerStyles[0].backgroundImageID,
                    backgroundImageURL:
                        attributes.containerStyles[0].backgroundImageURL,
                    backgroundPosition:
                        attributes.containerStyles[0].backgroundPosition,
                    backgroundRepeat:
                        attributes.containerStyles[0].backgroundRepeat,
                    backgroundSize:
                        attributes.containerStyles[0].backgroundSize,
                    fixed: attributes.containerStyles[0].fixed,
                    gradientLocationOne:
                        attributes.containerStyles[0].gradientLocationOne,
                    gradientColorTwo:
                        attributes.containerStyles[0].gradientColorTwo,
                    gradientLocationTwo:
                        attributes.containerStyles[0].gradientLocationTwo,
                    gradientAngle: attributes.containerStyles[0].gradientAngle,
                    gradientPosition:
                        attributes.containerStyles[0].gradientPosition,
                    gradientType: attributes.containerStyles[0].gradientType,
                },
                containerShadow: {
                    color: attributes.containerStyles[0].wrapShadowColor,
                    blur: attributes.containerStyles[0].wrapShadowBlur,
                    horizontal:
                        attributes.containerStyles[0].wrapShadowHorizontal,
                    vertical: attributes.containerStyles[0].wrapShadowVertical,
                    position: attributes.containerStyles[0].wrapShadowPosition,
                },
                iconShadow: {
                    color: attributes.iconStyles[0].shadowColor,
                    blur: attributes.iconStyles[0].shadowBlur,
                    horizontal: attributes.iconStyles[0].shadowHorizontal,
                    vertical: attributes.iconStyles[0].shadowVertical,
                },
            };
            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
            const {
                iconBorder,
                wrapBorder,
                selectedIcon,
                align,
                hoverEffect,
                iconStyles,
                containerStyles,
                borderWidth,
                iconBorderTop,
                iconBorderRight,
                iconBorderBottom,
                iconBorderLeft,
                wrapBorderWidth,
                wrapBorderTop,
                wrapBorderRight,
                wrapBorderBottom,
                wrapBorderLeft,
                urlCheck,
                link,
                target,
                hideDesktop,
                hideTablet,
                hideMobile,
                backgroundType,
            } = props.attributes;

            const mainClasses = clsx(className);

            let btnGrad, btnGrad2, btnbg;
            if ("gradient" === backgroundType) {
                btnGrad =
                    "transparent" === containerStyles[0].containerBack ||
                    undefined === containerStyles[0].containerBack
                        ? "rgba(255,255,255,0)"
                        : containerStyles[0].containerBack;
                btnGrad2 =
                    undefined !== containerStyles[0].gradientColorTwo &&
                    "" !== containerStyles[0].gradientColorTwo
                        ? containerStyles[0].gradientColorTwo
                        : "#777";
                if ("radial" === containerStyles[0].gradientType) {
                    btnbg = `radial-gradient(at ${containerStyles[0].gradientPosition}, ${btnGrad} ${containerStyles[0].gradientLocationOne}%, ${btnGrad2} ${containerStyles[0].gradientLocationTwo}%)`;
                } else if ("radial" !== containerStyles[0].gradientType) {
                    btnbg = `linear-gradient(${containerStyles[0].gradientAngle}deg, ${btnGrad} ${containerStyles[0].gradientLocationOne}%, ${btnGrad2} ${containerStyles[0].gradientLocationTwo}%)`;
                }
            } else {
                btnbg = containerStyles[0].backgroundImageURL
                    ? `url('${containerStyles[0].backgroundImageURL}')`
                    : "";
            }

            return (
                <div
                    className={`${mainClasses}__container ${hideDesktop} ${hideTablet} ${hideMobile}`}
                    style={{
                        textAlign: align,
                        backgroundColor:
                            backgroundType === "solid"
                                ? containerStyles[0].containerBack
                                : "transparent",
                        backgroundImage: btnbg,
                        backgroundRepeat: containerStyles[0].backgroundRepeat,
                        backgroundPosition:
                            containerStyles[0].backgroundPosition,
                        backgroundSize: containerStyles[0].backgroundSize,
                        backgroundAttachment: containerStyles[0].fixed
                            ? "fixed"
                            : "unset",
                        borderStyle: containerStyles[0].wrapBorderType,
                        borderWidth: wrapBorder
                            ? `${wrapBorderTop}px ${wrapBorderRight}px ${wrapBorderBottom}px ${wrapBorderLeft}px`
                            : wrapBorderWidth + "px",
                        borderRadius:
                            containerStyles[0].wrapBorderRadius + "px",
                        borderColor: containerStyles[0].wrapBorderColor,
                        boxShadow: `${
                            containerStyles[0].wrapShadowHorizontal || 0
                        }px ${containerStyles[0].wrapShadowVertical || 0}px ${
                            containerStyles[0].wrapShadowBlur || 0
                        }px ${containerStyles[0].wrapShadowColor} ${
                            containerStyles[0].wrapShadowPosition
                        }`,
                    }}
                >
                    <a
                        className={`premium-icon__link`}
                        href={urlCheck && link}
                        rel="noopener noreferrer"
                        target={target ? "_blank" : "_self"}
                    >
                        <i
                            className={`premium-icon ${selectedIcon} premium-icon__${hoverEffect}`}
                            style={{
                                color: iconStyles[0].iconColor || "#6ec1e4",
                                backgroundColor: iconStyles[0].iconBack,
                                fontSize:
                                    (iconStyles[0].iconSize || 50) +
                                    iconStyles[0].iconSizeUnit,
                                borderStyle: iconStyles[0].borderType,
                                borderWidth: iconBorder
                                    ? `${iconBorderTop}px ${iconBorderRight}px ${iconBorderBottom}px ${iconBorderLeft}px`
                                    : borderWidth + "px",
                                borderRadius:
                                    iconStyles[0].borderRadius || 100 + "px",
                                borderColor: iconStyles[0].borderColor,
                                textShadow: `${
                                    iconStyles[0].shadowHorizontal || 0
                                }px ${iconStyles[0].shadowVertical || 0}px ${
                                    iconStyles[0].shadowBlur || 0
                                }px ${iconStyles[0].shadowColor}`,
                            }}
                        />
                    </a>
                </div>
            );
        },
    },
    {
        attributes: deprecated_attributes,
        migrate: (attributes) => {
            let newAttributes = {
                iconStyles: [
                    {
                        iconSizeUnit: attributes.iconSizeUnit,
                        iconSize: attributes.iconSize,
                        iconColor: attributes.iconColor,
                        iconBack: attributes.iconBack,
                        iconOpacity: attributes.iconOpacity,
                        borderType: attributes.borderType,
                        borderWidth: attributes.borderWidth,
                        iconBorderTop: attributes.iconBorderTop,
                        iconBorderRight: attributes.iconBorderRight,
                        iconBorderBottom: attributes.iconBorderBottom,
                        iconBorderLeft: attributes.iconBorderLeft,
                        borderColor: attributes.borderColor,
                        borderRadius: attributes.borderRadius,
                        shadowColor: attributes.shadowColor,
                        shadowBlur: attributes.shadowBlur,
                        shadowHorizontal: attributes.shadowHorizontal,
                        shadowVertical: attributes.shadowVertical,
                    },
                ],
                containerStyles: [
                    {
                        containerBack: attributes.backgroundColor,
                        backgroundOpacity: attributes.backgroundOpacity,
                        backgroundImageID: attributes.imageID,
                        backgroundImageURL: attributes.imageURL,
                        backgroundRepeat: attributes.backgroundRepeat,
                        backgroundPosition: attributes.backgroundPosition,
                        backgroundSize: attributes.backgroundSize,
                        fixed: attributes.fixed,
                        wrapBorderType: attributes.wrapBorderType,
                        wrapBorderWidth: attributes.wrapBorderWidth,
                        wrapBorderTop: attributes.wrapBorderTop,
                        wrapBorderRight: attributes.wrapBorderRight,
                        wrapBorderBottom: attributes.wrapBorderBottom,
                        wrapBorderLeft: attributes.wrapBorderLeft,
                        wrapBorderColor: attributes.wrapBorderColor,
                        wrapBorderRadius: attributes.wrapBorderRadius,
                        wrapShadowColor: attributes.wrapShadowColor,
                        wrapShadowBlur: attributes.wrapShadowBlur,
                        wrapShadowHorizontal: attributes.wrapShadowHorizontal,
                        wrapShadowVertical: attributes.wrapShadowVertical,
                        wrapShadowPosition: attributes.wrapShadowPosition,
                        gradientLocationOne: "0",
                        gradientColorTwo: "",
                        gradientLocationTwo: "100",
                        gradientType: "linear",
                        gradientAngle: "180",
                        gradientPosition: "center center",
                    },
                ],
                backgroundType: "solid",
                paddingTTablet: "",
                paddingRTablet: "",
                paddingBTablet: "",
                paddingLTablet: "",
                paddingTMobile: "",
                paddingRMobile: "",
                paddingBMobile: "",
                paddingLMobile: "",
                wrapPaddingTTablet: "",
                wrapPaddingRTablet: "",
                wrapPaddingBTablet: "",
                wrapPaddingLTablet: "",
                wrapPaddingTMobile: "",
                wrapPaddingRMobile: "",
                wrapPaddingBMobile: "",
                wrapPaddingLMobile: "",
                marginTTablet: "",
                marginRTablet: "",
                marginBTablet: "",
                marginLTablet: "",
                marginTMobile: "",
                marginRMobile: "",
                marginBMobile: "",
                marginLMobile: "",
                wrapMarginTTablet: "",
                wrapMarginRTablet: "",
                wrapMarginBTablet: "",
                wrapMarginLTablet: "",
                wrapMarginTMobile: "",
                wrapMarginRMobile: "",
                wrapMarginBMobile: "",
                wrapMarginLMobile: "",
            };
            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
            const {
                wrapBorder,
                iconBorder,
                selectedIcon,
                align,
                hoverEffect,
                iconSize,
                iconSizeUnit,
                iconColor,
                iconBack,
                shadowBlur,
                shadowColor,
                shadowHorizontal,
                shadowVertical,
                paddingT,
                paddingR,
                paddingB,
                paddingL,
                paddingU,
                marginT,
                marginR,
                marginB,
                marginL,
                borderType,
                borderWidth,
                iconBorderTop,
                iconBorderRight,
                iconBorderBottom,
                iconBorderLeft,
                borderRadius,
                borderColor,
                backgroundColor,
                imageURL,
                fixed,
                backgroundRepeat,
                backgroundPosition,
                backgroundSize,
                wrapBorderType,
                wrapBorderWidth,
                wrapBorderTop,
                wrapBorderRight,
                wrapBorderBottom,
                wrapBorderLeft,
                wrapBorderRadius,
                wrapBorderColor,
                wrapShadowBlur,
                wrapShadowColor,
                wrapShadowHorizontal,
                wrapShadowVertical,
                wrapShadowPosition,
                wrapPaddingT,
                wrapPaddingR,
                wrapPaddingB,
                wrapPaddingL,
                wrapMarginT,
                wrapMarginR,
                wrapMarginB,
                wrapMarginL,
                urlCheck,
                link,
                target,
                iconOpacity,
                backgroundOpacity,
                hideDesktop,
                hideTablet,
                hideMobile,
            } = props.attributes;

            return (
                <div
                    className={`${className}__container ${hideDesktop} ${hideTablet} ${hideMobile}`}
                    style={{
                        textAlign: align,
                        backgroundColor: backgroundColor
                            ? hexToRgba(backgroundColor, backgroundOpacity)
                            : "transparent",
                        backgroundImage: `url('${imageURL}')`,
                        backgroundRepeat: backgroundRepeat,
                        backgroundPosition: backgroundPosition,
                        backgroundSize: backgroundSize,
                        backgroundAttachment: fixed ? "fixed" : "unset",
                        borderStyle: wrapBorderType,
                        borderWidth: wrapBorder
                            ? `${wrapBorderTop}px ${wrapBorderRight}px ${wrapBorderBottom}px ${wrapBorderLeft}px`
                            : wrapBorderWidth + "px",
                        borderRadius: wrapBorderRadius + "px",
                        borderColor: wrapBorderColor,
                        boxShadow: `${wrapShadowHorizontal || 0}px ${
                            wrapShadowVertical || 0
                        }px ${
                            wrapShadowBlur || 0
                        }px ${wrapShadowColor} ${wrapShadowPosition}`,
                        paddingTop: wrapPaddingT,
                        paddingRight: wrapPaddingR,
                        paddingBottom: wrapPaddingB,
                        paddingLeft: wrapPaddingL,
                        marginTop: wrapMarginT,
                        marginRight: wrapMarginR,
                        marginBottom: wrapMarginB,
                        marginLeft: wrapMarginL,
                    }}
                >
                    <a
                        className={`premium-icon__link`}
                        href={urlCheck && link}
                        rel="noopener noreferrer"
                        target={target ? "_blank" : "_self"}
                    >
                        <i
                            className={`premium-icon ${selectedIcon} premium-icon__${hoverEffect}`}
                            style={{
                                color: iconColor || "#6ec1e4",
                                backgroundColor: iconBack
                                    ? hexToRgba(iconBack, iconOpacity)
                                    : "transparent",
                                fontSize: (iconSize || 50) + iconSizeUnit,
                                paddingTop: paddingT + paddingU,
                                paddingRight: paddingR + paddingU,
                                paddingBottom: paddingB + paddingU,
                                paddingLeft: paddingL + paddingU,
                                marginTop: marginT,
                                marginRight: marginR,
                                marginBottom: marginB,
                                marginLeft: marginL,
                                borderStyle: borderType,
                                borderWidth: iconBorder
                                    ? `${iconBorderTop}px ${iconBorderRight}px ${iconBorderBottom}px ${iconBorderLeft}px`
                                    : borderWidth + "px",
                                borderRadius: borderRadius || 100 + "px",
                                borderColor: borderColor,
                                textShadow: `${shadowHorizontal || 0}px ${
                                    shadowVertical || 0
                                }px ${shadowBlur || 0}px ${shadowColor}`,
                            }}
                        />
                    </a>
                </div>
            );
        },
    },
    {
        attributes: attributes,
        save: (props) => {
            const {
                selectedIcon,
                align,
                hoverEffect,
                iconSize,
                iconSizeUnit,
                iconColor,
                iconBack,
                shadowBlur,
                shadowColor,
                shadowHorizontal,
                shadowVertical,
                paddingT,
                paddingR,
                paddingB,
                paddingL,
                marginT,
                marginR,
                marginB,
                marginL,
                borderType,
                borderWidth,
                borderRadius,
                borderColor,
                backgroundColor,
                imageURL,
                fixed,
                backgroundRepeat,
                backgroundPosition,
                backgroundSize,
                wrapBorderType,
                wrapBorderWidth,
                wrapBorderRadius,
                wrapBorderColor,
                wrapShadowBlur,
                wrapShadowColor,
                wrapShadowHorizontal,
                wrapShadowVertical,
                wrapShadowPosition,
                wrapPaddingT,
                wrapPaddingR,
                wrapPaddingB,
                wrapPaddingL,
                wrapMarginT,
                wrapMarginR,
                wrapMarginB,
                wrapMarginL,
                urlCheck,
                link,
                target,
            } = props.attributes;

            return (
                <div
                    className={`${className}__container`}
                    style={{
                        textAlign: align,
                        backgroundColor: backgroundColor,
                        backgroundImage: `url('${imageURL}')`,
                        backgroundRepeat: backgroundRepeat,
                        backgroundPosition: backgroundPosition,
                        backgroundSize: backgroundSize,
                        backgroundAttachment: fixed ? "fixed" : "unset",
                        border: wrapBorderType,
                        borderWidth: wrapBorderWidth + "px",
                        borderRadius: wrapBorderRadius + "px",
                        borderColor: wrapBorderColor,
                        boxShadow: `${wrapShadowHorizontal || 0}px ${
                            wrapShadowVertical || 0
                        }px ${
                            wrapShadowBlur || 0
                        }px ${wrapShadowColor} ${wrapShadowPosition}`,
                        paddingTop: wrapPaddingT,
                        paddingRight: wrapPaddingR,
                        paddingBottom: wrapPaddingB,
                        paddingLeft: wrapPaddingL,
                        marginTop: wrapMarginT,
                        marginRight: wrapMarginR,
                        marginBottom: wrapMarginB,
                        marginLeft: wrapMarginL,
                    }}
                >
                    <a
                        className={`${className}__link`}
                        href={urlCheck && link}
                        rel="noopener noreferrer"
                        target={target ? "_blank" : "_self"}
                    >
                        <i
                            className={`${className} ${selectedIcon} ${className}__${hoverEffect}`}
                            style={{
                                color: iconColor || "#6ec1e4",
                                backgroundColor: iconBack,
                                fontSize: (iconSize || 50) + iconSizeUnit,
                                paddingTop: paddingT,
                                paddingRight: paddingR,
                                paddingBottom: paddingB,
                                paddingLeft: paddingL,
                                marginTop: marginT,
                                marginRight: marginR,
                                marginBottom: marginB,
                                marginLeft: marginL,
                                border: borderType,
                                borderWidth: borderWidth + "px",
                                borderRadius: borderRadius || 100 + "px",
                                borderColor: borderColor,
                                textShadow: `${shadowHorizontal || 0}px ${
                                    shadowVertical || 0
                                }px ${shadowBlur || 0}px ${shadowColor}`,
                            }}
                        />
                    </a>
                </div>
            );
        },
    },
    {
        attributes: attributes,
        migrate: (attributes) => {
            let newAttributes = {
                iconSizeUnit: "px",
            };
            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
            const {
                selectedIcon,
                align,
                hoverEffect,
                iconSize,
                iconColor,
                iconBack,
                shadowBlur,
                shadowColor,
                shadowHorizontal,
                shadowVertical,
                paddingT,
                paddingR,
                paddingB,
                paddingL,
                marginT,
                marginR,
                marginB,
                marginL,
                borderType,
                borderWidth,
                borderRadius,
                borderColor,
                backgroundColor,
                imageURL,
                fixed,
                backgroundRepeat,
                backgroundPosition,
                backgroundSize,
                wrapBorderType,
                wrapBorderWidth,
                wrapBorderRadius,
                wrapBorderColor,
                wrapShadowBlur,
                wrapShadowColor,
                wrapShadowHorizontal,
                wrapShadowVertical,
                wrapShadowPosition,
                wrapPaddingT,
                wrapPaddingR,
                wrapPaddingB,
                wrapPaddingL,
                wrapMarginT,
                wrapMarginR,
                wrapMarginB,
                wrapMarginL,
                urlCheck,
                link,
                target,
            } = props.attributes;

            return (
                <div
                    className={`${className}__container`}
                    style={{
                        textAlign: align,
                        backgroundColor: backgroundColor,
                        backgroundImage: `url('${imageURL}')`,
                        backgroundRepeat: backgroundRepeat,
                        backgroundPosition: backgroundPosition,
                        backgroundSize: backgroundSize,
                        backgroundAttachment: fixed ? "fixed" : "unset",
                        border: wrapBorderType,
                        borderWidth: wrapBorderWidth + "px",
                        borderRadius: wrapBorderRadius + "px",
                        borderColor: wrapBorderColor,
                        boxShadow: `${wrapShadowHorizontal || 0}px ${
                            wrapShadowVertical || 0
                        }px ${
                            wrapShadowBlur || 0
                        }px ${wrapShadowColor} ${wrapShadowPosition}`,
                        paddingTop: wrapPaddingT,
                        paddingRight: wrapPaddingR,
                        paddingBottom: wrapPaddingB,
                        paddingLeft: wrapPaddingL,
                        marginTop: wrapMarginT,
                        marginRight: wrapMarginR,
                        marginBottom: wrapMarginB,
                        marginLeft: wrapMarginL,
                    }}
                >
                    <a
                        className={`${className}__link`}
                        href={urlCheck && link}
                        rel="noopener noreferrer"
                        target={target ? "_blank" : "_self"}
                    >
                        <i
                            className={`${className} ${selectedIcon} ${className}__${hoverEffect}`}
                            style={{
                                color: iconColor || "#6ec1e4",
                                backgroundColor: iconBack,
                                fontSize: iconSize || 50,
                                paddingTop: paddingT,
                                paddingRight: paddingR,
                                paddingBottom: paddingB,
                                paddingLeft: paddingL,
                                marginTop: marginT,
                                marginRight: marginR,
                                marginBottom: marginB,
                                marginLeft: marginL,
                                border: borderType,
                                borderWidth: borderWidth + "px",
                                borderRadius: borderRadius || 100 + "px",
                                borderColor: borderColor,
                                textShadow: `${shadowHorizontal || 0}px ${
                                    shadowVertical || 0
                                }px ${shadowBlur || 0}px ${shadowColor}`,
                            }}
                        />
                    </a>
                </div>
            );
        },
    },
    {
        attributes: attributes,
        migrate: (attributes) => {
            let newAttributes = {
                backgroundColor: attributes.background,
                imageID: "",
                imageURL: "",
                fixed: false,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "top center",
                backgroundSize: "auto",
            };
            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
            const {
                selectedIcon,
                align,
                hoverEffect,
                iconSize,
                iconColor,
                iconBack,
                shadowBlur,
                shadowColor,
                shadowHorizontal,
                shadowVertical,
                paddingT,
                paddingR,
                paddingB,
                paddingL,
                marginT,
                marginR,
                marginB,
                marginL,
                borderType,
                borderWidth,
                borderRadius,
                borderColor,
                background,
                wrapBorderType,
                wrapBorderWidth,
                wrapBorderRadius,
                wrapBorderColor,
                wrapShadowBlur,
                wrapShadowColor,
                wrapShadowHorizontal,
                wrapShadowVertical,
                wrapShadowPosition,
                wrapPaddingT,
                wrapPaddingR,
                wrapPaddingB,
                wrapPaddingL,
                wrapMarginT,
                wrapMarginR,
                wrapMarginB,
                wrapMarginL,
                urlCheck,
                link,
                target,
            } = props.attributes;

            return (
                <div
                    className={`${className}__container`}
                    style={{
                        textAlign: align,
                        backgroundColor: background,
                        border: wrapBorderType,
                        borderWidth: wrapBorderWidth + "px",
                        borderRadius: wrapBorderRadius + "px",
                        borderColor: wrapBorderColor,
                        boxShadow: `${wrapShadowHorizontal || 0}px ${
                            wrapShadowVertical || 0
                        }px ${
                            wrapShadowBlur || 0
                        }px ${wrapShadowColor} ${wrapShadowPosition}`,
                        paddingTop: wrapPaddingT,
                        paddingRight: wrapPaddingR,
                        paddingBottom: wrapPaddingB,
                        paddingLeft: wrapPaddingL,
                        marginTop: wrapMarginT,
                        marginRight: wrapMarginR,
                        marginBottom: wrapMarginB,
                        marginLeft: wrapMarginL,
                    }}
                >
                    <a
                        className={`${className}__link`}
                        href={urlCheck && link}
                        target={target ? "_blank" : "_self"}
                    >
                        <i
                            className={`${className} ${selectedIcon} ${className}__${hoverEffect}`}
                            style={{
                                color: iconColor || "#6ec1e4",
                                backgroundColor: iconBack,
                                fontSize: iconSize || 50,
                                paddingTop: paddingT,
                                paddingRight: paddingR,
                                paddingBottom: paddingB,
                                paddingLeft: paddingL,
                                marginTop: marginT,
                                marginRight: marginR,
                                marginBottom: marginB,
                                marginLeft: marginL,
                                border: borderType,
                                borderWidth: borderWidth + "px",
                                borderRadius: borderRadius || 100 + "px",
                                borderColor: borderColor,
                                textShadow: `${shadowHorizontal || 0}px ${
                                    shadowVertical || 0
                                }px ${shadowBlur || 0}px ${shadowColor}`,
                            }}
                        />
                    </a>
                </div>
            );
        },
    },
    {
        attributes: attributes,
        save: (props) => {
            const {
                selectedIcon,
                align,
                hoverEffect,
                iconSize,
                iconColor,
                iconBack,
                shadowBlur,
                shadowColor,
                shadowHorizontal,
                shadowVertical,
                paddingT,
                paddingR,
                paddingB,
                paddingL,
                marginT,
                marginR,
                marginB,
                marginL,
                borderType,
                borderWidth,
                borderRadius,
                borderColor,
                background,
                wrapBorderType,
                wrapBorderWidth,
                wrapBorderRadius,
                wrapBorderColor,
                wrapPaddingT,
                wrapPaddingR,
                wrapPaddingB,
                wrapPaddingL,
                wrapMarginT,
                wrapMarginR,
                wrapMarginB,
                wrapMarginL,
                urlCheck,
                link,
                target,
            } = props.attributes;

            return (
                <div
                    className={`${className}__container`}
                    style={{
                        textAlign: align,
                        backgroundColor: background,
                        border: wrapBorderType,
                        borderWidth: wrapBorderWidth + "px",
                        borderRadius: wrapBorderRadius + "px",
                        borderColor: wrapBorderColor,
                        paddingTop: wrapPaddingT,
                        paddingRight: wrapPaddingR,
                        paddingBottom: wrapPaddingB,
                        paddingLeft: wrapPaddingL,
                        marginTop: wrapMarginT,
                        marginRight: wrapMarginR,
                        marginBottom: wrapMarginB,
                        marginLeft: wrapMarginL,
                    }}
                >
                    <a
                        className={`${className}__link`}
                        href={urlCheck && link}
                        target={target ? "_blank" : "_self"}
                    >
                        <i
                            className={`${className} ${selectedIcon} ${className}__${hoverEffect}`}
                            style={{
                                color: iconColor,
                                backgroundColor: iconBack,
                                fontSize: iconSize,
                                paddingTop: paddingT,
                                paddingRight: paddingR,
                                paddingBottom: paddingB,
                                paddingLeft: paddingL,
                                marginTop: marginT,
                                marginRight: marginR,
                                marginBottom: marginB,
                                marginLeft: marginL,
                                border: borderType,
                                borderWidth: borderWidth + "px",
                                borderRadius: borderRadius + "px",
                                borderColor: borderColor,
                                textShadow: `${shadowHorizontal}px ${shadowVertical}px ${shadowBlur}px ${shadowColor}`,
                            }}
                        />
                    </a>
                </div>
            );
        },
    },
];

export default deprecatedContent;
