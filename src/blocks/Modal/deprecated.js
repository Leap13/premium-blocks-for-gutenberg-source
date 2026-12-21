/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";
import { Fragment } from "@wordpress/element";

/**
 * Internal dependencies
 */
import { filterJsCss } from "@pbg/helpers";
import { GenIcon, FaIco, Ico } from "@pbg/components";

const deprecatedAttributes_2_2_2 = {
    blockId: {
        type: "string",
    },
    cover: {
        type: "string",
        default: "",
    },
    contentStyles: {
        type: "array",
        default: [
            {
                titleText: "Modal Box Title",
                animationType: "fadeInDown",
                animationSpeed: "normal",
            },
        ],
    },
    triggerSettings: {
        type: "array",
        default: [
            {
                triggerType: "button",
                btnText: "Premium Blocks",
                showIcon: false,
                icon: "dashicons admin-site",
                iconType: "fe",
                iconPosition: "before",
                iconSpacing: "",
                btnSize: "md",
                triggerImgID: "",
                triggerImgURL: "",
                triggerImgAlt: "",
                triggerText: "Premium Blocks",
                lottieTriggerURL: "",
                triggerLoopLottie: true,
                triggerReverseLottie: false,
                triggerPlayLottie: false,
                delayTime: 1,
                imgTagHeight: "",
                imgTagWidth: "",
            },
        ],
    },
    icons: {
        type: "array",
        default: [
            {
                iconn: "dashicons admin-site",
                link: "",
                target: "_self",
                size: "25",
                width: "2",
                title: "",
                style: "default",
            },
        ],
    },
    triggerStyles: {
        type: "array",
        default: [
            {
                color: "",
                hoverColor: "",
                iconColor: "",
                iconHoverColor: "",
                triggerBack: "",
                triggerHoverBack: "",
            },
        ],
        isStyle: true,
    },
    upperStyles: {
        type: "array",
        default: [
            {
                color: "",
                backColor: "",
                hoverColor: "",
                hoverBackColor: "",
            },
        ],
        isStyle: true,
    },
    modalStyles: {
        type: "array",
        default: [
            {
                contentText: "Modal Box Content",
            },
        ],
        isStyle: true,
    },
    modalBackground: {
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
    modalShadow: {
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
    triggerShadow: {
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
    triggerTextShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
        },
        isStyle: true,
    },
    triggerPadding: {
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
    upperPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "0",
                right: "0",
                bottom: "0",
                left: "0",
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
    modalPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "40",
                right: "40",
                bottom: "40",
                left: "40",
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
    triggerBorder: {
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
    triggerBorderH: {
        type: "object",
        default: {
            borderType: "",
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
    upperBorder: {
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
    modalBorder: {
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
    triggerTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            textTransform: "",
            fontFamily: "Default",
            textDecoration: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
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
    imgWidth: {
        type: "object",
        default: {
            Desktop: "25",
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
    imageWidth: {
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
    modalWidth: {
        type: "object",
        default: {
            Desktop: "700",
            Tablet: "700",
            Mobile: "700",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    modalHeight: {
        type: "object",
        default: {
            Desktop: "50",
            Tablet: "50",
            Mobile: "50",
            unit: {
                Desktop: "vh",
                Tablet: "vh",
                Mobile: "vh",
            },
        },
        isStyle: true,
    },
    triggerFilter: {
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
    triggerHoverFilter: {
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
    align: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
        isStyle: true,
    },
    iconSize: {
        type: "object",
        default: {
            Desktop: "25",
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
    upperIconWidth: {
        type: "object",
        default: {
            Desktop: "30",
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
    imageID: {
        type: "string",
        isStyle: true,
    },
    imageURL: {
        type: "string",
        isStyle: true,
    },
    alt: {
        type: "string",
        default: "",
        isStyle: true,
    },
    lottieURl: {
        type: "string",
        isStyle: true,
    },
    loop: {
        type: "boolean",
        default: true,
        isStyle: true,
    },
    imgTagHeight: {
        type: "number",
        default: 0,
        isStyle: true,
    },
    imgTagWidth: {
        type: "number",
        default: 0,
        isStyle: true,
    },
    reversedir: {
        type: "boolean",
        default: false,
        isStyle: true,
    },
    svgUrl: {
        type: "string",
        default: "",
        isStyle: true,
    },
    borderHoverColor: {
        type: "string",
        default: "",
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
    selectedIcon: {
        type: "string",
        default: "dashicons admin-site",
    },
    iconTypeSelect: {
        type: "string",
        default: "icon",
    },
    iconColor: {
        type: "string",
        default: "",
    },
    iconHoverColor: {
        type: "string",
        default: "",
    },
    closePosition: {
        type: "string",
        default: "top-right",
    },
};

const deprecatedAttributes_2_2_22 = {
    blockId: {
        type: "string",
    },
    cover: {
        type: "string",
        default: "",
    },
    contentStyles: {
        type: "array",
        default: [
            {
                titleText: "Modal Box Title",
                animationType: {
                    label: "Fade In Down",
                    value: "pbg-fade-in-down",
                },
                animationSpeed: "normal",
            },
        ],
    },
    triggerSettings: {
        type: "array",
        default: [
            {
                triggerType: "button",
                btnText: "Premium Blocks",
                showIcon: false,
                icon: "dashicons admin-site",
                iconType: "fe",
                iconPosition: "before",
                iconSpacing: "",
                btnSize: "md",
                triggerImgID: "",
                triggerImgURL: "",
                triggerImgAlt: "",
                triggerText: "Premium Blocks",
                lottieTriggerURL: "",
                triggerLoopLottie: true,
                triggerReverseLottie: false,
                triggerPlayLottie: false,
                delayTime: 1,
                imgTagHeight: "",
                imgTagWidth: "",
            },
        ],
    },
    icons: {
        type: "array",
        default: [
            {
                iconn: "dashicons admin-site",
                link: "",
                target: "_self",
                size: "25",
                width: "2",
                title: "",
                style: "default",
            },
        ],
    },
    triggerStyles: {
        type: "array",
        default: [
            {
                color: "",
                hoverColor: "",
                iconColor: "",
                iconHoverColor: "",
                triggerBack: "",
                triggerHoverBack: "",
            },
        ],
        isStyle: true,
    },
    upperStyles: {
        type: "array",
        default: [
            {
                color: "",
                backColor: "",
                hoverColor: "",
                hoverBackColor: "",
            },
        ],
        isStyle: true,
    },
    modalStyles: {
        type: "array",
        default: [
            {
                contentText: "Modal Box Content",
            },
        ],
        isStyle: true,
    },
    modalBackground: {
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
    modalShadow: {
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
    triggerShadow: {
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
    triggerTextShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
        },
        isStyle: true,
    },
    triggerPadding: {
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
    upperPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "0",
                right: "0",
                bottom: "0",
                left: "0",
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
    modalPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "40",
                right: "40",
                bottom: "40",
                left: "40",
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
    triggerBorder: {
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
    triggerBorderH: {
        type: "object",
        default: {
            borderType: "",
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
    upperBorder: {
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
    modalBorder: {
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
    triggerTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            textTransform: "",
            fontFamily: "Default",
            textDecoration: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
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
    imgWidth: {
        type: "object",
        default: {
            Desktop: "25",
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
    imageWidth: {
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
    modalWidth: {
        type: "object",
        default: {
            Desktop: "700",
            Tablet: "700",
            Mobile: "700",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    modalHeight: {
        type: "object",
        default: {
            Desktop: "50",
            Tablet: "50",
            Mobile: "50",
            unit: {
                Desktop: "vh",
                Tablet: "vh",
                Mobile: "vh",
            },
        },
        isStyle: true,
    },
    triggerFilter: {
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
    triggerHoverFilter: {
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
    align: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    iconSize: {
        type: "object",
        default: {
            Desktop: "25",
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
    upperIconWidth: {
        type: "object",
        default: {
            Desktop: "30",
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
    imageID: {
        type: "number",
        isStyle: true,
    },
    imageURL: {
        type: "string",
        isStyle: true,
    },
    alt: {
        type: "string",
        default: "",
        isStyle: true,
    },
    lottieURl: {
        type: "string",
        isStyle: true,
    },
    loop: {
        type: "boolean",
        default: true,
        isStyle: true,
    },
    imgTagHeight: {
        type: "number",
        default: 0,
        isStyle: true,
    },
    imgTagWidth: {
        type: "number",
        default: 0,
        isStyle: true,
    },
    reversedir: {
        type: "boolean",
        default: false,
        isStyle: true,
    },
    svgUrl: {
        type: "string",
        default: "",
        isStyle: true,
    },
    borderHoverColor: {
        type: "string",
        default: "",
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
    selectedIcon: {
        type: "string",
        default: "dashicons admin-site",
    },
    iconTypeSelect: {
        type: "string",
        default: "icon",
    },
    iconColor: {
        type: "string",
        default: "",
    },
    iconHoverColor: {
        type: "string",
        default: "",
    },
    closePosition: {
        type: "string",
        default: "top-right",
    },
};

const deprecated = [
    {
        attributes: deprecatedAttributes_2_2_22,
        save: (props) => {
            const { className } = props;

            const {
                blockId,
                contentStyles,
                triggerSettings,
                triggerStyles,
                triggerBorder,
                upperStyles,
                upperBorder,
                modalBorder,
                triggerShadow,
                triggerTextShadow,
                modalShadow,

                icons,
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
                (typeof contentStyles[0].animationType === "object"
                    ? contentStyles[0].animationType?.value
                    : contentStyles[0].animationType) || "";

            return (
                <div
                    {...useBlockProps.save({
                        className: clsx(
                            className,
                            `premium-modal-box ${blockId}`,
                        ),
                    })}
                    data-trigger={triggerSettings[0].triggerType}
                >
                    <div className={`premium-modal-trigger-container`}>
                        {triggerSettings[0].triggerType === "button" && (
                            <button
                                className={`premium-modal-trigger-btn wp-block-button__link premium-button premium-button__${triggerSettings[0].btnSize} premium-button__${triggerSettings[0].iconPosition}`}
                                data-icontype={iconTypeSelect}
                                id={blockId}
                                style={filterJsCss({
                                    color: triggerStyles[0].color,
                                    backgroundColor:
                                        triggerStyles[0].triggerBack,
                                    borderStyle: triggerBorder.borderType,
                                    borderColor: triggerBorder.borderColor,
                                    boxShadow: `${triggerShadow.horizontal}px ${triggerShadow.vertical}px ${triggerShadow.blur}px ${triggerShadow.color} ${triggerShadow.position}`,
                                })}
                            >
                                {triggerSettings[0].showIcon && (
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
                                                strokeWidth={
                                                    "fe" ===
                                                    selectedIcon.substring(0, 2)
                                                        ? icons[0].width
                                                        : undefined
                                                }
                                            />
                                        )}
                                        {imageURL &&
                                            "img" === iconTypeSelect && (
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
                                                data-src={svgUrl}
                                            ></div>
                                        )}
                                        {lottieURl &&
                                            iconTypeSelect == "lottie" && (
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
                                <span
                                    style={filterJsCss({
                                        color: triggerStyles[0].color,
                                    })}
                                >
                                    {triggerSettings[0].btnText}
                                </span>
                            </button>
                        )}
                        {triggerSettings[0].triggerType === "image" && (
                            <img
                                alt={triggerSettings[0].triggerImgAlt}
                                src={triggerSettings[0].triggerImgURL}
                                width={triggerSettings[0].imgTagWidth}
                                height={triggerSettings[0].imgTagHeight}
                                loading="lazy"
                                className={`premium-modal-trigger-img wp-image-${triggerSettings[0].triggerImgID}`}
                                style={filterJsCss({
                                    borderStyle: triggerBorder.borderType,
                                    borderColor: triggerBorder.borderColor,
                                    boxShadow: `${triggerShadow.horizontal}px ${triggerShadow.vertical}px ${triggerShadow.blur}px ${triggerShadow.color} ${triggerShadow.position}`,
                                })}
                            />
                        )}
                        {triggerSettings[0].triggerType === "text" && (
                            <span
                                className={`premium-modal-trigger-text`}
                                style={filterJsCss({
                                    color: triggerStyles[0].color,
                                    borderStyle: triggerBorder.borderType,
                                    borderColor: triggerBorder.borderColor,
                                    textShadow: `${triggerTextShadow.horizontal}px ${triggerTextShadow.vertical}px ${triggerTextShadow.blur}px ${triggerTextShadow.color}`,
                                })}
                            >
                                {triggerSettings[0].triggerText}
                            </span>
                        )}
                        {triggerSettings[0].triggerType === "lottie" && (
                            <div
                                className={`premium-lottie-animation`}
                                data-lottieurl={
                                    triggerSettings[0].lottieTriggerURL
                                }
                                data-loop={triggerSettings[0].triggerLoopLottie}
                                data-reverse={
                                    triggerSettings[0].triggerReverseLottie
                                }
                                data-trigger={
                                    triggerSettings[0].triggerPlayLottie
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
                            className={`premium-popup__modal_content animated ${contentAnimation} animation-${contentStyles[0].animationSpeed}`}
                            data-delay={triggerSettings[0].delayTime}
                            data-animation={`${contentAnimation} ${contentStyles[0].animationSpeed}`}
                            style={filterJsCss({
                                borderStyle: `${modalBorder.borderType}`,
                                borderColor: `${modalBorder.borderColor}`,
                                boxShadow: `${modalShadow.horizontal}px ${modalShadow.vertical}px ${modalShadow.blur}px ${modalShadow.color} ${modalShadow.position}`,
                            })}
                        >
                            <div
                                className={`premium-modal-box-modal-body`}
                                style={filterJsCss({
                                    display: "block",
                                })}
                            >
                                <div className="premium-modal-box-modal-body-content">
                                    <InnerBlocks.Content />
                                </div>
                            </div>
                            <div
                                className="premium-modal-box-close-button-container"
                                style={filterJsCss({
                                    backgroundColor: `${upperStyles[0].backColor}`,
                                    borderStyle: `${upperBorder.borderType}`,
                                    borderColor: `${upperBorder.borderColor}`,
                                })}
                            >
                                <button
                                    type="button"
                                    className="premium-modal-box-modal-close close-button"
                                    data-dismiss="premium-modal"
                                >
                                    ×
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            );
        },
    },
    {
        attributes: deprecatedAttributes_2_2_2,
        migrate: (attributes) => {
            let newAttributes = {
                contentStyles: [
                    {
                        titleText: attributes.contentStyles[0]["titleText"]
                            ? attributes.contentStyles[0]["titleText"]
                            : "Modal Box Title",
                        animationSpeed: attributes.contentStyles[0][
                            "animationSpeed"
                        ]
                            ? attributes.contentStyles[0]["animationSpeed"]
                            : "normal",
                        animationType: {
                            label: "Fade In Down",
                            value: "pbg-fade-in-down",
                        },
                    },
                ],
            };

            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
            const { className } = props;

            const {
                blockId,
                contentStyles,
                triggerSettings,
                triggerStyles,
                triggerBorder,
                upperStyles,
                upperBorder,
                modalBorder,
                triggerShadow,
                triggerTextShadow,
                modalShadow,

                icons,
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

            return (
                <div
                    {...useBlockProps.save({
                        className: clsx(
                            className,
                            `premium-modal-box ${blockId}`,
                        ),
                    })}
                    data-trigger={triggerSettings[0].triggerType}
                >
                    <div className={`premium-modal-trigger-container`}>
                        {triggerSettings[0].triggerType === "button" && (
                            <button
                                className={`premium-modal-trigger-btn wp-block-button__link premium-button premium-button__${triggerSettings[0].btnSize} premium-button__${triggerSettings[0].iconPosition}`}
                                data-icontype={iconTypeSelect}
                                id={blockId}
                                style={filterJsCss({
                                    color: triggerStyles[0].color,
                                    backgroundColor:
                                        triggerStyles[0].triggerBack,
                                    borderStyle: triggerBorder.borderType,
                                    borderColor: triggerBorder.borderColor,
                                    boxShadow: `${triggerShadow.horizontal}px ${triggerShadow.vertical}px ${triggerShadow.blur}px ${triggerShadow.color} ${triggerShadow.position}`,
                                })}
                            >
                                {triggerSettings[0].showIcon && (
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
                                                strokeWidth={
                                                    "fe" ===
                                                    selectedIcon.substring(0, 2)
                                                        ? icons[0].width
                                                        : undefined
                                                }
                                            />
                                        )}
                                        {imageURL &&
                                            "img" === iconTypeSelect && (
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
                                                data-src={svgUrl}
                                            ></div>
                                        )}
                                        {lottieURl &&
                                            iconTypeSelect == "lottie" && (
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
                                <span
                                    style={filterJsCss({
                                        color: triggerStyles[0].color,
                                    })}
                                >
                                    {triggerSettings[0].btnText}
                                </span>
                            </button>
                        )}
                        {triggerSettings[0].triggerType === "image" && (
                            <img
                                alt={triggerSettings[0].triggerImgAlt}
                                src={triggerSettings[0].triggerImgURL}
                                width={triggerSettings[0].imgTagWidth}
                                height={triggerSettings[0].imgTagHeight}
                                loading="lazy"
                                className={`premium-modal-trigger-img wp-image-${triggerSettings[0].triggerImgID}`}
                                style={filterJsCss({
                                    borderStyle: triggerBorder.borderType,
                                    borderColor: triggerBorder.borderColor,
                                    boxShadow: `${triggerShadow.horizontal}px ${triggerShadow.vertical}px ${triggerShadow.blur}px ${triggerShadow.color} ${triggerShadow.position}`,
                                })}
                            />
                        )}
                        {triggerSettings[0].triggerType === "text" && (
                            <span
                                className={`premium-modal-trigger-text`}
                                style={filterJsCss({
                                    color: triggerStyles[0].color,
                                    borderStyle: triggerBorder.borderType,
                                    borderColor: triggerBorder.borderColor,
                                    textShadow: `${triggerTextShadow.horizontal}px ${triggerTextShadow.vertical}px ${triggerTextShadow.blur}px ${triggerTextShadow.color}`,
                                })}
                            >
                                {triggerSettings[0].triggerText}
                            </span>
                        )}
                        {triggerSettings[0].triggerType === "lottie" && (
                            <div
                                className={`premium-lottie-animation`}
                                data-lottieurl={
                                    triggerSettings[0].lottieTriggerURL
                                }
                                data-loop={triggerSettings[0].triggerLoopLottie}
                                data-reverse={
                                    triggerSettings[0].triggerReverseLottie
                                }
                                data-trigger={
                                    triggerSettings[0].triggerPlayLottie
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
                            className={`premium-popup__modal_content animated animation-${contentStyles[0].animationType} animation-${contentStyles[0].animationSpeed}`}
                            data-delay={triggerSettings[0].delayTime}
                            data-animation={`${contentStyles[0].animationType} ${contentStyles[0].animationSpeed}`}
                            style={filterJsCss({
                                borderStyle: `${modalBorder.borderType}`,
                                borderColor: `${modalBorder.borderColor}`,
                                boxShadow: `${modalShadow.horizontal}px ${modalShadow.vertical}px ${modalShadow.blur}px ${modalShadow.color} ${modalShadow.position}`,
                            })}
                        >
                            <div
                                className={`premium-modal-box-modal-body`}
                                style={filterJsCss({
                                    display: "block",
                                })}
                            >
                                <div className="premium-modal-box-modal-body-content">
                                    <InnerBlocks.Content />
                                </div>
                            </div>
                            <div
                                className="premium-modal-box-close-button-container"
                                style={filterJsCss({
                                    backgroundColor: `${upperStyles[0].backColor}`,
                                    borderStyle: `${upperBorder.borderType}`,
                                    borderColor: `${upperBorder.borderColor}`,
                                })}
                            >
                                <button
                                    type="button"
                                    className="premium-modal-box-modal-close close-button"
                                    data-dismiss="premium-modal"
                                >
                                    ×
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            );
        },
    },
    {
        attributes: deprecatedAttributes_2_2_2,
        migrate: (attributes) => {
            let newAttributes = {
                contentStyles: [
                    {
                        titleText: attributes.contentStyles[0]["titleText"]
                            ? attributes.contentStyles[0]["titleText"]
                            : "Modal Box Title",
                        animationSpeed: attributes.contentStyles[0][
                            "animationSpeed"
                        ]
                            ? attributes.contentStyles[0]["animationSpeed"]
                            : "normal",
                        animationType: {
                            label: "Fade In Down",
                            value: "pbg-fade-in-down",
                        },
                    },
                ],
            };

            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
            const { className } = props;

            const {
                blockId,
                contentStyles,
                triggerSettings,
                triggerStyles,
                triggerBorder,
                upperStyles,
                upperBorder,
                modalBorder,
                triggerShadow,
                triggerTextShadow,
                modalShadow,

                icons,
                iconTypeSelect,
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

            return (
                <div
                    {...useBlockProps.save({
                        className: clsx(
                            className,
                            `premium-modal-box ${blockId}`,
                        ),
                    })}
                    data-trigger={triggerSettings[0].triggerType}
                >
                    <div className={`premium-modal-trigger-container`}>
                        {triggerSettings[0].triggerType === "button" && (
                            <button
                                className={`premium-modal-trigger-btn wp-block-button__link premium-button premium-button__${triggerSettings[0].btnSize} premium-button__${triggerSettings[0].iconPosition}`}
                                data-icontype={iconTypeSelect}
                                id={blockId}
                                style={filterJsCss({
                                    color: triggerStyles[0].color,
                                    backgroundColor:
                                        triggerStyles[0].triggerBack,
                                    borderStyle: triggerBorder.borderType,
                                    borderColor: triggerBorder.borderColor,
                                    boxShadow: `${triggerShadow.horizontal}px ${triggerShadow.vertical}px ${triggerShadow.blur}px ${triggerShadow.color} ${triggerShadow.position}`,
                                })}
                            >
                                {triggerSettings[0].showIcon && (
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
                                                strokeWidth={
                                                    "fe" ===
                                                    selectedIcon.substring(0, 2)
                                                        ? icons[0].width
                                                        : undefined
                                                }
                                            />
                                        )}
                                        {imageURL &&
                                            "img" === iconTypeSelect && (
                                                <img
                                                    src={imageURL}
                                                    alt={alt}
                                                    srcSet={imageURL}
                                                    sizes="(max-width: 480px) 150px"
                                                    width={imgTagWidth}
                                                    height={imgTagHeight}
                                                />
                                            )}
                                        {"svg" === iconTypeSelect && (
                                            <div
                                                id={`premium-modal-svg-${blockId}`}
                                                className="premium-modal-svg-class"
                                                data-src={svgUrl}
                                            ></div>
                                        )}
                                        {lottieURl &&
                                            iconTypeSelect == "lottie" && (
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
                                <span
                                    style={filterJsCss({
                                        color: triggerStyles[0].color,
                                    })}
                                >
                                    {triggerSettings[0].btnText}
                                </span>
                            </button>
                        )}
                        {triggerSettings[0].triggerType === "image" && (
                            <img
                                alt={triggerSettings[0].triggerImgAlt}
                                src={triggerSettings[0].triggerImgURL}
                                width={triggerSettings[0].imgTagWidth}
                                height={triggerSettings[0].imgTagHeight}
                                loading="lazy"
                                srcSet={triggerSettings[0].triggerImgURL}
                                sizes="(max-width: 480px) 150px"
                                className={`premium-modal-trigger-img`}
                                style={filterJsCss({
                                    borderStyle: triggerBorder.borderType,
                                    borderColor: triggerBorder.borderColor,
                                    boxShadow: `${triggerShadow.horizontal}px ${triggerShadow.vertical}px ${triggerShadow.blur}px ${triggerShadow.color} ${triggerShadow.position}`,
                                })}
                            />
                        )}
                        {triggerSettings[0].triggerType === "text" && (
                            <span
                                className={`premium-modal-trigger-text`}
                                style={filterJsCss({
                                    color: triggerStyles[0].color,
                                    borderStyle: triggerBorder.borderType,
                                    borderColor: triggerBorder.borderColor,
                                    textShadow: `${triggerTextShadow.horizontal}px ${triggerTextShadow.vertical}px ${triggerTextShadow.blur}px ${triggerTextShadow.color}`,
                                })}
                            >
                                {triggerSettings[0].triggerText}
                            </span>
                        )}
                        {triggerSettings[0].triggerType === "lottie" && (
                            <div
                                className={`premium-lottie-animation`}
                                data-lottieurl={
                                    triggerSettings[0].lottieTriggerURL
                                }
                                data-loop={triggerSettings[0].triggerLoopLottie}
                                data-reverse={
                                    triggerSettings[0].triggerReverseLottie
                                }
                                data-trigger={
                                    triggerSettings[0].triggerPlayLottie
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
                            className={`premium-popup__modal_content animated animation-${contentStyles[0].animationType} animation-${contentStyles[0].animationSpeed}`}
                            data-delay={triggerSettings[0].delayTime}
                            data-animation={`${contentStyles[0].animationType} ${contentStyles[0].animationSpeed}`}
                            style={filterJsCss({
                                borderStyle: `${modalBorder.borderType}`,
                                borderColor: `${modalBorder.borderColor}`,
                                boxShadow: `${modalShadow.horizontal}px ${modalShadow.vertical}px ${modalShadow.blur}px ${modalShadow.color} ${modalShadow.position}`,
                            })}
                        >
                            <div
                                className={`premium-modal-box-modal-body`}
                                style={filterJsCss({
                                    display: "block",
                                })}
                            >
                                <div className="premium-modal-box-modal-body-content">
                                    <InnerBlocks.Content />
                                </div>
                            </div>
                            <div
                                className="premium-modal-box-close-button-container"
                                style={filterJsCss({
                                    backgroundColor: `${upperStyles[0].backColor}`,
                                    borderStyle: `${upperBorder.borderType}`,
                                    borderColor: `${upperBorder.borderColor}`,
                                })}
                            >
                                <button
                                    type="button"
                                    className="premium-modal-box-modal-close close-button"
                                    data-dismiss="premium-modal"
                                >
                                    ×
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            );
        },
    },
];
export default deprecated;
