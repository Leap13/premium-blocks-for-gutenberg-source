/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import {
    RichText,
    useBlockProps,
    useInnerBlocksProps,
} from "@wordpress/block-editor";
import { Fragment } from "@wordpress/element";
/**
 * Internal dependencies
 */
import { renderSVGIcon } from "@pbg/helpers";
import { GenIcon, FaIco, Ico } from "@pbg/components";

const deprecatedAttributes_2_2_2 = {
    blockId: {
        type: "string",
    },
    tabActive: {
        type: "number",
        default: 0,
    },

    tabGap: {
        type: "object",
        default: {
            Desktop: 15,
            Tablet: 15,
            Mobile: 15,
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },

    tabActiveFront: {
        type: "number",
        default: 0,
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

    showIcon: {
        type: "boolean",
        default: false,
    },
    showSubtitle: {
        type: "boolean",
        default: false,
    },
    showTitle: {
        type: "boolean",
        default: true,
    },
    tabCount: {
        type: "number",
        default: 3,
    },

    titleTabs: {
        type: "array",
        default: [
            {
                text: "Tab 1",
                desc: " Tab 1 Description",
                icon: {
                    iconTypeSelect: "icon",
                    selectedIcon: "dashicons admin-site",
                    imageID: "",
                    imageURL: "",
                    lottieURl: "",
                    loop: "",
                    svgUrl: "",
                    reversedir: false,
                },
                iconSize: {
                    Desktop: "22",
                    Tablet: "22",
                    Mobile: "22",
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
            },
            {
                text: "Tab 2",
                desc: " Tab 2 Description",
                icon: {
                    iconTypeSelect: "icon",
                    selectedIcon: "dashicons admin-site",
                    imageID: "",
                    imageURL: "",
                    lottieURl: "",
                    loop: "",
                    svgUrl: "",
                    reversedir: false,
                },
                iconSize: {
                    Desktop: "22",
                    Tablet: "22",
                    Mobile: "22",
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
            },
            {
                text: "Tab 3",
                desc: " Tab 3 Description",
                icon: {
                    iconTypeSelect: "icon",
                    selectedIcon: "dashicons admin-site",
                    imageID: "",
                    imageURL: "",
                    lottieURl: "",
                    loop: "",
                    svgUrl: "",
                    reversedir: false,
                },
                iconSize: {
                    Desktop: "22",
                    Tablet: "22",
                    Mobile: "22",
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
            },
        ],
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

    iconPosition: {
        type: "string",
        default: "row",
        isStyle: true,
    },

    tabsTypes: {
        type: "string",
        default: "horizontal",
    },
    tabsLayout: {
        type: "string",
        default: "wrap",
    },
    stretchTabs: {
        type: "boolean",
        default: false,
    },
    tabStyle: {
        type: "string",
        default: "style2",
    },
    tabsAlign: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
    },
    tabVerticalAlign: {
        type: "string",
        default: {
            Desktop: "flex-start",
            Tablet: "flex-start",
            Mobile: "flex-start",
        },
    },
    carouselTabs: {
        type: "boolean",
        default: false,
    },
    tabsDevices: {
        type: "array",
        default: [],
    },
    tabsToShow: {
        type: "object",
        default: {
            Desktop: 5,
            Tablet: 3,
            Mobile: 1,
        },
    },
    tabsWidth: {
        type: "object",
        default: {
            Desktop: 22,
            Tablet: 22,
            Mobile: 22,
            unit: {
                Desktop: "%",
                Tablet: "%",
                Mobile: "%",
            },
        },
    },
    enableCarouselArrow: {
        type: "boolean",
        default: false,
    },
    arrowPosition: {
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
    },
    accordionTabs: {
        type: "boolean",
        default: false,
    },
    accordionTabsDevices: {
        type: "array",
        default: [],
    },
    animationTime: {
        type: "string",
        default: "fast",
    },
    bottomColor: {
        type: "string",
        default: "var(--pbg-global-color1,#0085BA)",
    },
    circleSize: {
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
    },
    sepColor: {
        type: "string",
        default: "#c5c5c5",
    },
    backColor: {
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
    backHover: {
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
    tabBorder: {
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
    tabShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    tabMargin: {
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
        },
    },
    tabPadding: {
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
        },
    },
    tabHoverShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    tabBorderHover: {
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
    tabHoverMargin: {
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
        },
    },
    tabHoverPadding: {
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
        },
    },
    BackActiveColor: {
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
    tabActiveBorder: {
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
    tabActiveShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    tabActiveMargin: {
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
        },
    },
    tabActivePadding: {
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
        },
    },
    iconColor: {
        type: "string",
        default: "",
    },
    iconHoverColor: {
        type: "string",
        default: "",
    },
    iconActiveColor: {
        type: "string",
        default: "var(--pbg-global-color1,#0085BA)",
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
    iconShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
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
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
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
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },
    titleColor: {
        type: "string",
        default: "#000",
    },
    titleHoverColor: {
        type: "string",
        default: "",
    },
    titleActiveColor: {
        type: "string",
        default: "var(--pbg-global-color1,#0085BA)",
    },
    titleTypography: {
        type: "object",
        default: {
            fontWeight: "400",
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
    },
    titleBorder: {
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
                    top: "1",
                    right: "1",
                    bottom: "1",
                    left: "1",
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
    titleShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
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
        },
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
        },
    },

    subColor: {
        type: "string",
        default: "",
    },
    subHoverColor: {
        type: "string",
        default: "",
    },
    subActiveColor: {
        type: "string",
        default: "",
    },
    subTypography: {
        type: "object",
        default: {
            fontWeight: "400",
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
    },
    subBorder: {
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
                    top: "1",
                    right: "1",
                    bottom: "1",
                    left: "1",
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
    subShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    subMargin: {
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
        },
    },
    subPadding: {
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
        },
    },

    descBackColor: {
        type: "string",
        default: "",
    },
    descBorder: {
        type: "object",
        default: {
            borderColor: "#D3D3D3",
            borderType: "solid",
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
                    top: "1",
                    right: "1",
                    bottom: "1",
                    left: "1",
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

    descBoxShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    descMargin: {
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
        },
    },
    descPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "10",
                right: "10",
                bottom: "10",
                left: "10",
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
        },
    },
    containerBackColor: {
        type: "string",
        default: "",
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
    containerBoxShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    containerMargin: {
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
        },
    },
    containerPadding: {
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
        },
    },
    wrapBackColor: {
        type: "string",
        default: "#F7F7F7",
    },
    wrapBorder: {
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
    wrapBoxShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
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
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },
    wrapPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "10",
                right: "10",
                bottom: "10",
                left: "10",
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
        },
    },
    autoChange: {
        type: "boolean",
        default: false,
    },
    delayTime: {
        type: "number",
        default: 2,
    },
};
const v10Attributes = {
    blockId: {
        type: "string",
    },
    tabActive: {
        type: "number",
        default: 0,
    },

    tabGap: {
        type: "object",
        default: {
            Desktop: 15,
            Tablet: 15,
            Mobile: 15,
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },

    tabActiveFront: {
        type: "number",
        default: 0,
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

    showIcon: {
        type: "boolean",
        default: false,
    },
    showSubtitle: {
        type: "boolean",
        default: false,
    },
    showTitle: {
        type: "boolean",
        default: true,
    },
    tabCount: {
        type: "number",
        default: 3,
    },

    titleTabs: {
        type: "array",
        default: [
            {
                text: "Tab 1",
                desc: " Tab 1 Description",
                icon: {
                    iconTypeSelect: "icon",
                    selectedIcon: "dashicons admin-site",
                    imageID: "",
                    imageURL: "",
                    lottieURl: "",
                    loop: "",
                    svgUrl: "",
                    reversedir: false,
                },
                iconSize: {
                    Desktop: "22",
                    Tablet: "22",
                    Mobile: "22",
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
            },
            {
                text: "Tab 2",
                desc: " Tab 2 Description",
                icon: {
                    iconTypeSelect: "icon",
                    selectedIcon: "dashicons admin-site",
                    imageID: "",
                    imageURL: "",
                    lottieURl: "",
                    loop: "",
                    svgUrl: "",
                    reversedir: false,
                },
                iconSize: {
                    Desktop: "22",
                    Tablet: "22",
                    Mobile: "22",
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
            },
            {
                text: "Tab 3",
                desc: " Tab 3 Description",
                icon: {
                    iconTypeSelect: "icon",
                    selectedIcon: "dashicons admin-site",
                    imageID: "",
                    imageURL: "",
                    lottieURl: "",
                    loop: "",
                    svgUrl: "",
                    reversedir: false,
                },
                iconSize: {
                    Desktop: "22",
                    Tablet: "22",
                    Mobile: "22",
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
            },
        ],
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

    iconPosition: {
        type: "string",
        default: "row",
        isStyle: true,
    },

    tabsTypes: {
        type: "string",
        default: "horizontal",
    },
    tabsLayout: {
        type: "string",
        default: "wrap",
    },
    stretchTabs: {
        type: "boolean",
        default: false,
    },
    tabStyle: {
        type: "string",
        default: "style2",
    },
    tabsAlign: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
    },
    tabVerticalAlign: {
        type: "string",
        default: {
            Desktop: "flex-start",
            Tablet: "flex-start",
            Mobile: "flex-start",
        },
    },
    carouselTabs: {
        type: "boolean",
        default: false,
    },
    tabsDevices: {
        type: "array",
        default: [],
    },
    tabsToShow: {
        type: "object",
        default: {
            Desktop: 5,
            Tablet: 3,
            Mobile: 1,
        },
    },
    tabsWidth: {
        type: "object",
        default: {
            Desktop: 22,
            Tablet: 22,
            Mobile: 22,
            unit: {
                Desktop: "%",
                Tablet: "%",
                Mobile: "%",
            },
        },
    },
    enableCarouselArrow: {
        type: "boolean",
        default: false,
    },
    arrowPosition: {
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
    },
    accordionTabs: {
        type: "boolean",
        default: false,
    },
    accordionTabsDevices: {
        type: "array",
        default: [],
    },
    animationTime: {
        type: "string",
        default: "fast",
    },
    bottomColor: {
        type: "string",
        default: "var(--pbg-global-color1,#0085BA)",
    },
    circleSize: {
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
    },
    sepColor: {
        type: "string",
        default: "#c5c5c5",
    },
    backColor: {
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
    backHover: {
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
    tabBorder: {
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
    tabShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    tabMargin: {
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
        },
    },
    tabPadding: {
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
        },
    },
    tabHoverShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    tabBorderHover: {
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
    tabHoverMargin: {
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
        },
    },
    tabHoverPadding: {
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
        },
    },
    BackActiveColor: {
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
    tabActiveBorder: {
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
    tabActiveShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    tabActiveMargin: {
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
        },
    },
    tabActivePadding: {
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
        },
    },
    iconColor: {
        type: "string",
        default: "",
    },
    iconBackground: {
        type: "string",
        default: "",
    },
    iconHoverColor: {
        type: "string",
        default: "",
    },
    iconHoverBackground: {
        type: "string",
        default: "",
    },
    iconActiveColor: {
        type: "string",
        default: "var(--pbg-global-color1,#0085BA)",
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
    iconHoverBorder: {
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
    iconShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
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
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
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
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },
    titleColor: {
        type: "string",
        default: "#000",
    },
    titleHoverColor: {
        type: "string",
        default: "",
    },
    titleActiveColor: {
        type: "string",
        default: "var(--pbg-global-color1,#0085BA)",
    },
    titleTypography: {
        type: "object",
        default: {
            fontWeight: "400",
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
    },
    titleBorder: {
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
                    top: "1",
                    right: "1",
                    bottom: "1",
                    left: "1",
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
    titleShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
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
        },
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
        },
    },

    subColor: {
        type: "string",
        default: "",
    },
    subHoverColor: {
        type: "string",
        default: "",
    },
    subActiveColor: {
        type: "string",
        default: "",
    },
    subTypography: {
        type: "object",
        default: {
            fontWeight: "400",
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
    },
    subBorder: {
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
                    top: "1",
                    right: "1",
                    bottom: "1",
                    left: "1",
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
    subShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    subMargin: {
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
        },
    },
    subPadding: {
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
        },
    },

    descBackColor: {
        type: "string",
        default: "",
    },
    descBorder: {
        type: "object",
        default: {
            borderColor: "#D3D3D3",
            borderType: "solid",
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
                    top: "1",
                    right: "1",
                    bottom: "1",
                    left: "1",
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

    descBoxShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    descMargin: {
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
        },
    },
    descPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "10",
                right: "10",
                bottom: "10",
                left: "10",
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
        },
    },
    containerBackColor: {
        type: "string",
        default: "",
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
    containerBoxShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    containerMargin: {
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
        },
    },
    containerPadding: {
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
        },
    },
    wrapBackColor: {
        type: "string",
        default: "#F7F7F7",
    },
    wrapBorder: {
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
    wrapBoxShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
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
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },
    wrapPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "10",
                right: "10",
                bottom: "10",
                left: "10",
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
        },
    },
    autoChange: {
        type: "boolean",
        default: false,
    },
    delayTime: {
        type: "number",
        default: 2,
    },
};

const deprecatedAttributes_2_2_13 = {
    ...v10Attributes,
    iconBackground: {
        type: "string",
        default: "",
    },
    iconHoverBackground: {
        type: "string",
        default: "",
    },
    iconHoverBorder: {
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
    iconActiveBackground: {
        type: "string",
        default: "",
    },
    iconActiveBorder: {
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
};

const deprecatedAttributes_2_3_0 = {
    blockId: {
        type: "string",
    },
    tabActive: {
        type: "number",
        default: 0,
    },
    tabGap: {
        type: "object",
        default: {
            Desktop: 15,
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },
    tabActiveFront: {
        type: "number",
        default: 0,
    },
    showIcon: {
        type: "boolean",
        default: false,
    },
    showSubtitle: {
        type: "boolean",
        default: false,
    },
    showTitle: {
        type: "boolean",
        default: true,
    },
    tabCount: {
        type: "number",
        default: 3,
    },
    titleTabs: {
        type: "array",
        default: [
            {
                text: "Tab 1",
                desc: " Tab 1 Description",
                icon: {
                    iconTypeSelect: "icon",
                    selectedIcon: "dashicons admin-site",
                    imageID: "",
                    imageURL: "",
                    lottieURl: "",
                    loop: "",
                    svgUrl: "",
                    reversedir: false,
                },
                iconSize: {
                    Desktop: "22",
                    Tablet: "",
                    Mobile: "",
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
            },
            {
                text: "Tab 2",
                desc: " Tab 2 Description",
                icon: {
                    iconTypeSelect: "icon",
                    selectedIcon: "dashicons admin-site",
                    imageID: "",
                    imageURL: "",
                    lottieURl: "",
                    loop: "",
                    svgUrl: "",
                    reversedir: false,
                },
                iconSize: {
                    Desktop: "22",
                    Tablet: "",
                    Mobile: "",
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
            },
            {
                text: "Tab 3",
                desc: " Tab 3 Description",
                icon: {
                    iconTypeSelect: "icon",
                    selectedIcon: "dashicons admin-site",
                    imageID: "",
                    imageURL: "",
                    lottieURl: "",
                    loop: "",
                    svgUrl: "",
                    reversedir: false,
                },
                iconSize: {
                    Desktop: "22",
                    Tablet: "",
                    Mobile: "",
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
            },
        ],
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
    iconPosition: {
        type: "string",
        default: "row",
        isStyle: true,
    },
    tabsTypes: {
        type: "string",
        default: "horizontal",
    },
    tabsLayout: {
        type: "string",
        default: "wrap",
    },
    stretchTabs: {
        type: "boolean",
        default: false,
    },
    tabStyle: {
        type: "string",
        default: "style2",
    },
    menuAlign: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
    },
    tabsAlign: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
    },
    tabVerticalAlign: {
        type: "string",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
    },
    tabsWidth: {
        type: "object",
        default: {
            Desktop: 22,
            Tablet: 22,
            Mobile: 22,
            unit: {
                Desktop: "%",
                Tablet: "%",
                Mobile: "%",
            },
        },
    },
    accordionTabs: {
        type: "boolean",
        default: false,
    },
    accordionTabsDevices: {
        type: "array",
        default: [],
    },
    animationTime: {
        type: "string",
        default: "fast",
    },
    bottomColor: {
        type: "string",
        default: "var(--pbg-global-color1,#0085BA)",
    },
    circleSize: {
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
    },
    sepColor: {
        type: "string",
        default: "#c5c5c5",
    },
    backColor: {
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
    backHover: {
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
    tabBorder: {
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
    tabShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    tabMargin: {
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
        },
    },
    tabPadding: {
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
        },
    },
    tabHoverShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    tabBorderHover: {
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
    tabHoverMargin: {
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
        },
    },
    tabHoverPadding: {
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
        },
    },
    BackActiveColor: {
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
    tabActiveBorder: {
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
    tabActiveShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    tabActiveMargin: {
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
        },
    },
    tabActivePadding: {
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
        },
    },
    iconColor: {
        type: "string",
        default: "",
    },
    iconBackground: {
        type: "string",
        default: "",
    },
    iconHoverColor: {
        type: "string",
        default: "",
    },
    iconHoverBackground: {
        type: "string",
        default: "",
    },
    iconActiveColor: {
        type: "string",
        default: "var(--pbg-global-color1,#0085BA)",
    },
    iconActiveBackground: {
        type: "string",
        default: "",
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
    iconHoverBorder: {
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
    iconActiveBorder: {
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
    iconShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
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
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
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
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },
    titleColor: {
        type: "string",
        default: "#000",
    },
    titleHoverColor: {
        type: "string",
        default: "",
    },
    titleActiveColor: {
        type: "string",
        default: "var(--pbg-global-color1,#0085BA)",
    },
    titleTypography: {
        type: "object",
        default: {
            fontWeight: "400",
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
    },
    titleBorder: {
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
                    top: "1",
                    right: "1",
                    bottom: "1",
                    left: "1",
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
    titleShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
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
        },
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
        },
    },
    subColor: {
        type: "string",
        default: "",
    },
    subHoverColor: {
        type: "string",
        default: "",
    },
    subActiveColor: {
        type: "string",
        default: "",
    },
    subTypography: {
        type: "object",
        default: {
            fontWeight: "400",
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
    },
    subBorder: {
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
                    top: "1",
                    right: "1",
                    bottom: "1",
                    left: "1",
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
    subShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    subMargin: {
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
        },
    },
    subPadding: {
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
        },
    },
    descBackColor: {
        type: "string",
        default: "",
    },
    descBorder: {
        type: "object",
        default: {
            borderColor: "#D3D3D3",
            borderType: "solid",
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
                    top: "1",
                    right: "1",
                    bottom: "1",
                    left: "1",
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
    descBoxShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    descMargin: {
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
        },
    },
    descPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "10",
                right: "10",
                bottom: "10",
                left: "10",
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
        },
    },
    containerBackColor: {
        type: "string",
        default: "",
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
    containerBoxShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    containerMargin: {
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
        },
    },
    containerPadding: {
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
        },
    },
    wrapBackColor: {
        type: "string",
        default: "#F7F7F7",
    },
    wrapBorder: {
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
    wrapBoxShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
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
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },
    wrapPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "10",
                right: "10",
                bottom: "10",
                left: "10",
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
        },
    },
    autoChange: {
        type: "boolean",
        default: false,
    },
    delayTime: {
        type: "number",
        default: 2,
    },
};

const deprecatedAttributes_2_3_5 = {
    blockId: {
        type: "string",
    },
    tabActive: {
        type: "number",
        default: 0,
    },
    tabGap: {
        type: "object",
        default: {
            Desktop: 15,
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },
    tabActiveFront: {
        type: "number",
        default: 0,
    },
    showIcon: {
        type: "boolean",
        default: false,
    },
    showSubtitle: {
        type: "boolean",
        default: false,
    },
    showTitle: {
        type: "boolean",
        default: true,
    },
    tabCount: {
        type: "number",
        default: 3,
    },
    titleTabs: {
        type: "array",
        default: [
            {
                text: "Tab 1",
                desc: " Tab 1 Description",
                icon: {
                    iconTypeSelect: "icon",
                    selectedIcon: "dashicons admin-site",
                    imageID: "",
                    imageURL: "",
                    lottieURl: "",
                    loop: "",
                    svgUrl: "",
                    reversedir: false,
                },
                iconSize: {
                    Desktop: "22",
                    Tablet: "",
                    Mobile: "",
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
            },
            {
                text: "Tab 2",
                desc: " Tab 2 Description",
                icon: {
                    iconTypeSelect: "icon",
                    selectedIcon: "dashicons admin-site",
                    imageID: "",
                    imageURL: "",
                    lottieURl: "",
                    loop: "",
                    svgUrl: "",
                    reversedir: false,
                },
                iconSize: {
                    Desktop: "22",
                    Tablet: "",
                    Mobile: "",
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
            },
            {
                text: "Tab 3",
                desc: " Tab 3 Description",
                icon: {
                    iconTypeSelect: "icon",
                    selectedIcon: "dashicons admin-site",
                    imageID: "",
                    imageURL: "",
                    lottieURl: "",
                    loop: "",
                    svgUrl: "",
                    reversedir: false,
                },
                iconSize: {
                    Desktop: "22",
                    Tablet: "",
                    Mobile: "",
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
            },
        ],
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
    iconPosition: {
        type: "string",
        default: "row",
        isStyle: true,
    },
    tabsTypes: {
        type: "string",
        default: "horizontal",
    },
    tabsLayout: {
        type: "string",
        default: "wrap",
    },
    stretchTabs: {
        type: "boolean",
        default: false,
    },
    tabStyle: {
        type: "string",
        default: "style2",
    },
    menuAlign: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
    },
    tabsAlign: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
    },
    tabVerticalAlign: {
        type: "string",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
    },
    tabsWidth: {
        type: "object",
        default: {
            Desktop: 22,
            Tablet: 22,
            Mobile: 22,
            unit: {
                Desktop: "%",
                Tablet: "%",
                Mobile: "%",
            },
        },
    },
    accordionTabs: {
        type: "boolean",
        default: false,
    },
    accordionTabsDevices: {
        type: "array",
        default: [],
    },
    animationTime: {
        type: "string",
        default: "fast",
    },
    bottomColor: {
        type: "string",
        default: "var(--pbg-global-color1,#0085BA)",
    },
    circleSize: {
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
    },
    sepColor: {
        type: "string",
        default: "#c5c5c5",
    },
    backColor: {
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
    backHover: {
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
    tabBorder: {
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
    tabShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    tabMargin: {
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
        },
    },
    tabPadding: {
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
        },
    },
    tabHoverShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    tabBorderHover: {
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
    tabHoverMargin: {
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
        },
    },
    tabHoverPadding: {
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
        },
    },
    BackActiveColor: {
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
    tabActiveBorder: {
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
    tabActiveShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    tabActiveMargin: {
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
        },
    },
    tabActivePadding: {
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
        },
    },
    iconColor: {
        type: "string",
        default: "",
    },
    iconBackground: {
        type: "string",
        default: "",
    },
    iconHoverColor: {
        type: "string",
        default: "",
    },
    iconHoverBackground: {
        type: "string",
        default: "",
    },
    iconActiveColor: {
        type: "string",
        default: "var(--pbg-global-color1,#0085BA)",
    },
    iconActiveBackground: {
        type: "string",
        default: "",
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
    iconHoverBorder: {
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
    iconActiveBorder: {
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
    iconShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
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
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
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
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },
    titleColor: {
        type: "string",
        default: "#000",
    },
    titleHoverColor: {
        type: "string",
        default: "",
    },
    titleActiveColor: {
        type: "string",
        default: "var(--pbg-global-color1,#0085BA)",
    },
    titleTypography: {
        type: "object",
        default: {
            fontWeight: "400",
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
    },
    titleBorder: {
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
                    top: "1",
                    right: "1",
                    bottom: "1",
                    left: "1",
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
    titleShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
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
        },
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
        },
    },
    subColor: {
        type: "string",
        default: "",
    },
    subHoverColor: {
        type: "string",
        default: "",
    },
    subActiveColor: {
        type: "string",
        default: "",
    },
    subTypography: {
        type: "object",
        default: {
            fontWeight: "400",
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
    },
    subBorder: {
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
                    top: "1",
                    right: "1",
                    bottom: "1",
                    left: "1",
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
    subShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    subMargin: {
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
        },
    },
    subPadding: {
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
        },
    },
    descBackColor: {
        type: "string",
        default: "",
    },
    descBorder: {
        type: "object",
        default: {
            borderColor: "#D3D3D3",
            borderType: "solid",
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
                    top: "1",
                    right: "1",
                    bottom: "1",
                    left: "1",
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
    descBoxShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    descMargin: {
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
        },
    },
    descPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "10",
                right: "10",
                bottom: "10",
                left: "10",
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
        },
    },
    containerBackColor: {
        type: "string",
        default: "",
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
    containerBoxShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    containerMargin: {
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
        },
    },
    containerPadding: {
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
        },
    },
    wrapBackColor: {
        type: "string",
        default: "#F7F7F7",
    },
    wrapBorder: {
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
    wrapBoxShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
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
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },
    wrapPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "10",
                right: "10",
                bottom: "10",
                left: "10",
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
        },
    },
    autoChange: {
        type: "boolean",
        default: false,
    },
    delayTime: {
        type: "number",
        default: 2,
    },
};

const deprecatedContent = [
    {
        attributes: deprecatedAttributes_2_3_5,
        isEligible: (attributes) => {
            return (
                !!attributes?.descBackColor &&
                (!attributes?.tabContentBackground ||
                    (!attributes.tabContentBackground?.backgroundColor &&
                        !attributes.tabContentBackground?.backgroundType))
            );
        },
        migrate: (attributes) => {
            let newAttributes = {
                tabContentBackground: {
                    backgroundType: "solid",
                    backgroundColor: attributes.descBackColor,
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
            };
            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
            const {
                blockId,
                autoChange,
                delayTime,
                tabActiveFront,
                showTitle,
                showIcon,
                showSubtitle,
                iconPosition,
                titleTabs,
                tabsTypes,
                tabStyle,
                tabsLayout,
                stretchTabs,
                accordionTabs,
                accordionTabsDevices,
                animationTime,
            } = props.attributes;

            let accordionClass = "";

            accordionTabsDevices.map((device) => {
                return (accordionClass = accordionClass.concat(
                    ` premium-accordion-tabs-${device}`
                ));
            });
            const blockProps = useBlockProps.save({
                className: clsx(
                    blockId,
                    `premium-blocks-tabs  premium-tabs-icon-${iconPosition} premium-tabs-style-${tabStyle}`,
                    `premium-tabs-${tabsTypes}  ${
                        accordionTabs ? accordionClass : ""
                    }`
                ),
            });
            const innerBlocksProps = useInnerBlocksProps.save({
                className: "premium-tabs-content",
            });

            return (
                <div
                    {...blockProps}
                    data-autochange={`${autoChange}`}
                    data-delaytime={delayTime}
                    data-active={tabActiveFront}
                    data-duration={animationTime}
                >
                    <div className={`premium-tabs-nav ${tabsTypes}`}>
                        <ul
                            className={` premium-tabs-nav-list premium-tabs-${tabsTypes}`}
                            style={{
                                flexWrap: tabsLayout,
                            }}
                        >
                            {titleTabs.map((_, index) => (
                                <Fragment key={index}>
                                    <li
                                        key={index}
                                        className={`premium-tabs-nav-list-item  ${
                                            index === tabActiveFront
                                                ? "active"
                                                : "inactive"
                                        } ${
                                            stretchTabs &&
                                            tabsTypes === "horizontal"
                                                ? " premium-stretch-tab-item"
                                                : ""
                                        } `}
                                        id={`premium-tabs__tab${index}`}
                                        data-iconType={
                                            titleTabs[index]?.icon
                                                ?.iconTypeSelect
                                        }
                                    >
                                        <a
                                            className={`premium-tab-link`}
                                            style={{
                                                flexDirection: iconPosition,
                                            }}
                                            href={`#premium-accordion-content-${index}`}
                                            data-tab={index}
                                            role="tab"
                                        >
                                            {showIcon && (
                                                <Fragment>
                                                    {titleTabs[index]?.icon
                                                        ?.iconTypeSelect ===
                                                        "icon" && (
                                                        <GenIcon
                                                            className={`premium-icon premium-icon-type ${titleTabs[index]?.icon?.selectedIcon}`}
                                                            name={
                                                                titleTabs[index]
                                                                    ?.icon
                                                                    ?.selectedIcon
                                                            }
                                                            icon={
                                                                "fa" ===
                                                                titleTabs[
                                                                    index
                                                                ]?.icon?.selectedIcon.substring(
                                                                    0,
                                                                    2
                                                                )
                                                                    ? FaIco[
                                                                          titleTabs[
                                                                              index
                                                                          ]
                                                                              ?.icon
                                                                              ?.selectedIcon
                                                                      ]
                                                                    : Ico[
                                                                          titleTabs[
                                                                              index
                                                                          ]
                                                                              ?.icon
                                                                              ?.selectedIcon
                                                                      ]
                                                            }
                                                        />
                                                    )}
                                                    {titleTabs[index]?.icon
                                                        ?.iconTypeSelect ==
                                                        "img" &&
                                                        titleTabs[index]?.icon
                                                            ?.imageURL && (
                                                            <img
                                                                src={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.imageURL
                                                                }
                                                                className={`wp-image-${titleTabs[index]?.icon?.imageID}`}
                                                                alt={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon?.alt
                                                                }
                                                                width={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.imgTagWidth
                                                                }
                                                                height={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.imgTagHeight
                                                                }
                                                                loading="lazy"
                                                            />
                                                        )}
                                                    {titleTabs[index]?.icon
                                                        ?.iconTypeSelect ===
                                                        "svg" && (
                                                        <div
                                                            id={`premium-tabs-svg-premium-tabs__tab${index}`}
                                                            className="premium-tabs-svg-class"
                                                            data-src={
                                                                titleTabs[index]
                                                                    ?.icon
                                                                    ?.svgUrl
                                                            }
                                                        >
                                                            {renderSVGIcon(
                                                                titleTabs[index]
                                                                    ?.icon
                                                                    ?.svgUrl
                                                            )}
                                                        </div>
                                                    )}
                                                    {titleTabs[index]?.icon
                                                        ?.lottieURl &&
                                                        "lottie" ===
                                                            titleTabs[index]
                                                                ?.icon
                                                                ?.iconTypeSelect &&
                                                        titleTabs[index]?.icon
                                                            ?.iconTypeSelect ==
                                                            "lottie" && (
                                                            <span
                                                                className="premium-icon premium-lottie-animation"
                                                                data-loop={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.loop
                                                                }
                                                                data-lottieurl={`${titleTabs[index]?.icon?.lottieURl}`}
                                                                data-reverse={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.reversedir
                                                                }
                                                                data-trigger={
                                                                    "none"
                                                                }
                                                            ></span>
                                                        )}
                                                </Fragment>
                                            )}
                                            <div className="premium-tab-title-container">
                                                {showTitle && (
                                                    <RichText.Content
                                                        className={`premium-tab-title`}
                                                        tagName={"p"}
                                                        value={
                                                            titleTabs[index] &&
                                                            titleTabs[index]
                                                                .text
                                                                ? titleTabs[
                                                                      index
                                                                  ].text
                                                                : ""
                                                        }
                                                    />
                                                )}
                                                {showSubtitle && (
                                                    <RichText.Content
                                                        className={`premium-tab-desc`}
                                                        tagName={"p"}
                                                        value={
                                                            titleTabs[index] &&
                                                            titleTabs[index]
                                                                .desc
                                                                ? titleTabs[
                                                                      index
                                                                  ].desc
                                                                : ""
                                                        }
                                                    />
                                                )}
                                            </div>
                                        </a>
                                        <div className={"active-line"}></div>
                                    </li>
                                    {accordionTabs && (
                                        <li
                                            class="premium-accordion-tab-content inactive "
                                            id={`premium-accordion-content-${index}`}
                                        ></li>
                                    )}
                                </Fragment>
                            ))}
                        </ul>
                    </div>
                    <div
                        className={`premium-content-wrap premium-tabs-${tabsTypes}`}
                    >
                        <div {...innerBlocksProps} />
                    </div>
                </div>
            );
        },
    },
    {
        attributes: deprecatedAttributes_2_3_0,
        save: (props) => {
            const {
                blockId,
                autoChange,
                delayTime,
                tabActiveFront,
                showTitle,
                showIcon,
                showSubtitle,
                iconPosition,
                titleTabs,
                tabsTypes,
                tabStyle,
                tabsLayout,
                stretchTabs,
                accordionTabs,
                accordionTabsDevices,
                animationTime,
            } = props.attributes;

            let accordionClass = "";

            accordionTabsDevices.map((device) => {
                return (accordionClass = accordionClass.concat(
                    ` premium-accordion-tabs-${device}`
                ));
            });
            const blockProps = useBlockProps.save({
                className: clsx(
                    blockId,
                    `premium-tabs  premium-tabs-icon-${iconPosition} premium-tabs-style-${tabStyle}`,
                    `premium-tabs-${tabsTypes}  ${
                        accordionTabs ? accordionClass : ""
                    }`
                ),
            });
            const innerBlocksProps = useInnerBlocksProps.save({
                className: "premium-tabs-content",
            });

            return (
                <div
                    {...blockProps}
                    data-autochange={`${autoChange}`}
                    data-delaytime={delayTime}
                    data-active={tabActiveFront}
                    data-duration={animationTime}
                >
                    <div className={`premium-tabs-nav ${tabsTypes}`}>
                        <ul
                            className={` premium-tabs-nav-list premium-tabs-${tabsTypes}`}
                            style={{
                                flexWrap: tabsLayout,
                            }}
                        >
                            {titleTabs.map((_, index) => (
                                <Fragment key={index}>
                                    <li
                                        key={index}
                                        className={`premium-tabs-nav-list-item  ${
                                            index === tabActiveFront
                                                ? "active"
                                                : "inactive"
                                        } ${
                                            stretchTabs &&
                                            tabsTypes === "horizontal"
                                                ? " premium-stretch-tab-item"
                                                : ""
                                        } `}
                                        id={`premium-tabs__tab${index}`}
                                        data-iconType={
                                            titleTabs[index]?.icon
                                                ?.iconTypeSelect
                                        }
                                    >
                                        <a
                                            className={`premium-tab-link`}
                                            style={{
                                                flexDirection: iconPosition,
                                            }}
                                            href={`#premium-accordion-content-${index}`}
                                            data-tab={index}
                                            role="tab"
                                        >
                                            {showIcon && (
                                                <Fragment>
                                                    {titleTabs[index]?.icon
                                                        ?.iconTypeSelect ===
                                                        "icon" && (
                                                        <GenIcon
                                                            className={`premium-icon premium-icon-type ${titleTabs[index]?.icon?.selectedIcon}`}
                                                            name={
                                                                titleTabs[index]
                                                                    ?.icon
                                                                    ?.selectedIcon
                                                            }
                                                            icon={
                                                                "fa" ===
                                                                titleTabs[
                                                                    index
                                                                ]?.icon?.selectedIcon.substring(
                                                                    0,
                                                                    2
                                                                )
                                                                    ? FaIco[
                                                                          titleTabs[
                                                                              index
                                                                          ]
                                                                              ?.icon
                                                                              ?.selectedIcon
                                                                      ]
                                                                    : Ico[
                                                                          titleTabs[
                                                                              index
                                                                          ]
                                                                              ?.icon
                                                                              ?.selectedIcon
                                                                      ]
                                                            }
                                                        />
                                                    )}
                                                    {titleTabs[index]?.icon
                                                        ?.iconTypeSelect ==
                                                        "img" &&
                                                        titleTabs[index]?.icon
                                                            ?.imageURL && (
                                                            <img
                                                                src={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.imageURL
                                                                }
                                                                className={`wp-image-${titleTabs[index]?.icon?.imageID}`}
                                                                alt={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon?.alt
                                                                }
                                                                width={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.imgTagWidth
                                                                }
                                                                height={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.imgTagHeight
                                                                }
                                                                loading="lazy"
                                                            />
                                                        )}
                                                    {titleTabs[index]?.icon
                                                        ?.iconTypeSelect ===
                                                        "svg" && (
                                                        <div
                                                            id={`premium-tabs-svg-premium-tabs__tab${index}`}
                                                            className="premium-tabs-svg-class"
                                                            data-src={
                                                                titleTabs[index]
                                                                    ?.icon
                                                                    ?.svgUrl
                                                            }
                                                        >
                                                            {renderSVGIcon(
                                                                titleTabs[index]
                                                                    ?.icon
                                                                    ?.svgUrl
                                                            )}
                                                        </div>
                                                    )}
                                                    {titleTabs[index]?.icon
                                                        ?.lottieURl &&
                                                        "lottie" ===
                                                            titleTabs[index]
                                                                ?.icon
                                                                ?.iconTypeSelect &&
                                                        titleTabs[index]?.icon
                                                            ?.iconTypeSelect ==
                                                            "lottie" && (
                                                            <span
                                                                className="premium-icon premium-lottie-animation"
                                                                data-loop={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.loop
                                                                }
                                                                data-lottieurl={`${titleTabs[index]?.icon?.lottieURl}`}
                                                                data-reverse={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.reversedir
                                                                }
                                                                data-trigger={
                                                                    "none"
                                                                }
                                                            ></span>
                                                        )}
                                                </Fragment>
                                            )}
                                            <div className="premium-tab-title-container">
                                                {showTitle && (
                                                    <RichText.Content
                                                        className={`premium-tab-title`}
                                                        tagName={"p"}
                                                        value={
                                                            titleTabs[index] &&
                                                            titleTabs[index]
                                                                .text
                                                                ? titleTabs[
                                                                      index
                                                                  ].text
                                                                : ""
                                                        }
                                                    />
                                                )}
                                                {showSubtitle && (
                                                    <RichText.Content
                                                        className={`premium-tab-desc`}
                                                        tagName={"p"}
                                                        value={
                                                            titleTabs[index] &&
                                                            titleTabs[index]
                                                                .desc
                                                                ? titleTabs[
                                                                      index
                                                                  ].desc
                                                                : ""
                                                        }
                                                    />
                                                )}
                                            </div>
                                        </a>
                                        <div className={"active-line"}></div>
                                    </li>
                                    {accordionTabs && (
                                        <li
                                            class="premium-accordion-tab-content inactive "
                                            id={`premium-accordion-content-${index}`}
                                        ></li>
                                    )}
                                </Fragment>
                            ))}
                        </ul>
                    </div>
                    <div
                        className={`premium-content-wrap premium-tabs-${tabsTypes}`}
                    >
                        <div {...innerBlocksProps} />
                    </div>
                </div>
            );
        },
    },
    {
        attributes: deprecatedAttributes_2_2_13,
        save: (props) => {
            const {
                blockId,
                autoChange,
                delayTime,
                tabActiveFront,
                showTitle,
                showIcon,
                showSubtitle,
                iconPosition,
                titleTabs,
                tabsTypes,
                tabStyle,
                tabsLayout,
                stretchTabs,
                accordionTabs,
                accordionTabsDevices,
                animationTime,
            } = props.attributes;

            let accordionClass = "";

            accordionTabsDevices.map((device) => {
                return (accordionClass = accordionClass.concat(
                    ` premium-accordion-tabs-${device}`
                ));
            });
            const blockProps = useBlockProps.save({
                className: clsx(
                    blockId,
                    `premium-tabs  premium-tabs-icon-${iconPosition} premium-tabs-style-${tabStyle}`,
                    `premium-tabs-${tabsTypes}  ${
                        accordionTabs ? accordionClass : ""
                    }`
                ),
            });
            const innerBlocksProps = useInnerBlocksProps.save({
                className: "premium-tabs-content",
            });

            return (
                <div
                    {...blockProps}
                    data-autochange={`${autoChange}`}
                    data-delaytime={delayTime}
                    data-active={tabActiveFront}
                    data-accordion={accordionTabs}
                    data-duration={animationTime}
                >
                    <div className={`premium-tabs-nav ${tabsTypes}`}>
                        <ul
                            className={` premium-tabs-nav-list premium-tabs-${tabsTypes}`}
                            style={{
                                flexWrap: tabsLayout,
                            }}
                        >
                            {titleTabs.map((_, index) => (
                                <Fragment key={index}>
                                    <li
                                        key={index}
                                        className={`premium-tabs-nav-list-item  ${
                                            index === tabActiveFront
                                                ? "active"
                                                : "inactive"
                                        } ${
                                            stretchTabs
                                                ? " premium-stretch-tab-item"
                                                : ""
                                        } `}
                                        id={`premium-tabs__tab${index}`}
                                        data-iconType={
                                            titleTabs[index]?.icon
                                                ?.iconTypeSelect
                                        }
                                    >
                                        <a
                                            className={`premium-tab-link`}
                                            style={{
                                                flexDirection: iconPosition,
                                            }}
                                            href={`#premium-accordion-content-${index}`}
                                            data-tab={index}
                                            role="tab"
                                        >
                                            {showIcon && (
                                                <Fragment>
                                                    {titleTabs[index]?.icon
                                                        ?.iconTypeSelect ===
                                                        "icon" && (
                                                        <GenIcon
                                                            className={`premium-icon premium-icon-type ${titleTabs[index]?.iconselectedIcon}`}
                                                            name={
                                                                titleTabs[index]
                                                                    ?.icon
                                                                    ?.selectedIcon
                                                            }
                                                            icon={
                                                                "fa" ===
                                                                titleTabs[
                                                                    index
                                                                ]?.icon?.selectedIcon.substring(
                                                                    0,
                                                                    2
                                                                )
                                                                    ? FaIco[
                                                                          titleTabs[
                                                                              index
                                                                          ]
                                                                              ?.icon
                                                                              ?.selectedIcon
                                                                      ]
                                                                    : Ico[
                                                                          titleTabs[
                                                                              index
                                                                          ]
                                                                              ?.icon
                                                                              ?.selectedIcon
                                                                      ]
                                                            }
                                                        />
                                                    )}
                                                    {titleTabs[index]?.icon
                                                        ?.iconTypeSelect ==
                                                        "img" &&
                                                        titleTabs[index]?.icon
                                                            ?.imageURL && (
                                                            <img
                                                                src={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.imageURL
                                                                }
                                                                alt={""}
                                                                className={`wp-image-${titleTabs[index]?.icon?.imageID}`}
                                                                loading="lazy"
                                                            />
                                                        )}
                                                    {titleTabs[index]?.icon
                                                        ?.iconTypeSelect ===
                                                        "svg" && (
                                                        <div
                                                            id={`premium-tabs-svg-premium-tabs__tab${index}`}
                                                            className="premium-tabs-svg-class"
                                                            data-src={
                                                                titleTabs[index]
                                                                    ?.icon
                                                                    ?.svgUrl
                                                            }
                                                        >
                                                            {renderSVGIcon(
                                                                titleTabs[index]
                                                                    ?.icon
                                                                    ?.svgUrl
                                                            )}
                                                        </div>
                                                    )}
                                                    {titleTabs[index]?.icon
                                                        ?.lottieURl &&
                                                        "lottie" ===
                                                            titleTabs[index]
                                                                ?.icon
                                                                ?.iconTypeSelect &&
                                                        titleTabs[index]?.icon
                                                            ?.iconTypeSelect ==
                                                            "lottie" && (
                                                            <span
                                                                className="premium-icon premium-lottie-animation"
                                                                data-loop={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.loop
                                                                }
                                                                data-lottieurl={`${titleTabs[index]?.icon?.lottieURl}`}
                                                                data-reverse={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.reversedir
                                                                }
                                                                data-trigger={
                                                                    "none"
                                                                }
                                                            ></span>
                                                        )}
                                                </Fragment>
                                            )}
                                            <div className="premium-tab-title-container">
                                                {showTitle && (
                                                    <RichText.Content
                                                        className={`premium-tab-title`}
                                                        tagName={"p"}
                                                        value={
                                                            titleTabs[index] &&
                                                            titleTabs[index]
                                                                .text
                                                                ? titleTabs[
                                                                      index
                                                                  ].text
                                                                : ""
                                                        }
                                                    />
                                                )}
                                                {showSubtitle && (
                                                    <RichText.Content
                                                        className={`premium-tab-desc`}
                                                        tagName={"p"}
                                                        value={
                                                            titleTabs[index] &&
                                                            titleTabs[index]
                                                                .desc
                                                                ? titleTabs[
                                                                      index
                                                                  ].desc
                                                                : ""
                                                        }
                                                    />
                                                )}
                                            </div>
                                        </a>
                                        <div className={"active-line"}></div>
                                    </li>
                                    {accordionTabs && (
                                        <li
                                            class="premium-accordion-tab-content inactive "
                                            id={`premium-accordion-content-${index}`}
                                        >
                                            <div {...innerBlocksProps} />
                                        </li>
                                    )}
                                </Fragment>
                            ))}
                        </ul>
                    </div>
                    <div
                        className={`premium-content-wrap premium-tabs-${tabsTypes}`}
                    >
                        <div {...innerBlocksProps} />
                    </div>
                </div>
            );
        },
    },
    {
        attributes: v10Attributes,

        migrate: (attributes) => {
            let newAttributes = {
                iconBackground: "",
                iconHoverBackground: "",
                iconHoverBorder: {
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
                iconActiveBackground: "",
                iconActiveBorder: {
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
            };
            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
            const {
                blockId,
                autoChange,
                delayTime,
                tabActive,
                tabActiveFront,
                showTitle,
                showIcon,
                showSubtitle,
                iconPosition,
                titleTabs,
                tabsTypes,
                tabStyle,
                tabsLayout,
                stretchTabs,
                icons,
                accordionTabs,
                accordionTabsDevices,
                animationTime,
            } = props.attributes;
            let accordionClass = "";
            accordionTabsDevices.map((device) => {
                return (accordionClass = accordionClass.concat(
                    ` premium-accordion-tabs-${device}`
                ));
            });
            const blockProps = useBlockProps.save({
                className: clsx(
                    blockId,
                    `premium-tabs  premium-tabs-icon-${iconPosition} premium-tabs-style-${tabStyle}`,
                    `premium-tabs-${tabsTypes}  ${
                        accordionTabs ? accordionClass : ""
                    }`
                ),
            });
            const innerBlocksProps = useInnerBlocksProps.save({
                className: "premium-tabs-content",
            });

            return (
                <div
                    {...blockProps}
                    data-autochange={`${autoChange}`}
                    data-delaytime={delayTime}
                    data-active={tabActiveFront}
                    data-accordion={accordionTabs}
                    data-duration={animationTime}
                >
                    <div className={`premium-tabs-nav ${tabsTypes}`}>
                        <ul
                            className={` premium-tabs-nav-list premium-tabs-${tabsTypes}`}
                            style={{
                                flexWrap: tabsLayout,
                            }}
                        >
                            {titleTabs.map((header, index) => (
                                <Fragment key={index}>
                                    <li
                                        key={index}
                                        className={`premium-tabs-nav-list-item  ${
                                            index === tabActiveFront
                                                ? "active"
                                                : "inactive"
                                        } ${
                                            stretchTabs
                                                ? " premium-stretch-tab-item"
                                                : ""
                                        } `}
                                        id={`premium-tabs__tab${index}`}
                                        data-iconType={
                                            titleTabs[index]?.icon
                                                ?.iconTypeSelect
                                        }
                                    >
                                        <a
                                            className={`premium-tab-link`}
                                            style={{
                                                flexDirection: iconPosition,
                                            }}
                                            href={`#premium-accordion-content-${index}`}
                                            data-tab={index}
                                            role="tab"
                                        >
                                            {showIcon && (
                                                <Fragment>
                                                    {titleTabs[index]?.icon
                                                        ?.iconTypeSelect ===
                                                        "icon" && (
                                                        <GenIcon
                                                            className={`premium-icon premium-icon-type ${titleTabs[index]?.iconselectedIcon}`}
                                                            name={
                                                                titleTabs[index]
                                                                    ?.icon
                                                                    ?.selectedIcon
                                                            }
                                                            icon={
                                                                "fa" ===
                                                                titleTabs[
                                                                    index
                                                                ]?.icon?.selectedIcon.substring(
                                                                    0,
                                                                    2
                                                                )
                                                                    ? FaIco[
                                                                          titleTabs[
                                                                              index
                                                                          ]
                                                                              ?.icon
                                                                              ?.selectedIcon
                                                                      ]
                                                                    : Ico[
                                                                          titleTabs[
                                                                              index
                                                                          ]
                                                                              ?.icon
                                                                              ?.selectedIcon
                                                                      ]
                                                            }
                                                        />
                                                    )}
                                                    {titleTabs[index]?.icon
                                                        ?.iconTypeSelect ==
                                                        "img" &&
                                                        titleTabs[index]?.icon
                                                            ?.imageURL && (
                                                            <img
                                                                src={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.imageURL
                                                                }
                                                                alt={""}
                                                                className={`wp-image-${titleTabs[index]?.icon?.imageID}`}
                                                                loading="lazy"
                                                            />
                                                        )}
                                                    {titleTabs[index]?.icon
                                                        ?.iconTypeSelect ===
                                                        "svg" && (
                                                        <div
                                                            id={`premium-tabs-svg-premium-tabs__tab${index}`}
                                                            className="premium-tabs-svg-class"
                                                            data-src={
                                                                titleTabs[index]
                                                                    ?.icon
                                                                    ?.svgUrl
                                                            }
                                                        >
                                                            {renderSVGIcon(
                                                                titleTabs[index]
                                                                    ?.icon
                                                                    ?.svgUrl
                                                            )}
                                                        </div>
                                                    )}
                                                    {titleTabs[index]?.icon
                                                        ?.lottieURl &&
                                                        "lottie" ===
                                                            titleTabs[index]
                                                                ?.icon
                                                                ?.iconTypeSelect &&
                                                        titleTabs[index]?.icon
                                                            ?.iconTypeSelect ==
                                                            "lottie" && (
                                                            <span
                                                                className="premium-icon premium-lottie-animation"
                                                                data-loop={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.loop
                                                                }
                                                                data-lottieurl={`${titleTabs[index]?.icon?.lottieURl}`}
                                                                data-reverse={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.reversedir
                                                                }
                                                                data-trigger={
                                                                    "none"
                                                                }
                                                            ></span>
                                                        )}
                                                </Fragment>
                                            )}
                                            <div className="premium-tab-title-container">
                                                {showTitle && (
                                                    <RichText.Content
                                                        className={`premium-tab-title`}
                                                        tagName={"p"}
                                                        value={
                                                            titleTabs[index] &&
                                                            titleTabs[index]
                                                                .text
                                                                ? titleTabs[
                                                                      index
                                                                  ].text
                                                                : ""
                                                        }
                                                    />
                                                )}
                                                {showSubtitle && (
                                                    <RichText.Content
                                                        className={`premium-tab-desc`}
                                                        tagName={"p"}
                                                        value={
                                                            titleTabs[index] &&
                                                            titleTabs[index]
                                                                .desc
                                                                ? titleTabs[
                                                                      index
                                                                  ].desc
                                                                : ""
                                                        }
                                                    />
                                                )}
                                            </div>
                                        </a>
                                        <div className={"active-line"}></div>
                                    </li>
                                    {accordionTabs && (
                                        <li
                                            class="premium-accordion-tab-content inactive "
                                            id={`premium-accordion-content-${index}`}
                                        >
                                            <div {...innerBlocksProps} />
                                        </li>
                                    )}
                                </Fragment>
                            ))}
                        </ul>
                    </div>
                    <div
                        className={`premium-content-wrap premium-tabs-${tabsTypes}`}
                    >
                        <div {...innerBlocksProps} />
                    </div>
                </div>
            );
        },
    },
    {
        attributes: deprecatedAttributes_2_2_2,
        save: (props) => {
            const {
                blockId,
                autoChange,
                delayTime,
                tabActive,
                tabActiveFront,
                showTitle,
                showIcon,
                showSubtitle,
                iconPosition,
                titleTabs,
                tabsTypes,
                tabStyle,
                tabsLayout,
                stretchTabs,
                icons,
                accordionTabs,
                accordionTabsDevices,
                animationTime,
            } = props.attributes;
            let accordionClass = "";
            accordionTabsDevices.map((device) => {
                return (accordionClass = accordionClass.concat(
                    ` premium-accordion-tabs-${device}`
                ));
            });
            const blockProps = useBlockProps.save({
                className: clsx(
                    blockId,
                    `premium-tabs  premium-tabs-icon-${iconPosition} premium-tabs-style-${tabStyle}`,
                    `premium-tabs-${tabsTypes}  ${
                        accordionTabs ? accordionClass : ""
                    }`
                ),
            });
            const innerBlocksProps = useInnerBlocksProps.save({
                className: "premium-tabs-content",
            });

            return (
                <div
                    {...blockProps}
                    data-autochange={`${autoChange}`}
                    data-delaytime={delayTime}
                    data-active={tabActiveFront}
                    data-accordion={accordionTabs}
                    data-duration={animationTime}
                >
                    <div className={`premium-tabs-nav ${tabsTypes}`}>
                        <ul
                            className={` premium-tabs-nav-list premium-tabs-${tabsTypes}`}
                            style={{
                                flexWrap: tabsLayout,
                            }}
                        >
                            {titleTabs.map((header, index) => (
                                <Fragment key={index}>
                                    <li
                                        key={index}
                                        className={`premium-tabs-nav-list-item  ${
                                            index === tabActiveFront
                                                ? "active"
                                                : "inactive"
                                        } ${
                                            stretchTabs
                                                ? " premium-stretch-tab-item"
                                                : ""
                                        } `}
                                        id={`premium-tabs__tab${index}`}
                                        data-iconType={
                                            titleTabs[index]?.icon
                                                ?.iconTypeSelect
                                        }
                                    >
                                        <a
                                            className={`premium-tab-link`}
                                            style={{
                                                flexDirection: iconPosition,
                                            }}
                                            href={`#premium-accordion-content-${index}`}
                                            data-tab={index}
                                            role="tab"
                                        >
                                            {showIcon && (
                                                <Fragment>
                                                    {titleTabs[index]?.icon
                                                        ?.iconTypeSelect ===
                                                        "icon" && (
                                                        <GenIcon
                                                            className={`premium-icon premium-icon-type ${titleTabs[index]?.iconselectedIcon}`}
                                                            name={
                                                                titleTabs[index]
                                                                    ?.icon
                                                                    ?.selectedIcon
                                                            }
                                                            icon={
                                                                "fa" ===
                                                                titleTabs[
                                                                    index
                                                                ]?.icon?.selectedIcon.substring(
                                                                    0,
                                                                    2
                                                                )
                                                                    ? FaIco[
                                                                          titleTabs[
                                                                              index
                                                                          ]
                                                                              ?.icon
                                                                              ?.selectedIcon
                                                                      ]
                                                                    : Ico[
                                                                          titleTabs[
                                                                              index
                                                                          ]
                                                                              ?.icon
                                                                              ?.selectedIcon
                                                                      ]
                                                            }
                                                        />
                                                    )}
                                                    {titleTabs[index]?.icon
                                                        ?.iconTypeSelect ==
                                                        "img" &&
                                                        titleTabs[index]?.icon
                                                            ?.imageURL && (
                                                            <img
                                                                src={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.imageURL
                                                                }
                                                                alt={""}
                                                                loading="lazy"
                                                            />
                                                        )}
                                                    {titleTabs[index]?.icon
                                                        ?.iconTypeSelect ===
                                                        "svg" && (
                                                        <div
                                                            id={`premium-tabs-svg-premium-tabs__tab${index}`}
                                                            className="premium-tabs-svg-class"
                                                            data-src={
                                                                titleTabs[index]
                                                                    ?.icon
                                                                    ?.svgUrl
                                                            }
                                                        >
                                                            {renderSVGIcon(
                                                                titleTabs[index]
                                                                    ?.icon
                                                                    ?.svgUrl
                                                            )}
                                                        </div>
                                                    )}
                                                    {titleTabs[index]?.icon
                                                        ?.lottieURl &&
                                                        "lottie" ===
                                                            titleTabs[index]
                                                                ?.icon
                                                                ?.iconTypeSelect &&
                                                        titleTabs[index]?.icon
                                                            ?.iconTypeSelect ==
                                                            "lottie" && (
                                                            <span
                                                                className="premium-icon premium-lottie-animation"
                                                                data-loop={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.loop
                                                                }
                                                                data-lottieurl={`${titleTabs[index]?.icon?.lottieURl}`}
                                                                data-reverse={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.reversedir
                                                                }
                                                                data-trigger={
                                                                    "none"
                                                                }
                                                            ></span>
                                                        )}
                                                </Fragment>
                                            )}
                                            <div className="premium-tab-title-container">
                                                {showTitle && (
                                                    <RichText.Content
                                                        className={`premium-tab-title`}
                                                        tagName={"p"}
                                                        value={
                                                            titleTabs[index] &&
                                                            titleTabs[index]
                                                                .text
                                                                ? titleTabs[
                                                                      index
                                                                  ].text
                                                                : ""
                                                        }
                                                    />
                                                )}
                                                {showSubtitle && (
                                                    <RichText.Content
                                                        className={`premium-tab-desc`}
                                                        tagName={"p"}
                                                        value={
                                                            titleTabs[index] &&
                                                            titleTabs[index]
                                                                .desc
                                                                ? titleTabs[
                                                                      index
                                                                  ].desc
                                                                : ""
                                                        }
                                                    />
                                                )}
                                            </div>
                                        </a>
                                        <div className={"active-line"}></div>
                                    </li>
                                    {accordionTabs && (
                                        <li
                                            class="premium-accordion-tab-content inactive "
                                            id={`premium-accordion-content-${index}`}
                                        >
                                            <div {...innerBlocksProps} />
                                        </li>
                                    )}
                                </Fragment>
                            ))}
                        </ul>
                    </div>
                    <div
                        className={`premium-content-wrap premium-tabs-${tabsTypes}`}
                    >
                        <div {...innerBlocksProps} />
                    </div>
                </div>
            );
        },
    },
];

export default deprecatedContent;
