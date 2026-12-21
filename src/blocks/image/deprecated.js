/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * Wordpress dependencies
 */
import { RichText, useBlockProps } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import { DefaultImage } from "@pbg/components";
import json from "./block.json";

const attributes_2_0 = {
    blockId: {
        type: "string",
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
    ImgId: {
        type: "string",
    },
    ImgUrl: {
        type: "string",
    },
    imgTagHeight: {
        type: "number",
        default: 0,
    },
    imgTagWidth: {
        type: "number",
        default: 0,
    },
    imageFilter: {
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
    imageBorder: {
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
    imgHeight: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
            unit: "px",
        },
        isStyle: true,
    },
    imgWidth: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
            unit: "px",
        },
        isStyle: true,
    },
    hoverEffect: {
        type: "string",
        default: "none",
        isStyle: true,
    },
    alt: {
        type: "string",
        source: "attribute",
        selector: "img",
        attribute: "alt",
        default: "",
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
};

const attributes_2_1_4 = {
    blockId: {
        type: "string",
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
    ImgId: {
        type: "string",
    },
    ImgUrl: {
        type: "string",
    },
    imgTagHeight: {
        type: "number",
        default: 0,
    },
    imgTagWidth: {
        type: "number",
        default: 0,
    },
    imageFilter: {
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
    imageBorder: {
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
    imgWidth: {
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
    hoverEffect: {
        type: "string",
        default: "none",
        isStyle: true,
    },
    alt: {
        type: "string",
        source: "attribute",
        selector: "img",
        attribute: "alt",
        default: "",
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
};

let new_attributes_2_1_4 = {
    enableCaption: {
        type: "boolean",
        default: false,
    },
    captionTypography: {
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
    captionColor: {
        type: "string",
        default: "",
    },
    captionPadding: {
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
    captionMargin: {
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
    captionAlign: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
    },
};

const new_attributes_2_1_10 = {
    blockId: {
        type: "string",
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
    url: {
        type: "string",
        source: "attribute",
        selector: "img",
        attribute: "src",
        role: "content",
    },
    urlTablet: {
        type: "string",
        default: "",
    },
    urlMobile: {
        type: "string",
        default: "",
    },
    alt: {
        type: "string",
        source: "attribute",
        selector: "img",
        attribute: "alt",
        default: "",
        role: "content",
    },
    caption: {
        type: "string",
        source: "html",
        selector: "figcaption",
        role: "content",
    },
    title: {
        type: "string",
        source: "attribute",
        selector: "img",
        attribute: "title",
        role: "content",
    },
    href: {
        type: "string",
        source: "attribute",
        selector: "figure > a",
        attribute: "href",
        role: "content",
    },
    rel: {
        type: "string",
        source: "attribute",
        selector: "figure > a",
        attribute: "rel",
    },
    linkClass: {
        type: "string",
        source: "attribute",
        selector: "figure > a",
        attribute: "class",
    },

    maskShape: {
        type: "string",
        default: "none",
    },
    maskCustomShape: {
        type: "object",
        default: {
            url: "",
            alt: "mask shape",
        },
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
    maskSize: {
        type: "string",
        default: "contain",
    },
    maskPosition: {
        type: "string",
        default: "center center",
    },
    maskRepeat: {
        type: "string",
        default: "no-repeat",
    },

    id: {
        type: "number",
        role: "content",
    },
    width: {
        type: "string",
    },
    height: {
        type: "string",
    },
    naturalWidth: {
        type: "integer",
        default: "",
    },
    naturalHeight: {
        type: "integer",
        default: "",
    },

    sizeSlug: {
        type: "string",
    },
    linkDestination: {
        type: "string",
    },
    linkTarget: {
        type: "string",
        source: "attribute",
        selector: "figure > a",
        attribute: "target",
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
    objectFit: {
        type: "string",
    },
    imageFilter: {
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
    imageBorder: {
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
    imgWidth: {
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
    hoverEffect: {
        type: "string",
        default: "none",
        isStyle: true,
    },
    enableCaption: {
        type: "boolean",
        default: false,
    },
    captionTypography: {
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
    captionColor: {
        type: "string",
        default: "",
    },
    captionPadding: {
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
    captionMargin: {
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
    captionAlign: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
    },
    imgOpacity: {
        type: "number",
    },
    imgOpacityHover: {
        type: "number",
    },
    enableOverlay: {
        type: "boolean",
        default: false,
    },
    overlayColor: {
        type: "string",
        default: "#0000001c",
    },
    overlayColorHover: {
        type: "string",
        default: "",
    },
    disableLazy: {
        type: "boolean",
        default: false,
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
};

const attributes_2_2_1 = {
    blockId: {
        type: "string",
    },
    cover: {
        type: "string",
        default: "",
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
    url: {
        type: "string",
        source: "attribute",
        selector: "img",
        attribute: "src",
        role: "content",
    },
    urlTablet: {
        type: "string",
        default: "",
    },
    urlMobile: {
        type: "string",
        default: "",
    },
    alt: {
        type: "string",
        source: "attribute",
        selector: "img",
        attribute: "alt",
        default: "",
        role: "content",
    },
    caption: {
        type: "string",
        source: "html",
        selector: "figcaption",
        role: "content",
    },
    title: {
        type: "string",
        source: "attribute",
        selector: "img",
        attribute: "title",
        role: "content",
    },
    href: {
        type: "string",
        source: "attribute",
        selector: "figure > a",
        attribute: "href",
        role: "content",
    },
    rel: {
        type: "string",
        source: "attribute",
        selector: "figure > a",
        attribute: "rel",
    },
    linkClass: {
        type: "string",
        source: "attribute",
        selector: "figure > a",
        attribute: "class",
    },

    maskShape: {
        type: "string",
        default: "none",
    },
    maskCustomShape: {
        type: "object",
        default: {
            url: "",
            alt: "mask shape",
        },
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
    maskSize: {
        type: "string",
        default: "contain",
    },
    maskPosition: {
        type: "string",
        default: "center center",
    },
    maskRepeat: {
        type: "string",
        default: "no-repeat",
    },

    id: {
        type: "number",
        role: "content",
    },
    width: {
        type: "string",
    },
    height: {
        type: "string",
    },
    naturalWidth: {
        type: "integer",
        default: "",
    },
    naturalHeight: {
        type: "integer",
        default: "",
    },

    sizeSlug: {
        type: "string",
    },
    linkDestination: {
        type: "string",
    },
    linkTarget: {
        type: "string",
        source: "attribute",
        selector: "figure > a",
        attribute: "target",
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
    objectFit: {
        type: "string",
    },
    imageFilter: {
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
    imageBorder: {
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
    imgWidth: {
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
    hoverEffect: {
        type: "string",
        default: "none",
        isStyle: true,
    },
    enableCaption: {
        type: "boolean",
        default: false,
    },
    captionTypography: {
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
    captionColor: {
        type: "string",
        default: "",
    },
    captionPadding: {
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
    captionMargin: {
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
    captionAlign: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
    },
    imgOpacity: {
        type: "number",
    },
    imgOpacityHover: {
        type: "number",
    },
    enableOverlay: {
        type: "boolean",
        default: false,
    },
    overlayColor: {
        type: "string",
        default: "#0000001c",
    },
    overlayColorHover: {
        type: "string",
        default: "",
    },
    disableLazy: {
        type: "boolean",
        default: false,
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
};

const deprecatedAttributes_2_2_9 = {
    blockId: {
        type: "string",
    },
    cover: {
        type: "string",
        default: "",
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
    url: {
        type: "string",
        source: "attribute",
        selector: "img",
        attribute: "src",
        role: "content",
    },
    urlTablet: {
        type: "string",
        default: "",
    },
    urlMobile: {
        type: "string",
        default: "",
    },
    alt: {
        type: "string",
        source: "attribute",
        selector: "img",
        attribute: "alt",
        default: "",
        role: "content",
    },
    caption: {
        type: "string",
        source: "html",
        selector: "figcaption",
        role: "content",
    },
    title: {
        type: "string",
        source: "attribute",
        selector: "img",
        attribute: "title",
        role: "content",
    },
    href: {
        type: "string",
        source: "attribute",
        selector: "figure > a",
        attribute: "href",
        role: "content",
    },
    rel: {
        type: "string",
        source: "attribute",
        selector: "figure > a",
        attribute: "rel",
    },
    linkClass: {
        type: "string",
        source: "attribute",
        selector: "figure > a",
        attribute: "class",
    },

    maskShape: {
        type: "string",
        default: "none",
    },
    maskCustomShape: {
        type: "object",
        default: {
            url: "",
            alt: "mask shape",
        },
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
    maskSize: {
        type: "string",
        default: "contain",
    },
    maskPosition: {
        type: "string",
        default: "center center",
    },
    maskRepeat: {
        type: "string",
        default: "no-repeat",
    },

    id: {
        type: "number",
        role: "content",
    },
    width: {
        type: "string",
    },
    height: {
        type: "string",
    },
    naturalWidth: {
        type: "integer",
        default: "",
    },
    naturalHeight: {
        type: "integer",
        default: "",
    },

    sizeSlug: {
        type: "string",
    },
    linkDestination: {
        type: "string",
    },
    linkTarget: {
        type: "string",
        source: "attribute",
        selector: "figure > a",
        attribute: "target",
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
    objectFit: {
        type: "string",
    },
    imageFilter: {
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
    imageBorder: {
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
    imgWidth: {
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
    hoverEffect: {
        type: "string",
        default: "none",
        isStyle: true,
    },
    enableCaption: {
        type: "boolean",
        default: false,
    },
    captionTypography: {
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
    captionColor: {
        type: "string",
        default: "",
    },
    captionPadding: {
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
    captionMargin: {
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
    captionAlign: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
    },
    imgOpacity: {
        type: "number",
    },
    imgOpacityHover: {
        type: "number",
    },
    enableOverlay: {
        type: "boolean",
        default: false,
    },
    overlayColor: {
        type: "string",
        default: "#0000001c",
    },
    overlayColorHover: {
        type: "string",
        default: "",
    },
    disableLazy: {
        type: "boolean",
        default: false,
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
};

const deprecatedContent = [
    {
        attributes: {
            ...json.attributes,
            // Blocks saved before naturalWidth/naturalHeight had their default removed
            // stored width="" height="" in HTML when these were "" (old default).
            // Restore the old default here so this deprecated entry can match those blocks.
            naturalWidth: {
                type: "integer",
                default: "",
            },
            naturalHeight: {
                type: "integer",
                default: "",
            },
            disableOptimole: {
                type: "boolean",
                default: false,
            },
        },
        migrate(attributes) {
            const { naturalWidth, naturalHeight, ...rest } = attributes;
            return {
                ...rest,
                naturalWidth: naturalWidth === "" ? undefined : naturalWidth,
                naturalHeight: naturalHeight === "" ? undefined : naturalHeight,
            };
        },
        save: ({ attributes, className }) => {
            const {
                blockId,
                url,
                alt,
                caption,
                href,
                rel,
                linkClass,
                id,
                linkTarget,
                title,
                enableCaption,
                hoverEffect,
                enableOverlay,
                disableLazy,
                naturalWidth,
                naturalHeight,
            } = attributes;

            const newRel = !rel ? undefined : rel;

            const classes = clsx("premium-image ", blockId, className);

            const imageClasses = clsx("", {
                [`pbg-image-${id} wp-image-${id}`]: !!id,
                "no-lazyload": disableLazy,
            });

            const image = (
                <div className={`premium-image-container`}>
                    <div
                        className={`premium-image-wrap premium-image-wrap-${hoverEffect} `}
                    >
                        {enableOverlay && (
                            <div className="premium-image-overlay"></div>
                        )}

                        <img
                            src={url}
                            alt={alt}
                            className={imageClasses || undefined}
                            title={title}
                            width={naturalWidth}
                            height={naturalHeight}
                        />
                    </div>
                </div>
            );

            const figure = (
                <>
                    {href ? (
                        <a
                            className={linkClass}
                            href={href}
                            target={linkTarget}
                            rel={newRel}
                        >
                            {image}
                        </a>
                    ) : (
                        image
                    )}
                    {!RichText.isEmpty(caption) && enableCaption && (
                        <RichText.Content
                            className={`premium-image-caption`}
                            tagName="figcaption"
                            value={caption}
                        />
                    )}
                </>
            );

            return (
                <figure {...useBlockProps.save({ className: classes })}>
                    {figure}
                </figure>
            );
        },
    },
    {
        attributes: deprecatedAttributes_2_2_9,
        save: ({ attributes, className }) => {
            const {
                blockId,
                url,
                alt,
                caption,
                href,
                rel,
                linkClass,
                objectFit,
                id,
                linkTarget,
                title,
                enableCaption,
                hoverEffect,
                enableOverlay,
                disableLazy,
                naturalWidth,
                naturalHeight,
            } = attributes;

            const newRel = !rel ? undefined : rel;

            const classes = clsx("premium-image ", blockId, className);

            const imageClasses = clsx("", {
                [`pbg-image-${id} wp-image-${id}`]: !!id,
                "no-lazyload": disableLazy,
            });

            const image = (
                <div className={`premium-image-container`}>
                    <div
                        className={`premium-image-wrap premium-image-wrap-${hoverEffect} `}
                    >
                        {enableOverlay && (
                            <div className="premium-image-overlay"></div>
                        )}

                        <img
                            src={url}
                            alt={alt}
                            className={imageClasses || undefined}
                            title={title}
                            width={naturalWidth}
                            height={naturalHeight}
                            style={{
                                objectFit: objectFit,
                            }}
                        />
                    </div>
                </div>
            );

            const figure = (
                <>
                    {href ? (
                        <a
                            className={linkClass}
                            href={href}
                            target={linkTarget}
                            rel={newRel}
                        >
                            {image}
                        </a>
                    ) : (
                        image
                    )}
                    {!RichText.isEmpty(caption) && enableCaption && (
                        <RichText.Content
                            className={`premium-image-caption`}
                            tagName="figcaption"
                            value={caption}
                        />
                    )}
                </>
            );

            return (
                <figure {...useBlockProps.save({ className: classes })}>
                    {figure}
                </figure>
            );
        },
    },
    {
        attributes: attributes_2_2_1,
        save: ({ attributes, className }) => {
            const {
                blockId,
                url,
                alt,
                caption,
                href,
                rel,
                linkClass,
                objectFit,
                id,
                linkTarget,
                title,
                urlTablet,
                urlMobile,
                enableCaption,
                hoverEffect,
                enableOverlay,
                disableLazy,
                naturalWidth,
                naturalHeight,
                imgHeight,
                imgWidth,
            } = attributes;

            const newRel = !rel ? undefined : rel;

            const classes = clsx("premium-image ", blockId, className);

            const imageClasses = clsx("", {
                [`pbg-image-${id}`]: !!id,
                "no-lazyload": disableLazy,
            });

            const image = (
                <div className={`premium-image-container`}>
                    <div
                        className={`premium-image-wrap premium-image-wrap-${hoverEffect} `}
                    >
                        {enableOverlay && (
                            <div className="premium-image-overlay"></div>
                        )}

                        <img
                            src={url}
                            alt={alt}
                            className={imageClasses || undefined}
                            srcSet={`${url} ${urlTablet ? "," + urlTablet + " 780w" : ""
                                }${urlMobile ? ", " + urlMobile + " 360w" : ""}`}
                            sizes="(max-width: 480px) 150px"
                            title={title}
                            width={
                                imgWidth["Desktop"]
                                    ? imgWidth["Desktop"]
                                    : naturalWidth
                            }
                            height={
                                imgHeight["Desktop"]
                                    ? imgHeight["Desktop"]
                                    : naturalHeight
                            }
                            style={{
                                objectFit: objectFit,
                            }}
                        />
                    </div>
                </div>
            );

            const figure = (
                <>
                    {href ? (
                        <a
                            className={linkClass}
                            href={href}
                            target={linkTarget}
                            rel={newRel}
                        >
                            {image}
                        </a>
                    ) : (
                        image
                    )}
                    {!RichText.isEmpty(caption) && enableCaption && (
                        <RichText.Content
                            className={`premium-image-caption`}
                            tagName="figcaption"
                            value={caption}
                        />
                    )}
                </>
            );

            return (
                <figure {...useBlockProps.save({ className: classes })}>
                    {figure}
                </figure>
            );
        },
    },
    {
        attributes: new_attributes_2_1_10,
        save: ({ attributes, className }) => {
            const {
                blockId,
                url,
                alt,
                caption,
                href,
                rel,
                linkClass,
                objectFit,
                id,
                linkTarget,
                title,
                urlTablet,
                urlMobile,
                enableCaption,
                hoverEffect,
                enableOverlay,
            } = attributes;

            const newRel = !rel ? undefined : rel;

            const classes = clsx("premium-image", blockId, className);

            const imageClasses = clsx({
                [`pbg-image-${id}`]: !!id,
            });

            const image = (
                <div className={`premium-image-container`}>
                    <div
                        className={`premium-image-wrap premium-image-wrap-${hoverEffect} `}
                    >
                        {enableOverlay && (
                            <div className="premium-image-overlay"></div>
                        )}

                        <img
                            src={url}
                            alt={alt}
                            className={imageClasses || undefined}
                            srcSet={`${url} ${urlTablet ? "," + urlTablet + " 780w" : ""
                                }${urlMobile ? ", " + urlMobile + " 360w" : ""}`}
                            sizes="(max-width: 480px) 150px"
                            title={title}
                            loading="lazy"
                            style={{
                                objectFit: objectFit,
                            }}
                        />
                    </div>
                </div>
            );

            const figure = (
                <>
                    {href ? (
                        <a
                            className={linkClass}
                            href={href}
                            target={linkTarget}
                            rel={newRel}
                        >
                            {image}
                        </a>
                    ) : (
                        image
                    )}
                    {!RichText.isEmpty(caption) && enableCaption && (
                        <RichText.Content
                            className={`premium-image-caption`}
                            tagName="figcaption"
                            value={caption}
                        />
                    )}
                </>
            );

            return (
                <figure {...useBlockProps.save({ className: classes })}>
                    {figure}
                </figure>
            );
        },
    },
    {
        attributes: Object.assign(attributes_2_1_4, new_attributes_2_1_4),
        migrate: (attributes) => {
            let newAttributes = {
                id: attributes?.ImgId,
                width: attributes?.imgTagWidth,
                height: attributes?.imgTagHeight,
                url: attributes?.ImgUrl,
            };
            return Object.assign(attributes, newAttributes);
        },
        save: ({ attributes, className }) => {
            const {
                blockId,
                hideDesktop,
                hideTablet,
                hideMobile,
                ImgUrl,
                alt,
                imgTagHeight,
                imgTagWidth,
                hoverEffect,
            } = attributes;

            const blockProps = useBlockProps.save({
                className: clsx("premium-image", blockId, className),
            });

            return (
                <div {...blockProps}>
                    <div className={`premium-image-container`}>
                        <div
                            className={`premium-image-wrap premium-image-wrap-${hoverEffect}`}
                        >
                            {ImgUrl && (
                                <img
                                    className={`premium-image-img`}
                                    src={`${ImgUrl}`}
                                    srcSet={ImgUrl}
                                    sizes="(max-width: 480px) 150px"
                                    alt={alt}
                                    width={imgTagWidth}
                                    height={imgTagHeight}
                                    loading="lazy"
                                />
                            )}
                            {!ImgUrl && <DefaultImage className={className} />}
                        </div>
                    </div>
                </div>
            );
        },
    },
    {
        attributes: attributes_2_0,
        isEligible: (attributes) => {
            const unitValues = [
                attributes?.imgHeight?.unit,
                attributes?.imgWidth?.unit,
            ];

            return unitValues.some((unit) => unit && typeof unit !== "object");
        },
        migrate: (attributes) => {
            let newAttributes = {
                imgHeight: {
                    Desktop: attributes?.imgHeight?.Desktop,
                    Tablet: attributes?.imgHeight?.Tablet,
                    Mobile: attributes?.imgHeight?.Mobile,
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
        save: ({ attributes, className }) => {
            const {
                blockId,
                hideDesktop,
                hideTablet,
                hideMobile,
                ImgUrl,
                alt,
                imgTagHeight,
                imgTagWidth,
                hoverEffect,
            } = attributes;

            const blockProps = useBlockProps.save({
                className: clsx("premium-image", blockId, {
                    ["premium-desktop-hidden"]: hideDesktop,
                    ["premium-tablet-hidden"]: hideTablet,
                    ["premium-mobile-hidden"]: hideMobile,
                }),
            });

            return (
                <div {...blockProps}>
                    <div className={`premium-image-container`}>
                        <div
                            className={`premium-image-wrap premium-image-wrap-${hoverEffect}`}
                        >
                            {ImgUrl && (
                                <img
                                    className={`premium-image-img`}
                                    src={`${ImgUrl}`}
                                    alt={alt}
                                    width={imgTagWidth}
                                    height={imgTagHeight}
                                    loading="lazy"
                                />
                            )}
                            {!ImgUrl && <DefaultImage className={className} />}
                        </div>
                    </div>
                </div>
            );
        },
    },
];
export default deprecatedContent;
