/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";
import { Fragment } from "@wordpress/element";
/**
 * Internal dependencies
 */
import { videoBackground, animationAttr, filterJsCss } from "@pbg/helpers";

const attributes_2_0 = {
    block_id: {
        type: "string",
    },
    align: {
        type: "string",
        default: "alignfull",
    },
    columns: {
        type: "number",
        default: "",
    },
    variationSelected: {
        type: "boolean",
        default: false,
    },
    isBlockRootParent: {
        type: "boolean",
        default: false,
    },
    blockDescendants: {
        type: "array",
        default: [],
    },
    colWidth: {
        type: "object",
        default: {
            Desktop: 100,
            Tablet: "",
            Mobile: "",
            unit: "%",
        },
    },
    padding: {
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
            unit: "px",
        },
    },
    margin: {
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
    rowContainer: {
        type: "number",
        default: 0,
    },
    minHeight: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
            unit: "px",
        },
    },
    overflow: {
        type: "string",
        value: "default",
    },
    backgroundOptions: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
            videoSource: "local",
            bgExternalVideo: "",
            videoURL: "",
            videoID: "",
            bgVideoFallbackID: "",
            bgVideoFallbackURL: "",
        },
    },
    backgroundOverlay: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
        },
    },
    backgroundOverlayHover: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
        },
    },
    border: {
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
            },
        },
    },
    boxShadow: {
        type: "object",
        default: {
            color: "",
            blur: "",
            horizontal: "",
            vertical: "",
            position: "",
        },
    },
    shapeTop: {
        type: "object",
        default: {
            openShape: 0,
            color: "#EAEAEA",
            shapeType: "top",
            width: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "%",
            },
            height: {
                Desktop: "40",
                Tablet: "40",
                Mobile: "40",
                unit: "px",
            },
            flipShapeDivider: false,
            invertShapeDivider: false,
            front: false,
        },
    },
    shapeBottom: {
        type: "object",
        default: {
            openShape: 0,
            color: "#EAEAEA",
            shapeType: "bottom",
            width: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "%",
            },
            height: {
                Desktop: "40",
                Tablet: "40",
                Mobile: "40",
                unit: "px",
            },
            flipShapeDivider: false,
            invertShapeDivider: true,
            front: false,
        },
    },
    animation: {
        type: "object",
        default: {},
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
    innerWidthType: {
        type: "string",
        default: "boxed",
    },
    innerWidth: {
        type: "number",
        default: 1200,
    },
    columnGutter: {
        type: "object",
        default: {
            Desktop: 20,
            Tablet: "",
            Mobile: "",
            unit: "px",
        },
    },
    rowGutter: {
        type: "object",
        default: {
            Desktop: 20,
            Tablet: "",
            Mobile: "",
            unit: "px",
        },
    },
    direction: {
        type: "object",
        default: {
            Desktop: "column",
            Tablet: "column",
            Mobile: "column",
        },
    },
    alignItems: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
    },
    justifyItems: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
    },
    wrapItems: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
    },
    alignContent: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
    },
    containerTag: {
        type: "string",
        default: "div",
    },
    blend: {
        type: "string",
        default: "",
    },
    overlayOpacity: {
        type: "number",
    },
    overlayFilter: {
        type: "object",
        default: {
            contrast: "100",
            blur: "0",
            bright: "100",
            saturation: "100",
            hue: "0",
        },
    },
    hoverOverlayOpacity: {
        type: "number",
    },
    hoverOverlayFilter: {
        type: "object",
        default: {
            contrast: "100",
            blur: "0",
            bright: "100",
            saturation: "100",
            hue: "0",
        },
    },
    transition: {
        type: "number",
    },
    equalHeight: {
        type: "boolean",
        default: false,
    },
    equalHeightBlocks: {
        type: "array",
        default: [],
    },
    customSelectors: {
        type: "array",
        default: [],
    },
    equalHeightDevices: {
        type: "array",
        default: ["desktop", "tablet", "mobile"],
    },
};
const new_attributes = {
    block_id: {
        type: "string",
    },
    align: {
        type: "string",
        default: "alignfull",
        isStyle: true,
    },
    columns: {
        type: "number",
        default: "",
    },
    variationSelected: {
        type: "boolean",
        default: false,
    },
    isBlockRootParent: {
        type: "boolean",
        default: false,
    },
    blockDescendants: {
        type: "array",
        default: [],
    },
    colWidth: {
        type: "object",
        default: {
            Desktop: 100,
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "%",
                Tablet: "%",
                Mobile: "%",
            },
        },
        isStyle: true,
    },
    padding: {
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
    margin: {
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
    rowContainer: {
        type: "number",
        default: 0,
    },
    minHeight: {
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
    overflow: {
        type: "string",
        value: "default",
        isStyle: true,
    },
    backgroundOptions: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
            videoSource: "local",
            bgExternalVideo: "",
            videoURL: "",
            videoID: "",
            bgVideoFallbackID: "",
            bgVideoFallbackURL: "",
        },
        isStyle: true,
    },
    backgroundOverlay: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
        },
        isStyle: true,
    },
    backgroundOverlayHover: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
        },
        isStyle: true,
    },
    border: {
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
    boxShadow: {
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
    boxShadowHover: {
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

    shapeTop: {
        type: "object",
        default: {
            openShape: 0,
            color: "#EAEAEA",
            shapeType: "top",
            width: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "%",
                    Tablet: "%",
                    Mobile: "%",
                },
            },
            height: {
                Desktop: "40",
                Tablet: "40",
                Mobile: "40",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
            flipShapeDivider: false,
            invertShapeDivider: false,
            front: false,
        },
        isStyle: true,
    },
    shapeBottom: {
        type: "object",
        default: {
            openShape: 0,
            color: "#EAEAEA",
            shapeType: "bottom",
            width: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "%",
                    Tablet: "%",
                    Mobile: "%",
                },
            },
            height: {
                Desktop: "40",
                Tablet: "40",
                Mobile: "40",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
            flipShapeDivider: false,
            invertShapeDivider: true,
            front: false,
        },
        isStyle: true,
    },
    animation: {
        type: "object",
        default: {},
        isStyle: true,
    },
    innerWidthType: {
        type: "string",
        default: "boxed",
        isStyle: true,
    },
    innerWidth: {
        type: "number",
        default: 1200,
        isStyle: true,
    },
    columnGutter: {
        type: "object",
        default: {
            Desktop: "20",
            Tablet: "20",
            Mobile: "20",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    rowGutter: {
        type: "object",
        default: {
            Desktop: "20",
            Tablet: "20",
            Mobile: "20",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    direction: {
        type: "object",
        default: {
            Desktop: "column",
            Tablet: "column",
            Mobile: "column",
        },
        isStyle: true,
    },
    alignItems: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
        isStyle: true,
    },
    justifyItems: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
        isStyle: true,
    },
    wrapItems: {
        type: "object",
        default: {
            Desktop: "nowrap",
            Tablet: "nowrap",
            Mobile: "nowrap",
        },
        isStyle: true,
    },
    alignContent: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    containerTag: {
        type: "string",
        default: "div",
    },
    blend: {
        type: "string",
        default: "",
    },
    overlayOpacity: {
        type: "number",
        isStyle: true,
    },
    overlayFilter: {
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
    hoverOverlayOpacity: {
        type: "number",
        isStyle: true,
    },
    hoverOverlayFilter: {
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
    transition: {
        type: "number",
        isStyle: true,
    },
    equalHeight: {
        type: "boolean",
        default: false,
    },
    equalHeightBlocks: {
        type: "array",
        default: [],
    },
    customSelectors: {
        type: "array",
        default: [],
    },
    equalHeightDevices: {
        type: "array",
        default: ["desktop", "tablet", "mobile"],
    },
};
const newAttributes_2_1_11 = {
    rootMarginTop: {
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
    rootMarginBottom: {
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
};
const attributes_2_1_20 = {
    block_id: {
        type: "string",
    },
    align: {
        type: "string",
        default: "alignfull",
        isStyle: true,
    },
    columns: {
        type: "number",
        default: "",
    },
    variationSelected: {
        type: "boolean",
        default: false,
    },
    isBlockRootParent: {
        type: "boolean",
        default: false,
    },
    blockDescendants: {
        type: "array",
        default: [],
    },
    colWidth: {
        type: "object",
        default: {
            Desktop: 100,
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "%",
                Tablet: "%",
                Mobile: "%",
            },
        },
        isStyle: true,
    },
    padding: {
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
            link: true,
        },
        isStyle: true,
    },
    margin: {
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
    rowContainer: {
        type: "number",
        default: 0,
    },
    minHeight: {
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
    overflow: {
        type: "string",
        value: "default",
        isStyle: true,
    },
    backgroundOptions: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
            videoSource: "local",
            bgExternalVideo: "",
            videoURL: "",
            videoID: "",
            bgVideoFallbackID: "",
            bgVideoFallbackURL: "",
        },
        isStyle: true,
    },
    backgroundOverlay: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
        },
        isStyle: true,
    },
    backgroundOverlayHover: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
        },
        isStyle: true,
    },
    border: {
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
    borderHover: {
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
    boxShadow: {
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
    boxShadowHover: {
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

    shapeTop: {
        type: "object",
        default: {
            openShape: 0,
            color: "#EAEAEA",
            shapeType: "top",
            width: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "%",
                    Tablet: "%",
                    Mobile: "%",
                },
            },
            height: {
                Desktop: "40",
                Tablet: "40",
                Mobile: "40",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
            flipShapeDivider: false,
            invertShapeDivider: false,
            front: false,
        },
        isStyle: true,
    },
    shapeBottom: {
        type: "object",
        default: {
            openShape: 0,
            color: "#EAEAEA",
            shapeType: "bottom",
            width: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "%",
                    Tablet: "%",
                    Mobile: "%",
                },
            },
            height: {
                Desktop: "40",
                Tablet: "40",
                Mobile: "40",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
            flipShapeDivider: false,
            invertShapeDivider: true,
            front: false,
        },
        isStyle: true,
    },
    animation: {
        type: "object",
        default: {},
        isStyle: true,
    },
    innerWidthType: {
        type: "string",
        default: "boxed",
        isStyle: true,
    },
    innerWidth: {
        type: "number",
        default: 1200,
        isStyle: true,
    },
    columnGutter: {
        type: "object",
        default: {
            Desktop: "20",
            Tablet: "20",
            Mobile: "20",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    rowGutter: {
        type: "object",
        default: {
            Desktop: "20",
            Tablet: "20",
            Mobile: "20",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    rootMarginTop: {
        type: "object",
        default: {
            Desktop: "0",
            Tablet: "0",
            Mobile: "0",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    rootMarginBottom: {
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
    direction: {
        type: "object",
        default: {
            Desktop: "column",
            Tablet: "column",
            Mobile: "column",
        },
        isStyle: true,
    },
    alignItems: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
        isStyle: true,
    },
    justifyItems: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
        isStyle: true,
    },
    wrapItems: {
        type: "object",
        default: {
            Desktop: "nowrap",
            Tablet: "nowrap",
            Mobile: "nowrap",
        },
        isStyle: true,
    },
    alignContent: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    containerTag: {
        type: "string",
        default: "div",
    },
    blend: {
        type: "string",
        default: "",
    },
    overlayOpacity: {
        type: "number",
        isStyle: true,
    },
    overlayFilter: {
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
    hoverOverlayOpacity: {
        type: "number",
        isStyle: true,
    },
    hoverOverlayFilter: {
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
    transition: {
        type: "number",
        isStyle: true,
    },
    equalHeight: {
        type: "boolean",
        default: false,
    },
    equalHeightBlocks: {
        type: "array",
        default: [],
    },
    customSelectors: {
        type: "array",
        default: [],
    },
    equalHeightDevices: {
        type: "array",
        default: ["desktop", "tablet", "mobile"],
    },
};
const attributes_2_1_23 = {
    block_id: {
        type: "string",
    },
    align: {
        type: "string",
        default: "alignfull",
        isStyle: true,
    },
    columns: {
        type: "number",
        default: "",
    },
    variationSelected: {
        type: "boolean",
        default: false,
    },
    isBlockRootParent: {
        type: "boolean",
        default: false,
    },
    blockDescendants: {
        type: "array",
        default: [],
    },
    colWidth: {
        type: "object",
        default: {
            Desktop: 100,
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "%",
                Tablet: "%",
                Mobile: "%",
            },
        },
        isStyle: true,
    },
    padding: {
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
            link: true,
        },
        isStyle: true,
    },
    margin: {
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
    rowContainer: {
        type: "number",
        default: 0,
    },
    minHeight: {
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
    overflow: {
        type: "string",
        value: "default",
        isStyle: true,
    },
    backgroundOptions: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
            videoSource: "local",
            bgExternalVideo: "",
            videoURL: "",
            videoID: "",
            bgVideoFallbackID: "",
            bgVideoFallbackURL: "",
        },
        isStyle: true,
    },
    backgroundOverlay: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
        },
        isStyle: true,
    },
    backgroundOverlayHover: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
        },
        isStyle: true,
    },
    border: {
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
    borderHover: {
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
    boxShadow: {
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
    boxShadowHover: {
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

    shapeTop: {
        type: "object",
        default: {
            openShape: 0,
            color: "#EAEAEA",
            shapeType: "top",
            width: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "%",
                    Tablet: "%",
                    Mobile: "%",
                },
            },
            height: {
                Desktop: "40",
                Tablet: "40",
                Mobile: "40",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
            flipShapeDivider: false,
            invertShapeDivider: false,
            front: false,
        },
        isStyle: true,
    },
    shapeBottom: {
        type: "object",
        default: {
            openShape: 0,
            color: "#EAEAEA",
            shapeType: "bottom",
            width: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "%",
                    Tablet: "%",
                    Mobile: "%",
                },
            },
            height: {
                Desktop: "40",
                Tablet: "40",
                Mobile: "40",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
            flipShapeDivider: false,
            invertShapeDivider: true,
            front: false,
        },
        isStyle: true,
    },
    animation: {
        type: "object",
        default: {},
        isStyle: true,
    },
    innerWidthType: {
        type: "string",
        default: "boxed",
        isStyle: true,
    },
    innerWidth: {
        type: "number",
        default: 1200,
        isStyle: true,
    },
    columnGutter: {
        type: "object",
        default: {
            Desktop: "20",
            Tablet: "20",
            Mobile: "20",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    rowGutter: {
        type: "object",
        default: {
            Desktop: "20",
            Tablet: "20",
            Mobile: "20",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    rootMarginTop: {
        type: "object",
        default: {
            Desktop: "0",
            Tablet: "0",
            Mobile: "0",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    rootMarginBottom: {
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
    direction: {
        type: "object",
        default: {
            Desktop: "column",
            Tablet: "column",
            Mobile: "column",
        },
        isStyle: true,
    },
    alignItems: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
        isStyle: true,
    },
    justifyItems: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
        isStyle: true,
    },
    wrapItems: {
        type: "object",
        default: {
            Desktop: "nowrap",
            Tablet: "nowrap",
            Mobile: "nowrap",
        },
        isStyle: true,
    },
    alignContent: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    containerTag: {
        type: "string",
        default: "div",
    },
    blend: {
        type: "string",
        default: "",
    },
    overlayOpacity: {
        type: "number",
        isStyle: true,
    },
    overlayFilter: {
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
    hoverOverlayOpacity: {
        type: "number",
        isStyle: true,
    },
    hoverOverlayFilter: {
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
    transition: {
        type: "number",
        isStyle: true,
    },
    equalHeight: {
        type: "boolean",
        default: false,
    },
    equalHeightBlocks: {
        type: "array",
        default: [],
    },
    customSelectors: {
        type: "array",
        default: [],
    },
    equalHeightDevices: {
        type: "array",
        default: ["desktop", "tablet", "mobile"],
    },
};
const newAttributes_2_1_54 = {
    block_id: {
        type: "string",
    },
    align: {
        type: "string",
        default: "alignfull",
        isStyle: true,
    },
    columns: {
        type: "number",
        default: "",
    },
    variationSelected: {
        type: "boolean",
        default: false,
    },
    isBlockRootParent: {
        type: "boolean",
        default: false,
    },
    blockDescendants: {
        type: "array",
        default: [],
    },
    colWidth: {
        type: "object",
        default: {
            Desktop: 100,
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "%",
                Tablet: "%",
                Mobile: "%",
            },
        },
        isStyle: true,
    },
    padding: {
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
            link: true,
        },
        isStyle: true,
    },
    margin: {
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
    rowContainer: {
        type: "number",
        default: 0,
    },
    minHeight: {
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
    overflow: {
        type: "string",
        value: "default",
        isStyle: true,
    },
    backgroundOptions: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
            videoSource: "local",
            bgExternalVideo: "",
            videoURL: "",
            videoID: "",
            bgVideoFallbackID: "",
            bgVideoFallbackURL: "",
        },
        isStyle: true,
    },
    backgroundOverlay: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
        },
        isStyle: true,
    },
    backgroundOverlayHover: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
        },
        isStyle: true,
    },
    border: {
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
    borderHover: {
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
    boxShadow: {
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
    boxShadowHover: {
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

    shapeTop: {
        type: "object",
        default: {
            openShape: 0,
            color: "#EAEAEA",
            shapeType: "top",
            width: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "%",
                    Tablet: "%",
                    Mobile: "%",
                },
            },
            height: {
                Desktop: "40",
                Tablet: "40",
                Mobile: "40",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
            flipShapeDivider: false,
            invertShapeDivider: false,
            front: false,
        },
        isStyle: true,
    },
    shapeBottom: {
        type: "object",
        default: {
            openShape: 0,
            color: "#EAEAEA",
            shapeType: "bottom",
            width: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "%",
                    Tablet: "%",
                    Mobile: "%",
                },
            },
            height: {
                Desktop: "40",
                Tablet: "40",
                Mobile: "40",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
            flipShapeDivider: false,
            invertShapeDivider: true,
            front: false,
        },
        isStyle: true,
    },
    animation: {
        type: "object",
        default: {},
        isStyle: true,
    },
    innerWidthType: {
        type: "string",
        default: "boxed",
        isStyle: true,
    },
    innerWidth: {
        type: "number",
        default: 1200,
        isStyle: true,
    },
    columnGutter: {
        type: "object",
        default: {
            Desktop: "20",
            Tablet: "20",
            Mobile: "20",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    rowGutter: {
        type: "object",
        default: {
            Desktop: "20",
            Tablet: "20",
            Mobile: "20",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    rootMarginTop: {
        type: "object",
        default: {
            Desktop: "0",
            Tablet: "0",
            Mobile: "0",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    rootMarginBottom: {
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
    direction: {
        type: "object",
        default: {
            Desktop: "column",
            Tablet: "column",
            Mobile: "column",
        },
        isStyle: true,
    },
    alignItems: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
        isStyle: true,
    },
    justifyItems: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
        isStyle: true,
    },
    wrapItems: {
        type: "object",
        default: {
            Desktop: "nowrap",
            Tablet: "nowrap",
            Mobile: "nowrap",
        },
        isStyle: true,
    },
    alignContent: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    containerTag: {
        type: "string",
        default: "div",
    },
    blend: {
        type: "string",
        default: "",
    },
    overlayOpacity: {
        type: "number",
        isStyle: true,
    },
    overlayFilter: {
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
    hoverOverlayOpacity: {
        type: "number",
        isStyle: true,
    },
    hoverOverlayFilter: {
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
    transition: {
        type: "number",
        isStyle: true,
    },
    equalHeight: {
        type: "boolean",
        default: false,
    },
    equalHeightBlocks: {
        type: "array",
        default: [],
    },
    customSelectors: {
        type: "array",
        default: [],
    },
    equalHeightDevices: {
        type: "array",
        default: ["desktop", "tablet", "mobile"],
    },
};
const newAttributes_2_1_55 = {
    block_id: {
        type: "string",
    },
    align: {
        type: "string",
        default: "alignfull",
        isStyle: true,
    },
    columns: {
        type: "number",
        default: "",
    },
    variationSelected: {
        type: "boolean",
        default: false,
    },
    isBlockRootParent: {
        type: "boolean",
        default: false,
    },
    blockDescendants: {
        type: "array",
        default: [],
    },
    colWidth: {
        type: "object",
        default: {
            Desktop: 100,
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "%",
                Tablet: "%",
                Mobile: "%",
            },
        },
        isStyle: true,
    },
    padding: {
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
            link: true,
        },
        isStyle: true,
    },
    margin: {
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
    rowContainer: {
        type: "number",
        default: 0,
    },
    minHeight: {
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
    overflow: {
        type: "string",
        value: "default",
        isStyle: true,
    },
    backgroundOptions: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
            videoSource: "local",
            bgExternalVideo: "",
            videoURL: "",
            videoID: "",
            bgVideoFallbackID: "",
            bgVideoFallbackURL: "",
        },
        isStyle: true,
    },
    backgroundOverlay: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
        },
        isStyle: true,
    },
    backgroundOverlayHover: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
        },
        isStyle: true,
    },
    border: {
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
    borderHover: {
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
    boxShadow: {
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
    boxShadowHover: {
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
    shapeTop: {
        type: "object",
        default: {
            openShape: 0,
            color: "#EAEAEA",
            shapeType: "top",
            width: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "%",
                    Tablet: "%",
                    Mobile: "%",
                },
            },
            height: {
                Desktop: "40",
                Tablet: "40",
                Mobile: "40",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
            flipShapeDivider: false,
            invertShapeDivider: false,
            front: false,
        },
        isStyle: true,
    },
    shapeBottom: {
        type: "object",
        default: {
            openShape: 0,
            color: "#EAEAEA",
            shapeType: "bottom",
            width: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "%",
                    Tablet: "%",
                    Mobile: "%",
                },
            },
            height: {
                Desktop: "40",
                Tablet: "40",
                Mobile: "40",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
            flipShapeDivider: false,
            invertShapeDivider: true,
            front: false,
        },
        isStyle: true,
    },
    animation: {
        type: "object",
        default: {},
        isStyle: true,
    },
    innerWidthType: {
        type: "string",
        default: "boxed",
        isStyle: true,
    },
    innerWidth: {
        type: "number",
        default: 1200,
        isStyle: true,
    },
    columnGutter: {
        type: "object",
        default: {
            Desktop: "20",
            Tablet: "20",
            Mobile: "20",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    rowGutter: {
        type: "object",
        default: {
            Desktop: "20",
            Tablet: "20",
            Mobile: "20",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    rootMarginTop: {
        type: "object",
        default: {
            Desktop: "0",
            Tablet: "0",
            Mobile: "0",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    rootMarginBottom: {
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
    direction: {
        type: "object",
        default: {
            Desktop: "column",
            Tablet: "column",
            Mobile: "column",
        },
        isStyle: true,
    },
    alignItems: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
        isStyle: true,
    },
    justifyItems: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
        isStyle: true,
    },
    wrapItems: {
        type: "object",
        default: {
            Desktop: "nowrap",
            Tablet: "nowrap",
            Mobile: "nowrap",
        },
        isStyle: true,
    },
    alignContent: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    containerTag: {
        type: "string",
        default: "div",
    },
    blend: {
        type: "string",
        default: "",
    },
    overlayOpacity: {
        type: "number",
        default: 100,
        isStyle: true,
    },
    overlayFilter: {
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
    hoverOverlayOpacity: {
        type: "number",
        default: 100,
        isStyle: true,
    },
    hoverOverlayFilter: {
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
    transition: {
        type: "number",
        isStyle: true,
    },
    equalHeight: {
        type: "boolean",
        default: false,
    },
    equalHeightBlocks: {
        type: "array",
        default: [],
    },
    customSelectors: {
        type: "array",
        default: [],
    },
    equalHeightDevices: {
        type: "array",
        default: ["desktop", "tablet", "mobile"],
    },
};

const deprecatedAttributes_2_2_12 = {
    block_id: {
        type: "string",
    },
    align: {
        type: "string",
        default: "alignfull",
        isStyle: true,
    },
    columns: {
        type: "number",
        default: "",
    },
    variationSelected: {
        type: "boolean",
        default: false,
    },
    isBlockRootParent: {
        type: "boolean",
        default: false,
    },
    blockDescendants: {
        type: "array",
        default: [],
    },
    colWidth: {
        type: "object",
        default: {
            Desktop: 100,
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "%",
                Tablet: "%",
                Mobile: "%",
            },
        },
        isStyle: true,
    },
    padding: {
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
            link: true,
        },
        isStyle: true,
    },
    margin: {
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
    rowContainer: {
        type: "number",
        default: 0,
    },
    minHeight: {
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
    overflow: {
        type: "string",
        value: "default",
        isStyle: true,
    },
    backgroundOptions: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
            videoSource: "local",
            bgExternalVideo: "",
            videoURL: "",
            videoID: "",
            bgVideoFallbackID: "",
            bgVideoFallbackURL: "",
        },
        isStyle: true,
    },
    backgroundOverlay: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
        },
        isStyle: true,
    },
    backgroundOverlayHover: {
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
            gradientType: "linear",
            gradientAngle: "180",
            gradientPosition: "center center",
        },
        isStyle: true,
    },
    border: {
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
    borderHover: {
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
    boxShadow: {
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
    boxShadowHover: {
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
    shapeTop: {
        type: "object",
        default: {
            openShape: 0,
            color: "#EAEAEA",
            shapeType: "top",
            width: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "%",
                    Tablet: "%",
                    Mobile: "%",
                },
            },
            height: {
                Desktop: "40",
                Tablet: "40",
                Mobile: "40",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
            flipShapeDivider: false,
            invertShapeDivider: false,
            front: false,
        },
        isStyle: true,
    },
    shapeBottom: {
        type: "object",
        default: {
            openShape: 0,
            color: "#EAEAEA",
            shapeType: "bottom",
            width: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "%",
                    Tablet: "%",
                    Mobile: "%",
                },
            },
            height: {
                Desktop: "40",
                Tablet: "40",
                Mobile: "40",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
            flipShapeDivider: false,
            invertShapeDivider: true,
            front: false,
        },
        isStyle: true,
    },
    animation: {
        type: "object",
        default: {},
        isStyle: true,
    },
    innerWidthType: {
        type: "string",
        default: "boxed",
        isStyle: true,
    },
    innerWidth: {
        type: "number",
        default: 1200,
        isStyle: true,
    },
    columnGutter: {
        type: "object",
        default: {
            Desktop: "20",
            Tablet: "20",
            Mobile: "20",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    rowGutter: {
        type: "object",
        default: {
            Desktop: "20",
            Tablet: "20",
            Mobile: "20",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    rootMarginTop: {
        type: "object",
        default: {
            Desktop: "0",
            Tablet: "0",
            Mobile: "0",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    rootMarginBottom: {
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
    direction: {
        type: "object",
        default: {
            Desktop: "column",
            Tablet: "column",
            Mobile: "column",
        },
        isStyle: true,
    },
    alignItems: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
        isStyle: true,
    },
    justifyItems: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
        isStyle: true,
    },
    wrapItems: {
        type: "object",
        default: {
            Desktop: "nowrap",
            Tablet: "nowrap",
            Mobile: "nowrap",
        },
        isStyle: true,
    },
    alignContent: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    containerTag: {
        type: "string",
        default: "div",
    },
    blend: {
        type: "string",
        default: "",
    },
    overlayOpacity: {
        type: "number",
        default: 100,
        isStyle: true,
    },
    overlayFilter: {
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
    hoverOverlayOpacity: {
        type: "number",
        default: "",
        isStyle: true,
    },
    hoverOverlayFilter: {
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
    transition: {
        type: "number",
        isStyle: true,
    },
    equalHeight: {
        type: "boolean",
        default: false,
    },
    equalHeightBlocks: {
        type: "array",
        default: [],
    },
    customSelectors: {
        type: "array",
        default: [],
    },
    equalHeightDevices: {
        type: "array",
        default: ["desktop", "tablet", "mobile"],
    },
};

const deprecatedContent = [
    {
        attributes: deprecatedAttributes_2_2_12,
        isEligible: (attributes) => {
            return (
                attributes?.innerWidth &&
                typeof attributes?.innerWidth !== "object"
            );
        },
        migrate: (attributes) => {
            let newAttributes = {
                innerWidth: {
                    Desktop: attributes.innerWidth,
                    unit: "px",
                },
            };

            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
            const {
                attributes: {
                    block_id,
                    shapeTop,
                    shapeBottom,
                    align,
                    backgroundOptions,
                    isBlockRootParent,
                    containerTag,
                    overflow,
                },
                className,
            } = props;

            const CustomTag = `${containerTag}`;
            const topShapeClasses = clsx(
                "premium-shape-divider",
                "premium-top-shape",
                {
                    "premium-top-shape-flip":
                        shapeTop["flipShapeDivider"] === true,
                },
                { "premium-shape-above-content": shapeTop["front"] === true },
                {
                    "premium-shape__invert":
                        shapeTop["invertShapeDivider"] === true,
                },
            );
            const bottomShapeClasses = clsx(
                "premium-shape-divider",
                "premium-bottom-shape",
                {
                    "premium-shape-flip":
                        shapeBottom["flipShapeDivider"] === true,
                },
                {
                    "premium-shape-above-content":
                        shapeBottom["front"] === true,
                },
                {
                    "premium-shape__invert":
                        shapeBottom["invertShapeDivider"] === true,
                },
            );
            const blockProps = useBlockProps.save();

            const output = () => {
                return (
                    <Fragment>
                        {Object.entries(shapeTop).length > 1 &&
                            shapeTop.openShape == 1 &&
                            shapeTop.style && (
                                <div
                                    className={topShapeClasses}
                                    dangerouslySetInnerHTML={{
                                        __html: PremiumBlocksSettings.shapes[
                                            shapeTop.style
                                        ],
                                    }}
                                />
                            )}
                        {videoBackground(
                            backgroundOptions["backgroundType"],
                            backgroundOptions.videoSource,
                            backgroundOptions.videoURL,
                            backgroundOptions.bgExternalVideo,
                        )}
                        {Object.entries(shapeBottom).length > 1 &&
                            shapeBottom.openShape == 1 &&
                            shapeBottom.style && (
                                <div
                                    className={bottomShapeClasses}
                                    dangerouslySetInnerHTML={{
                                        __html: PremiumBlocksSettings.shapes[
                                            shapeBottom.style
                                        ],
                                    }}
                                />
                            )}

                        <div className="premium-container-inner-blocks-wrap">
                            <InnerBlocks.Content />
                        </div>
                    </Fragment>
                );
            };

            return (
                <CustomTag
                    id={blockProps.id}
                    className={clsx(
                        blockProps.className,
                        `premium-container-${block_id} `,
                        isBlockRootParent
                            ? `${align} premium-is-root-container`
                            : "",
                    )}
                    key={block_id}
                    style={filterJsCss({
                        overflow: overflow,
                    })}
                >
                    {props.attributes.pbgLinkSettings &&
                        props.attributes.pbgLinkSettings.enable && (
                            <Fragment>
                                <a
                                    href={
                                        typeof props.attributes.pbgLinkSettings
                                            .url == "string"
                                            ? props.attributes.pbgLinkSettings
                                                  .url
                                            : props.attributes.pbgLinkSettings
                                                  .url.url
                                    }
                                    className="premium__link__all"
                                    rel={`noopener noreferrer ${
                                        props.attributes.pbgLinkSettings
                                            .addNoFollow && "nofollow"
                                    }`}
                                    target={
                                        props.attributes.pbgLinkSettings.target
                                    }
                                    aria-label={"Container Link"}
                                ></a>
                                {output()}
                            </Fragment>
                        )}
                    {!props.attributes.pbgLinkSettings ||
                        (!props.attributes.pbgLinkSettings.enable && output())}
                </CustomTag>
            );
        },
    },
    {
        attributes: newAttributes_2_1_55,
        save: (props) => {
            const {
                attributes: {
                    block_id,
                    shapeTop,
                    shapeBottom,
                    align,
                    backgroundOptions,
                    isBlockRootParent,
                    containerTag,
                    overflow,
                },
                className,
            } = props;

            const CustomTag = `${containerTag}`;
            const topShapeClasses = clsx(
                "premium-shape-divider",
                "premium-top-shape",
                {
                    "premium-top-shape-flip":
                        shapeTop["flipShapeDivider"] === true,
                },
                { "premium-shape-above-content": shapeTop["front"] === true },
                {
                    "premium-shape__invert":
                        shapeTop["invertShapeDivider"] === true,
                },
            );
            const bottomShapeClasses = clsx(
                "premium-shape-divider",
                "premium-bottom-shape",
                {
                    "premium-shape-flip":
                        shapeBottom["flipShapeDivider"] === true,
                },
                {
                    "premium-shape-above-content":
                        shapeBottom["front"] === true,
                },
                {
                    "premium-shape__invert":
                        shapeBottom["invertShapeDivider"] === true,
                },
            );
            const blockProps = useBlockProps.save();

            const output = () => {
                return (
                    <Fragment>
                        {Object.entries(shapeTop).length > 1 &&
                            shapeTop.openShape == 1 &&
                            shapeTop.style && (
                                <div
                                    className={topShapeClasses}
                                    dangerouslySetInnerHTML={{
                                        __html: PremiumBlocksSettings.shapes[
                                            shapeTop.style
                                        ],
                                    }}
                                />
                            )}
                        {videoBackground(
                            backgroundOptions["backgroundType"],
                            backgroundOptions.videoSource,
                            backgroundOptions.videoURL,
                            backgroundOptions.bgExternalVideo,
                        )}
                        {Object.entries(shapeBottom).length > 1 &&
                            shapeBottom.openShape == 1 &&
                            shapeBottom.style && (
                                <div
                                    className={bottomShapeClasses}
                                    dangerouslySetInnerHTML={{
                                        __html: PremiumBlocksSettings.shapes[
                                            shapeBottom.style
                                        ],
                                    }}
                                />
                            )}

                        <div className="premium-container-inner-blocks-wrap">
                            <InnerBlocks.Content />
                        </div>
                    </Fragment>
                );
            };

            return (
                <CustomTag
                    id={blockProps.id}
                    className={clsx(
                        blockProps.className,
                        `premium-container-${block_id} `,
                        isBlockRootParent
                            ? `${align} premium-is-root-container`
                            : "",
                    )}
                    key={block_id}
                    style={filterJsCss({
                        overflow: overflow,
                    })}
                >
                    {props.attributes.pbgLinkSettings &&
                        props.attributes.pbgLinkSettings.enable && (
                            <Fragment>
                                <a
                                    href={props.attributes.pbgLinkSettings.url}
                                    className="premium__link__all"
                                    rel={`noopener noreferrer ${
                                        props.attributes.pbgLinkSettings
                                            .addNoFollow && "nofollow"
                                    }`}
                                    target={
                                        props.attributes.pbgLinkSettings.target
                                    }
                                    aria-label={"Container Link"}
                                ></a>
                                {output()}
                            </Fragment>
                        )}
                    {!props.attributes.pbgLinkSettings ||
                        (!props.attributes.pbgLinkSettings.enable && output())}
                </CustomTag>
            );
        },
    },
    {
        attributes: newAttributes_2_1_54,
        save: (props) => {
            const {
                attributes: {
                    block_id,
                    shapeTop,
                    shapeBottom,
                    align,
                    backgroundOptions,
                    isBlockRootParent,
                    containerTag,
                    overflow,
                },
                className,
            } = props;

            const CustomTag = `${containerTag}`;
            const topShapeClasses = clsx(
                "premium-shape-divider",
                "premium-top-shape",
                {
                    "premium-top-shape-flip":
                        shapeTop["flipShapeDivider"] === true,
                },
                { "premium-shape-above-content": shapeTop["front"] === true },
                {
                    "premium-shape__invert":
                        shapeTop["invertShapeDivider"] === true,
                },
            );
            const bottomShapeClasses = clsx(
                "premium-shape-divider",
                "premium-bottom-shape",
                {
                    "premium-shape-flip":
                        shapeBottom["flipShapeDivider"] === true,
                },
                {
                    "premium-shape-above-content":
                        shapeBottom["front"] === true,
                },
                {
                    "premium-shape__invert":
                        shapeBottom["invertShapeDivider"] === true,
                },
            );
            const blockProps = useBlockProps.save();

            const output = () => {
                return (
                    <Fragment>
                        {Object.entries(shapeTop).length > 1 &&
                            shapeTop.openShape == 1 &&
                            shapeTop.style && (
                                <div
                                    className={topShapeClasses}
                                    dangerouslySetInnerHTML={{
                                        __html: PremiumBlocksSettings.shapes[
                                            shapeTop.style
                                        ],
                                    }}
                                />
                            )}
                        {videoBackground(
                            backgroundOptions["backgroundType"],
                            backgroundOptions.videoSource,
                            backgroundOptions.videoURL,
                            backgroundOptions.bgExternalVideo,
                        )}
                        {Object.entries(shapeBottom).length > 1 &&
                            shapeBottom.openShape == 1 &&
                            shapeBottom.style && (
                                <div
                                    className={bottomShapeClasses}
                                    dangerouslySetInnerHTML={{
                                        __html: PremiumBlocksSettings.shapes[
                                            shapeBottom.style
                                        ],
                                    }}
                                />
                            )}

                        <div className="premium-container-inner-blocks-wrap">
                            <InnerBlocks.Content />
                        </div>
                    </Fragment>
                );
            };

            return (
                <CustomTag
                    id={blockProps.id}
                    className={clsx(
                        blockProps.className,
                        `premium-container-${block_id} `,
                        isBlockRootParent
                            ? `${align} premium-is-root-container`
                            : "",
                    )}
                    key={block_id}
                    style={filterJsCss({
                        overflow: overflow,
                    })}
                >
                    {props.attributes.pbgLinkSettings &&
                        props.attributes.pbgLinkSettings.enable && (
                            <Fragment>
                                <a
                                    href={props.attributes.pbgLinkSettings.url}
                                    className="premium__link__all"
                                    rel={`noopener noreferrer ${
                                        props.attributes.pbgLinkSettings
                                            .addNoFollow && "nofollow"
                                    }`}
                                    target={
                                        props.attributes.pbgLinkSettings.target
                                    }
                                    aria-label={"Container Link"}
                                ></a>
                                {output()}
                            </Fragment>
                        )}
                    {!props.attributes.pbgLinkSettings ||
                        (!props.attributes.pbgLinkSettings.enable && output())}
                </CustomTag>
            );
        },
    },
    {
        attributes: newAttributes_2_1_54,
        save: (props) => {
            const {
                attributes: {
                    block_id,
                    shapeTop,
                    shapeBottom,
                    align,
                    backgroundOptions,
                    isBlockRootParent,
                    containerTag,
                    overflow,
                },
                className,
            } = props;

            const CustomTag = `${containerTag}`;
            const topShapeClasses = clsx(
                "premium-shape-divider",
                "premium-top-shape",
                {
                    "premium-top-shape-flip":
                        shapeTop["flipShapeDivider"] === true,
                },
                { "premium-shape-above-content": shapeTop["front"] === true },
                {
                    "premium-shape__invert":
                        shapeTop["invertShapeDivider"] === true,
                },
            );
            const bottomShapeClasses = clsx(
                "premium-shape-divider",
                "premium-bottom-shape",
                {
                    "premium-shape-flip":
                        shapeBottom["flipShapeDivider"] === true,
                },
                {
                    "premium-shape-above-content":
                        shapeBottom["front"] === true,
                },
                {
                    "premium-shape__invert":
                        shapeBottom["invertShapeDivider"] === true,
                },
            );
            const blockProps = useBlockProps.save();

            const output = () => {
                return (
                    <Fragment>
                        {Object.entries(shapeTop).length > 1 &&
                            shapeTop.openShape == 1 &&
                            shapeTop.style && (
                                <div
                                    className={topShapeClasses}
                                    dangerouslySetInnerHTML={{
                                        __html: PremiumBlocksSettings.shapes[
                                            shapeTop.style
                                        ],
                                    }}
                                />
                            )}
                        {videoBackground(
                            backgroundOptions["backgroundType"],
                            backgroundOptions.videoSource,
                            backgroundOptions.videoURL,
                            backgroundOptions.bgExternalVideo,
                        )}
                        {Object.entries(shapeBottom).length > 1 &&
                            shapeBottom.openShape == 1 &&
                            shapeBottom.style && (
                                <div
                                    className={bottomShapeClasses}
                                    dangerouslySetInnerHTML={{
                                        __html: PremiumBlocksSettings.shapes[
                                            shapeBottom.style
                                        ],
                                    }}
                                />
                            )}

                        <div className="premium-container-inner-blocks-wrap">
                            <InnerBlocks.Content />
                        </div>
                    </Fragment>
                );
            };

            return (
                <CustomTag
                    id={blockProps.id}
                    className={clsx(
                        blockProps.className,
                        `premium-container-${block_id} `,
                        isBlockRootParent
                            ? `${align} premium-is-root-container`
                            : "",
                    )}
                    key={block_id}
                    style={filterJsCss({
                        overflow: overflow,
                    })}
                >
                    {props.attributes.pbgLinkSettings &&
                        props.attributes.pbgLinkSettings.enable && (
                            <Fragment>
                                <a
                                    href={
                                        props.attributes.pbgLinkSettings.url.url
                                    }
                                    className="premium__link__all"
                                    rel="noopener noreferrer"
                                    target={
                                        props.attributes.pbgLinkSettings.target
                                    }
                                    aria-label={"Container Link"}
                                ></a>
                                {output()}
                            </Fragment>
                        )}
                    {!props.attributes.pbgLinkSettings ||
                        (!props.attributes.pbgLinkSettings.enable && output())}
                </CustomTag>
            );
        },
    },
    {
        attributes: attributes_2_1_23,
        save: (props) => {
            const {
                attributes: {
                    block_id,
                    shapeTop,
                    shapeBottom,
                    align,
                    backgroundOptions,
                    isBlockRootParent,
                    containerTag,
                    overflow,
                },
                className,
            } = props;

            const CustomTag = `${containerTag}`;
            const topShapeClasses = clsx(
                "premium-shape-divider",
                "premium-top-shape",
                {
                    "premium-top-shape-flip":
                        shapeTop["flipShapeDivider"] === true,
                },
                { "premium-shape-above-content": shapeTop["front"] === true },
                {
                    "premium-shape__invert":
                        shapeTop["invertShapeDivider"] === true,
                },
            );
            const bottomShapeClasses = clsx(
                "premium-shape-divider",
                "premium-bottom-shape",
                {
                    "premium-shape-flip":
                        shapeBottom["flipShapeDivider"] === true,
                },
                {
                    "premium-shape-above-content":
                        shapeBottom["front"] === true,
                },
                {
                    "premium-shape__invert":
                        shapeBottom["invertShapeDivider"] === true,
                },
            );
            const blockProps = useBlockProps.save();

            const output = () => {
                return (
                    <Fragment>
                        {Object.entries(shapeTop).length > 1 &&
                            shapeTop.openShape == 1 &&
                            shapeTop.style && (
                                <div
                                    className={topShapeClasses}
                                    dangerouslySetInnerHTML={{
                                        __html: PremiumBlocksSettings.shapes[
                                            shapeTop.style
                                        ],
                                    }}
                                />
                            )}
                        {videoBackground(
                            backgroundOptions["backgroundType"],
                            backgroundOptions.videoSource,
                            backgroundOptions.videoURL,
                            backgroundOptions.bgExternalVideo,
                        )}
                        {Object.entries(shapeBottom).length > 1 &&
                            shapeBottom.openShape == 1 &&
                            shapeBottom.style && (
                                <div
                                    className={bottomShapeClasses}
                                    dangerouslySetInnerHTML={{
                                        __html: PremiumBlocksSettings.shapes[
                                            shapeBottom.style
                                        ],
                                    }}
                                />
                            )}

                        <div className="premium-container-inner-blocks-wrap">
                            <InnerBlocks.Content />
                        </div>
                    </Fragment>
                );
            };

            return (
                <CustomTag
                    id={blockProps.id}
                    className={clsx(
                        blockProps.className,
                        `premium-block-${block_id} `,
                        className,
                        isBlockRootParent
                            ? `${align} premium-is-root-container`
                            : "",
                    )}
                    key={block_id}
                    style={filterJsCss({
                        overflow: overflow,
                    })}
                >
                    {props.attributes.pbgLinkSettings &&
                        props.attributes.pbgLinkSettings.enable && (
                            <Fragment>
                                <a
                                    href={
                                        props.attributes.pbgLinkSettings.url.url
                                    }
                                    className="premium__link__all"
                                    rel="noopener noreferrer"
                                    target={
                                        props.attributes.pbgLinkSettings.target
                                    }
                                    aria-label={"Container Link"}
                                ></a>
                                {output()}
                            </Fragment>
                        )}
                    {!props.attributes.pbgLinkSettings ||
                        (!props.attributes.pbgLinkSettings.enable && output())}
                </CustomTag>
            );
        },
    },
    {
        attributes: attributes_2_1_20,
        save: (props) => {
            const {
                attributes: {
                    block_id,
                    shapeTop,
                    shapeBottom,
                    align,
                    backgroundOptions,
                    isBlockRootParent,
                    containerTag,
                    overflow,
                },
                className,
            } = props;

            const CustomTag = `${containerTag}`;
            const topShapeClasses = clsx(
                "premium-shape-divider",
                "premium-top-shape",
                {
                    "premium-top-shape-flip":
                        shapeTop["flipShapeDivider"] === true,
                },
                { "premium-shape-above-content": shapeTop["front"] === true },
                {
                    "premium-shape__invert":
                        shapeTop["invertShapeDivider"] === true,
                },
            );
            const bottomShapeClasses = clsx(
                "premium-shape-divider",
                "premium-bottom-shape",
                {
                    "premium-shape-flip":
                        shapeBottom["flipShapeDivider"] === true,
                },
                {
                    "premium-shape-above-content":
                        shapeBottom["front"] === true,
                },
                {
                    "premium-shape__invert":
                        shapeBottom["invertShapeDivider"] === true,
                },
            );
            const blockProps = useBlockProps.save();

            const output = () => {
                return (
                    <Fragment>
                        {Object.entries(shapeTop).length > 1 &&
                            shapeTop.openShape == 1 &&
                            shapeTop.style && (
                                <div
                                    className={topShapeClasses}
                                    dangerouslySetInnerHTML={{
                                        __html: PremiumBlocksSettings.shapes[
                                            shapeTop.style
                                        ],
                                    }}
                                />
                            )}
                        {videoBackground(
                            backgroundOptions["backgroundType"],
                            backgroundOptions.videoSource,
                            backgroundOptions.videoURL,
                            backgroundOptions.bgExternalVideo,
                        )}
                        {Object.entries(shapeBottom).length > 1 &&
                            shapeBottom.openShape == 1 &&
                            shapeBottom.style && (
                                <div
                                    className={bottomShapeClasses}
                                    dangerouslySetInnerHTML={{
                                        __html: PremiumBlocksSettings.shapes[
                                            shapeBottom.style
                                        ],
                                    }}
                                />
                            )}

                        <div className={`premium-row__block_overlay`}></div>

                        <div className="premium-container-inner-blocks-wrap">
                            <InnerBlocks.Content />
                        </div>
                    </Fragment>
                );
            };

            return (
                <CustomTag
                    id={blockProps.id}
                    className={clsx(
                        blockProps.className,
                        "wp-block-premium-container",
                        `premium-block-${block_id} `,
                        `premium-blocks-${block_id} `,
                        className,
                        isBlockRootParent
                            ? `${align} premium-is-root-container`
                            : "",
                    )}
                    key={block_id}
                    style={filterJsCss({
                        overflow: overflow,
                    })}
                >
                    {props.attributes.pbgLinkSettings &&
                        props.attributes.pbgLinkSettings.enable && (
                            <Fragment>
                                <a
                                    href={
                                        props.attributes.pbgLinkSettings.url.url
                                    }
                                    className="premium__link__all"
                                    rel="noopener noreferrer"
                                    target={
                                        props.attributes.pbgLinkSettings.target
                                    }
                                    aria-label={"Container Link"}
                                ></a>
                                {output()}
                            </Fragment>
                        )}
                    {!props.attributes.pbgLinkSettings ||
                        (!props.attributes.pbgLinkSettings.enable && output())}
                </CustomTag>
            );
        },
    },
    {
        attributes: attributes_2_1_20,
        save: (props) => {
            const {
                attributes: {
                    block_id,
                    shapeTop,
                    shapeBottom,
                    align,
                    backgroundOptions,
                    isBlockRootParent,
                    containerTag,
                    overflow,
                },
                className,
            } = props;

            const CustomTag = `${containerTag}`;
            const topShapeClasses = clsx(
                "premium-shape-divider",
                "premium-top-shape",
                {
                    "premium-top-shape-flip":
                        shapeTop["flipShapeDivider"] === true,
                },
                { "premium-shape-above-content": shapeTop["front"] === true },
                {
                    "premium-shape__invert":
                        shapeTop["invertShapeDivider"] === true,
                },
            );
            const bottomShapeClasses = clsx(
                "premium-shape-divider",
                "premium-bottom-shape",
                {
                    "premium-shape-flip":
                        shapeBottom["flipShapeDivider"] === true,
                },
                {
                    "premium-shape-above-content":
                        shapeBottom["front"] === true,
                },
                {
                    "premium-shape__invert":
                        shapeBottom["invertShapeDivider"] === true,
                },
            );
            const blockProps = useBlockProps.save();
            return (
                <CustomTag
                    id={blockProps.id}
                    className={clsx(
                        blockProps.className,
                        "wp-block-premium-container",
                        `premium-block-${block_id} `,
                        `premium-blocks-${block_id} `,
                        className,
                        isBlockRootParent
                            ? `${align} premium-is-root-container`
                            : "",
                    )}
                    key={block_id}
                    style={filterJsCss({
                        overflow: overflow,
                    })}
                >
                    {Object.entries(shapeTop).length > 1 &&
                        shapeTop.openShape == 1 &&
                        shapeTop.style && (
                            <div
                                className={topShapeClasses}
                                dangerouslySetInnerHTML={{
                                    __html: PremiumBlocksSettings.shapes[
                                        shapeTop.style
                                    ],
                                }}
                            />
                        )}
                    {videoBackground(
                        backgroundOptions["backgroundType"],
                        backgroundOptions.videoSource,
                        backgroundOptions.videoURL,
                        backgroundOptions.bgExternalVideo,
                    )}
                    {Object.entries(shapeBottom).length > 1 &&
                        shapeBottom.openShape == 1 &&
                        shapeBottom.style && (
                            <div
                                className={bottomShapeClasses}
                                dangerouslySetInnerHTML={{
                                    __html: PremiumBlocksSettings.shapes[
                                        shapeBottom.style
                                    ],
                                }}
                            />
                        )}
                    <div className={`premium-row__block_overlay`}></div>
                    <div className="premium-container-inner-blocks-wrap">
                        <InnerBlocks.Content />
                    </div>
                </CustomTag>
            );
        },
    },
    {
        attributes: Object.assign(new_attributes, newAttributes_2_1_11),
        save: (props) => {
            const {
                attributes: {
                    block_id,
                    shapeTop,
                    shapeBottom,
                    align,
                    border,
                    //animation
                    animation,
                    //global
                    backgroundOptions,
                    isBlockRootParent,
                    containerTag,
                    overflow,
                },
                className,
            } = props;

            const CustomTag = `${containerTag}`;
            const topShapeClasses = clsx(
                "premium-shape-divider",
                "premium-top-shape",
                {
                    "premium-top-shape-flip":
                        shapeTop["flipShapeDivider"] === true,
                },
                { "premium-shape-above-content": shapeTop["front"] === true },
                {
                    "premium-shape__invert":
                        shapeTop["invertShapeDivider"] === true,
                },
            );
            const bottomShapeClasses = clsx(
                "premium-shape-divider",
                "premium-bottom-shape",
                {
                    "premium-shape-flip":
                        shapeBottom["flipShapeDivider"] === true,
                },
                {
                    "premium-shape-above-content":
                        shapeBottom["front"] === true,
                },
                {
                    "premium-shape__invert":
                        shapeBottom["invertShapeDivider"] === true,
                },
            );
            const blockProps = useBlockProps.save();
            return (
                <CustomTag
                    id={blockProps.id}
                    className={clsx(
                        blockProps.className,
                        "wp-block-premium-container",
                        `premium-block-${block_id} `,
                        `premium-blocks-${block_id} `,
                        className,
                        isBlockRootParent
                            ? `${align} premium-is-root-container`
                            : "",
                    )}
                    key={block_id}
                    style={filterJsCss({
                        overflow: overflow,
                        borderStyle: border["borderType"],
                        borderColor: border["borderColor"],
                    })}
                    {...animationAttr(animation)}
                >
                    {Object.entries(shapeTop).length > 1 &&
                        shapeTop.openShape == 1 &&
                        shapeTop.style && (
                            <div
                                className={topShapeClasses}
                                dangerouslySetInnerHTML={{
                                    __html: PremiumBlocksSettings.shapes[
                                        shapeTop.style
                                    ],
                                }}
                            />
                        )}
                    {videoBackground(
                        backgroundOptions["backgroundType"],
                        backgroundOptions.videoSource,
                        backgroundOptions.videoURL,
                        backgroundOptions.bgExternalVideo,
                    )}
                    {Object.entries(shapeBottom).length > 1 &&
                        shapeBottom.openShape == 1 &&
                        shapeBottom.style && (
                            <div
                                className={bottomShapeClasses}
                                dangerouslySetInnerHTML={{
                                    __html: PremiumBlocksSettings.shapes[
                                        shapeBottom.style
                                    ],
                                }}
                            />
                        )}
                    <div className={`premium-row__block_overlay`}></div>
                    <div className="premium-container-inner-blocks-wrap">
                        <InnerBlocks.Content />
                    </div>
                </CustomTag>
            );
        },
    },
    {
        attributes: new_attributes,
        isEligible: (attributes) => {
            return (
                attributes?.columnGutter?.Desktop !== 0 ||
                attributes?.rowGutter?.Desktop !== 0
            );
        },
        migrate: (attributes) => {
            let newAttributes = {
                columnGutter: {
                    Desktop: attributes?.columnGutter?.Desktop,
                    Tablet: attributes?.columnGutter?.Tablet,
                    Mobile: attributes?.columnGutter?.Mobile,
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                rowGutter: {
                    Desktop: attributes?.rowGutter?.Desktop,
                    Tablet: attributes?.rowGutter?.Tablet,
                    Mobile: attributes?.rowGutter?.Mobile,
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
            const {
                attributes: {
                    block_id,
                    shapeTop,
                    shapeBottom,
                    align,
                    border,
                    //animation
                    animation,
                    //global
                    backgroundOptions,
                    boxShadow,
                    isBlockRootParent,
                    containerTag,
                    overflow,
                },
                className,
            } = props;

            const CustomTag = `${containerTag}`;
            const topShapeClasses = clsx(
                "premium-shape-divider",
                "premium-top-shape",
                {
                    "premium-top-shape-flip":
                        shapeTop["flipShapeDivider"] === true,
                },
                { "premium-shape-above-content": shapeTop["front"] === true },
                {
                    "premium-shape__invert":
                        shapeTop["invertShapeDivider"] === true,
                },
            );
            const bottomShapeClasses = clsx(
                "premium-shape-divider",
                "premium-bottom-shape",
                {
                    "premium-shape-flip":
                        shapeBottom["flipShapeDivider"] === true,
                },
                {
                    "premium-shape-above-content":
                        shapeBottom["front"] === true,
                },
                {
                    "premium-shape__invert":
                        shapeBottom["invertShapeDivider"] === true,
                },
            );
            const blockProps = useBlockProps.save();
            return (
                <CustomTag
                    id={blockProps.id}
                    className={clsx(
                        blockProps.className,
                        "wp-block-premium-container",
                        `premium-block-${block_id} `,
                        `premium-blocks-${block_id} `,
                        className,
                        isBlockRootParent
                            ? `${align} premium-is-root-container`
                            : "",
                    )}
                    key={block_id}
                    style={filterJsCss({
                        boxShadow: `${boxShadow.horizontal || 0}px ${
                            boxShadow.vertical || 0
                        }px ${boxShadow.blur || 0}px ${boxShadow.color} ${
                            boxShadow.position
                        } `,
                        overflow: overflow,
                        borderStyle: border["borderType"],
                        borderColor: border["borderColor"],
                    })}
                    {...animationAttr(animation)}
                >
                    {Object.entries(shapeTop).length > 1 &&
                        shapeTop.openShape == 1 &&
                        shapeTop.style && (
                            <div
                                className={topShapeClasses}
                                dangerouslySetInnerHTML={{
                                    __html: PremiumBlocksSettings.shapes[
                                        shapeTop.style
                                    ],
                                }}
                            />
                        )}
                    {videoBackground(
                        backgroundOptions["backgroundType"],
                        backgroundOptions.videoSource,
                        backgroundOptions.videoURL,
                        backgroundOptions.bgExternalVideo,
                    )}
                    {Object.entries(shapeBottom).length > 1 &&
                        shapeBottom.openShape == 1 &&
                        shapeBottom.style && (
                            <div
                                className={bottomShapeClasses}
                                dangerouslySetInnerHTML={{
                                    __html: PremiumBlocksSettings.shapes[
                                        shapeBottom.style
                                    ],
                                }}
                            />
                        )}
                    <div className={`premium-row__block_overlay`}></div>
                    <div className="premium-container-inner-blocks-wrap">
                        <InnerBlocks.Content />
                    </div>
                </CustomTag>
            );
        },
    },
    {
        attributes: attributes_2_0,
        isEligible: (attributes) => {
            return (
                typeof attributes?.colWidth?.unit?.Desktop === "undefined" ||
                typeof attributes?.colWidth?.unit?.Desktop !== "object" ||
                typeof attributes?.padding?.unit !== "object" ||
                typeof attributes?.margin?.unit !== "object" ||
                typeof attributes?.columnGutter?.unit !== "object" ||
                typeof attributes?.rowGutter?.unit !== "object" ||
                typeof attributes?.minHeight?.unit !== "object" ||
                typeof attributes?.shapeTop?.width?.unit !== "object" ||
                typeof attributes?.shapeTop?.height?.unit !== "object" ||
                typeof attributes?.shapeBottom?.width?.unit !== "object" ||
                typeof attributes?.shapeBottom?.height?.unit !== "object"
            );
        },
        migrate: (attributes) => {
            let newAttributes = {
                colWidth: {
                    Desktop: attributes?.colWidth?.Desktop,
                    Tablet: attributes?.colWidth?.Tablet,
                    Mobile: attributes?.colWidth?.Mobile,
                    unit: {
                        Desktop: "%",
                        Tablet: "%",
                        Mobile: "%",
                    },
                },
                padding: {
                    Desktop: {
                        top: attributes?.padding?.Desktop?.top,
                        right: attributes?.padding?.Desktop?.right,
                        bottom: attributes?.padding?.Desktop?.bottom,
                        left: attributes?.padding?.Desktop?.left,
                    },
                    Tablet: {
                        top: attributes?.padding?.Tablet?.top,
                        right: attributes?.padding?.Tablet?.right,
                        bottom: attributes?.padding?.Tablet?.bottom,
                        left: attributes?.padding?.Tablet?.left,
                    },
                    Mobile: {
                        top: attributes?.padding?.Mobile?.top,
                        right: attributes?.padding?.Mobile?.right,
                        bottom: attributes?.padding?.Mobile?.bottom,
                        left: attributes?.padding?.Mobile?.left,
                    },
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                margin: {
                    Desktop: {
                        top: attributes?.margin?.Desktop?.top,
                        right: attributes?.margin?.Desktop?.right,
                        bottom: attributes?.margin?.Desktop?.bottom,
                        left: attributes?.margin?.Desktop?.left,
                    },
                    Tablet: {
                        top: attributes?.margin?.Tablet?.top,
                        right: attributes?.margin?.Tablet?.right,
                        bottom: attributes?.margin?.Tablet?.bottom,
                        left: attributes?.margin?.Tablet?.left,
                    },
                    Mobile: {
                        top: attributes?.margin?.Mobile?.top,
                        right: attributes?.margin?.Mobile?.right,
                        bottom: attributes?.margin?.Mobile?.bottom,
                        left: attributes?.margin?.Mobile?.left,
                    },
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                minHeight: {
                    Desktop: attributes?.minHeight?.Desktop,
                    Tablet: attributes?.minHeight?.Tablet,
                    Mobile: attributes?.minHeight?.Mobile,
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                columnGutter: {
                    Desktop: attributes?.columnGutter?.Desktop,
                    Tablet: attributes?.columnGutter?.Tablet,
                    Mobile: attributes?.columnGutter?.Mobile,
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                rowGutter: {
                    Desktop: attributes?.rowGutter?.Desktop,
                    Tablet: attributes?.rowGutter?.Tablet,
                    Mobile: attributes?.rowGutter?.Mobile,
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                shapeTop: {
                    openShape: 0,
                    color: "#EAEAEA",
                    shapeType: "top",
                    width: {
                        Desktop: attributes?.shapeTop?.width?.Desktop,
                        Tablet: attributes?.shapeTop?.width?.Tablet,
                        Mobile: attributes?.shapeTop?.width?.Mobile,
                        unit: {
                            Desktop: "%",
                            Tablet: "%",
                            Mobile: "%",
                        },
                    },
                    height: {
                        Desktop: attributes?.shapeTop?.height?.Desktop,
                        Tablet: attributes?.shapeTop?.height?.Tablet,
                        Mobile: attributes?.shapeTop?.height?.Mobile,
                        unit: {
                            Desktop: "px",
                            Tablet: "px",
                            Mobile: "px",
                        },
                    },
                    flipShapeDivider: false,
                    invertShapeDivider: false,
                    front: false,
                },
                shapeBottom: {
                    openShape: 0,
                    color: "#EAEAEA",
                    shapeType: "bottom",
                    width: {
                        Desktop: attributes?.shapeBottom?.width?.Desktop,
                        Tablet: attributes?.shapeBottom?.width?.Tablet,
                        Mobile: attributes?.shapeBottom?.width?.Mobile,
                        unit: {
                            Desktop: "%",
                            Tablet: "%",
                            Mobile: "%",
                        },
                    },
                    height: {
                        Desktop: attributes?.shapeBottom?.height?.Desktop,
                        Tablet: attributes?.shapeBottom?.height?.Tablet,
                        Mobile: attributes?.shapeBottom?.height?.Mobile,
                        unit: {
                            Desktop: "px",
                            Tablet: "px",
                            Mobile: "px",
                        },
                    },
                    flipShapeDivider: false,
                    invertShapeDivider: true,
                    front: false,
                },
            };
            return Object.assign(attributes, newAttributes);
        },

        save: (props) => {
            const {
                attributes: {
                    block_id,
                    shapeTop,
                    shapeBottom,
                    align,
                    border,
                    //animation
                    animation,
                    //global
                    backgroundOptions,
                    boxShadow,
                    isBlockRootParent,
                    containerTag,
                    overflow,
                },
            } = props;

            const CustomTag = `${containerTag}`;
            const topShapeClasses = clsx(
                "premium-shape-divider",
                "premium-top-shape",
                {
                    "premium-top-shape-flip":
                        shapeTop["flipShapeDivider"] === true,
                },
                { "premium-shape-above-content": shapeTop["front"] === true },
                {
                    "premium-shape__invert":
                        shapeTop["invertShapeDivider"] === true,
                },
            );
            const bottomShapeClasses = clsx(
                "premium-shape-divider",
                "premium-bottom-shape",
                {
                    "premium-shape-flip":
                        shapeBottom["flipShapeDivider"] === true,
                },
                {
                    "premium-shape-above-content":
                        shapeBottom["front"] === true,
                },
                {
                    "premium-shape__invert":
                        shapeBottom["invertShapeDivider"] === true,
                },
            );
            const blockProps = useBlockProps.save();
            return (
                <CustomTag
                    id={blockProps.id}
                    className={clsx(
                        blockProps.className,
                        "wp-block-premium-container",
                        `premium-block-${block_id} `,
                        `premium-blocks-${block_id} `,
                        isBlockRootParent
                            ? `${align} premium-is-root-container`
                            : "",
                    )}
                    key={block_id}
                    style={filterJsCss({
                        boxShadow: `${boxShadow.horizontal || 0}px ${
                            boxShadow.vertical || 0
                        }px ${boxShadow.blur || 0}px ${boxShadow.color} ${
                            boxShadow.position
                        } `,
                        overflow: overflow,
                        borderStyle: border["borderType"],
                        borderColor: border["borderColor"],
                    })}
                    {...animationAttr(animation)}
                >
                    {Object.entries(shapeTop).length > 1 &&
                        shapeTop.openShape == 1 &&
                        shapeTop.style && (
                            <div
                                className={topShapeClasses}
                                dangerouslySetInnerHTML={{
                                    __html: PremiumBlocksSettings.shapes[
                                        shapeTop.style
                                    ],
                                }}
                            />
                        )}
                    {videoBackground(
                        backgroundOptions["backgroundType"],
                        backgroundOptions.videoSource,
                        backgroundOptions.videoURL,
                        backgroundOptions.bgExternalVideo,
                    )}
                    {Object.entries(shapeBottom).length > 1 &&
                        shapeBottom.openShape == 1 &&
                        shapeBottom.style && (
                            <div
                                className={bottomShapeClasses}
                                dangerouslySetInnerHTML={{
                                    __html: PremiumBlocksSettings.shapes[
                                        shapeBottom.style
                                    ],
                                }}
                            />
                        )}
                    <div className={`premium-row__block_overlay`}></div>
                    <div className="premium-container-inner-blocks-wrap">
                        <InnerBlocks.Content />
                    </div>
                </CustomTag>
            );
        },
    },
];
export default deprecatedContent;
