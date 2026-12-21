/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { RichText, useBlockProps } from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import { filterJsCss } from "@pbg/helpers";

const v12Attributes = {
    blockId: {
        type: "string",
        default: "",
    },
    cover: {
        type: "string",
        default: "",
    },
    borderBanner: {
        type: "boolean",
        default: false,
        isStyle: true,
    },
    imageID: {
        type: "number",
    },
    imgTagHeight: {
        type: "number",
        default: 0,
    },
    imgTagWidth: {
        type: "number",
        default: 0,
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
    titleStyles: {
        type: "array",
        default: [
            {
                titleColor: "",
                titleBack: "",
            },
        ],
        isStyle: true,
    },
    titleTextShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
        },
        isStyle: true,
    },
    descStyles: {
        type: "array",
        default: [
            {
                descColor: "",
            },
        ],
        isStyle: true,
    },
    descTextShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: " ",
        },
        isStyle: true,
    },
    containerStyles: {
        type: "array",
        default: [
            {
                paddingU: "px",
            },
        ],
        isStyle: true,
    },
    containerShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: " ",
        },
        isStyle: true,
    },
    title: {
        type: "array",
        source: "children",
        selector: ".premium-banner__title",
        default: ["Awesome Title"],
    },
    titleTag: {
        type: "string",
        default: "h3",
    },
    desc: {
        type: "array",
        source: "children",
        selector: ".premium-banner__desc",
        default: ["Cool Description !!"],
    },
    contentAlign: {
        type: "object",
        default: {
            Desktop: "left",
            Tablet: "left",
            Mobile: "left",
        },
        isStyle: true,
    },
    effect: {
        type: "string",
        default: "effect1",
        isStyle: true,
    },
    hoverEffect: {
        type: "string",
        default: "none",
        isStyle: true,
    },
    height: {
        type: "string",
        default: "default",
        isStyle: true,
    },
    minHeight: {
        type: "number",
        isStyle: true,
    },
    verAlign: {
        type: "string",
        default: "flex-start",
        isStyle: true,
    },
    hovered: {
        type: "boolean",
        default: false,
        isStyle: true,
    },
    responsive: {
        type: "boolean",
        default: false,
        isStyle: true,
    },
    background: {
        type: "string",
        default: "",
        isStyle: true,
    },
    urlCheck: {
        type: "boolean",
        default: false,
    },
    target: {
        type: "boolean",
        default: false,
    },
    url: {
        type: "string",
        source: "attribute",
        attribute: "href",
        selector: ".premium-banner__link",
    },
    sepColor: {
        type: "string",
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
            unit: "px",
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
                unit: "px",
            },
        },
        isStyle: true,
    },
    descTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            textTransform: "",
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
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
        },
        isStyle: true,
    },
    hoverBackground: {
        type: "string",
        default: "",
        isStyle: true,
    },
};

const newAttributes_2_1_54 = {
    blockId: {
        type: "string",
        default: "",
    },
    cover: {
        type: "string",
        default: "",
    },
    borderBanner: {
        type: "boolean",
        default: false,
        isStyle: true,
    },
    imageID: {
        type: "number",
    },
    imgTagHeight: {
        type: "number",
        default: 0,
    },
    imgTagWidth: {
        type: "number",
        default: 0,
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
    titleStyles: {
        type: "array",
        default: [
            {
                titleColor: "",
                titleBack: "",
            },
        ],
        isStyle: true,
    },
    titleTextShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
        },
        isStyle: true,
    },
    descStyles: {
        type: "array",
        default: [
            {
                descColor: "",
            },
        ],
        isStyle: true,
    },
    descTextShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: " ",
        },
        isStyle: true,
    },
    containerStyles: {
        type: "array",
        default: [
            {
                paddingU: "px",
            },
        ],
        isStyle: true,
    },
    containerShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: " ",
        },
        isStyle: true,
    },
    title: {
        type: "string",
        source: "children",
        selector: ".premium-banner__title",
        default: "Awesome Title",
    },
    titleTag: {
        type: "string",
        default: "h3",
    },
    desc: {
        type: "string",
        source: "children",
        selector: ".premium-banner__desc",
        default: "Cool Description!!",
    },
    contentAlign: {
        type: "object",
        default: {
            Desktop: "left",
            Tablet: "left",
            Mobile: "left",
        },
        isStyle: true,
    },
    effect: {
        type: "string",
        default: "effect1",
        isStyle: true,
    },
    hoverEffect: {
        type: "string",
        default: "none",
        isStyle: true,
    },
    height: {
        type: "string",
        default: "default",
        isStyle: true,
    },
    minHeight: {
        type: "number",
        isStyle: true,
    },
    verAlign: {
        type: "string",
        default: "flex-start",
        isStyle: true,
    },
    hovered: {
        type: "boolean",
        default: false,
        isStyle: true,
    },
    responsive: {
        type: "boolean",
        default: false,
        isStyle: true,
    },
    background: {
        type: "string",
        default: "",
        isStyle: true,
    },
    urlCheck: {
        type: "boolean",
        default: false,
    },
    target: {
        type: "boolean",
        default: false,
    },
    url: {
        type: "string",
        source: "attribute",
        attribute: "href",
        selector: ".premium-banner__link",
    },
    sepColor: {
        type: "string",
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
            unit: "px",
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
                unit: "px",
            },
        },
        isStyle: true,
    },
    descTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            textTransform: "",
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
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
        },
        isStyle: true,
    },
    hoverBackground: {
        type: "string",
        default: "",
        isStyle: true,
    },
};

const deprecatedAttributes_2_2_1 = {
    blockId: {
        type: "string",
        default: "",
    },
    cover: {
        type: "string",
        default: "",
    },
    borderBanner: {
        type: "boolean",
        default: false,
        isStyle: true,
    },
    imageID: {
        type: "number",
    },
    imgTagHeight: {
        type: "number",
        default: 0,
    },
    imgTagWidth: {
        type: "number",
        default: 0,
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
    titleStyles: {
        type: "array",
        default: [
            {
                titleColor: "",
                titleBack: "",
            },
        ],
        isStyle: true,
    },
    titleTextShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
        },
        isStyle: true,
    },
    descStyles: {
        type: "array",
        default: [
            {
                descColor: "",
            },
        ],
        isStyle: true,
    },
    descTextShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: " ",
        },
        isStyle: true,
    },
    containerStyles: {
        type: "array",
        default: [
            {
                paddingU: "px",
            },
        ],
        isStyle: true,
    },
    containerShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: " ",
        },
        isStyle: true,
    },
    title: {
        type: "string",
        source: "html",
        selector: ".premium-banner__title",
        default: "Awesome title",
    },
    titleTag: {
        type: "string",
        default: "h3",
    },
    desc: {
        type: "string",
        source: "html",
        selector: ".premium-banner__desc",
        default: "Cool Description !!",
    },
    contentAlign: {
        type: "object",
        default: {
            Desktop: "left",
            Tablet: "left",
            Mobile: "left",
        },
        isStyle: true,
    },
    effect: {
        type: "string",
        default: "effect1",
        isStyle: true,
    },
    hoverEffect: {
        type: "string",
        default: "none",
        isStyle: true,
    },
    height: {
        type: "string",
        default: "default",
        isStyle: true,
    },
    minHeight: {
        type: "number",
        isStyle: true,
    },
    verAlign: {
        type: "string",
        default: "flex-start",
        isStyle: true,
    },
    hovered: {
        type: "boolean",
        default: false,
        isStyle: true,
    },
    responsive: {
        type: "boolean",
        default: false,
        isStyle: true,
    },
    background: {
        type: "string",
        default: "",
        isStyle: true,
    },
    urlCheck: {
        type: "boolean",
        default: false,
    },
    target: {
        type: "boolean",
        default: false,
    },
    url: {
        type: "string",
        source: "attribute",
        attribute: "href",
        selector: ".premium-banner__link",
    },
    sepColor: {
        type: "string",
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
            unit: "px",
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
                unit: "px",
            },
        },
        isStyle: true,
    },
    descTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            textTransform: "",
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
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
        },
        isStyle: true,
    },
    hoverBackground: {
        type: "string",
        default: "",
        isStyle: true,
    },
    follow: {
        type: "boolean",
        default: false,
    },
};

const deprecatedAttributes_2_2_20 = {
    blockId: {
        type: "string",
        default: "",
    },
    cover: {
        type: "string",
        default: "",
    },
    borderBanner: {
        type: "boolean",
        default: false,
        isStyle: true,
    },
    imageID: {
        type: "number",
    },
    imgTagHeight: {
        type: "number",
        default: 0,
    },
    imgTagWidth: {
        type: "number",
        default: 0,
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
    titleStyles: {
        type: "array",
        default: [
            {
                titleColor: "",
                titleBack: "",
            },
        ],
        isStyle: true,
    },
    titleTextShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
        },
        isStyle: true,
    },
    descStyles: {
        type: "array",
        default: [
            {
                descColor: "",
            },
        ],
        isStyle: true,
    },
    descTextShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: " ",
        },
        isStyle: true,
    },
    containerStyles: {
        type: "array",
        default: [
            {
                paddingU: "px",
            },
        ],
        isStyle: true,
    },
    containerShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: " ",
        },
        isStyle: true,
    },
    title: {
        type: "string",
        source: "html",
        selector: ".premium-banner__title",
        default: "Awesome title",
    },
    titleTag: {
        type: "string",
        default: "h3",
    },
    desc: {
        type: "string",
        source: "html",
        selector: ".premium-banner__desc",
        default: "Cool Description !!",
    },
    contentAlign: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    effect: {
        type: "string",
        default: "effect1",
        isStyle: true,
    },
    hoverEffect: {
        type: "string",
        default: "none",
        isStyle: true,
    },
    height: {
        type: "string",
        default: "default",
        isStyle: true,
    },
    minHeight: {
        type: "number",
        isStyle: true,
    },
    verAlign: {
        type: "string",
        default: "flex-start",
        isStyle: true,
    },
    hovered: {
        type: "boolean",
        default: false,
        isStyle: true,
    },
    responsive: {
        type: "boolean",
        default: false,
        isStyle: true,
    },
    background: {
        type: "string",
        default: "",
        isStyle: true,
    },
    urlCheck: {
        type: "boolean",
        default: false,
    },
    target: {
        type: "boolean",
        default: false,
    },
    url: {
        type: "string",
        source: "attribute",
        attribute: "href",
        selector: ".premium-banner__link",
    },
    sepColor: {
        type: "string",
        isStyle: true,
    },
    filter: {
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
    classMigrate: {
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
    descTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            textTransform: "",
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
    hoverBackground: {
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
        attributes: deprecatedAttributes_2_2_20,
        migrate: (oldAttributes) => {
            return {
                ...oldAttributes,
                customHeight: {
                    Desktop: oldAttributes.minHeight || "",
                    Tablet: "",
                    Mobile: "",
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
            };
        },
        save: (props) => {
            const { className } = props;
            const {
                imageID,
                imageURL,
                alt,
                titleStyles,
                descStyles,
                title,
                titleTag,
                desc,
                effect,
                hoverEffect,
                height,
                minHeight,
                verAlign,
                hovered,
                responsive,
                background,
                urlCheck,
                target,
                url,
                filter,
                border,
                titleTextShadow,
                descTextShadow,
                containerShadow,
                blockId,
                hoverBackground,
                imgTagWidth,
                imgTagHeight,
                follow,
            } = props.attributes;
            return (
                imageURL && (
                    <div
                        {...useBlockProps.save({
                            className: clsx(
                                blockId,
                                `premium-banner__responsive_${responsive}`,
                                className,
                            ),
                        })}
                    >
                        <div className="premium-banner">
                            <div
                                className={`premium-banner__inner premium-banner__min premium-banner__${effect} premium-banner__${hoverEffect} hover_${hovered}`}
                                style={filterJsCss({
                                    boxShadow: `${containerShadow.horizontal}px ${containerShadow.vertical}px ${containerShadow.blur}px ${containerShadow.color} ${containerShadow.position}`,
                                    borderStyle: border && border.borderType,
                                    borderColor: border && border.borderColor,
                                    minHeight:
                                        height == "custom" ? minHeight : "",
                                })}
                            >
                                <div
                                    className={`premium-banner__bg-overlay ${
                                        hoverBackground == "" ||
                                        hoverBackground == undefined
                                            ? "premium-banner-hover-overlay"
                                            : ""
                                    }`}
                                    style={filterJsCss({
                                        backgroundColor: `${background}`,
                                    })}
                                ></div>
                                <div
                                    className={`premium-banner__img_wrap premium-banner__${height}`}
                                    style={filterJsCss({
                                        // minHeight: minHeight,
                                        alignItems: verAlign,
                                    })}
                                >
                                    <img
                                        className={`premium-banner__img wp-image-${imageID}`}
                                        alt={alt}
                                        src={imageURL}
                                        width={imgTagWidth}
                                        height={imgTagHeight}
                                        loading="lazy"
                                        style={filterJsCss({
                                            filter: `brightness( ${filter?.bright}% ) contrast( ${filter?.contrast}% ) saturate( ${filter?.saturation}% ) blur( ${filter?.blur}px ) hue-rotate( ${filter?.hue}deg )`,
                                        })}
                                    />
                                </div>

                                <div
                                    className={`premium-banner__content`}
                                    style={filterJsCss({
                                        background:
                                            "effect2" === effect
                                                ? titleStyles[0].titleBack
                                                : "transparent",
                                    })}
                                >
                                    <div
                                        className={`premium-banner__title_wrap`}
                                    >
                                        <RichText.Content
                                            tagName={titleTag.toLowerCase()}
                                            className={`premium-banner__title`}
                                            value={title}
                                            style={filterJsCss({
                                                color: titleStyles[0]
                                                    .titleColor,
                                                textShadow: `${titleTextShadow.horizontal}px ${titleTextShadow.vertical}px ${titleTextShadow.blur}px ${titleTextShadow.color}`,
                                            })}
                                        />
                                    </div>
                                    <div
                                        className={`premium-banner__desc_wrap`}
                                    >
                                        <RichText.Content
                                            tagName="p"
                                            className={`premium-banner__desc`}
                                            value={desc}
                                            style={filterJsCss({
                                                color: descStyles[0].descColor,
                                                textShadow: `${descTextShadow.horizontal}px ${descTextShadow.vertical}px ${descTextShadow.blur}px ${descTextShadow.color}`,
                                            })}
                                        />
                                    </div>
                                </div>
                                {urlCheck && "" !== url && (
                                    <a
                                        className={`premium-banner__link`}
                                        href={url}
                                        target={target ? "_blank" : "_self"}
                                        rel={`noopener noreferrer ${
                                            follow ? "nofollow" : ""
                                        }`}
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                )
            );
        },
    },
    {
        attributes: deprecatedAttributes_2_2_1,
        save: (props) => {
            const { className } = props;
            const {
                imageURL,
                alt,
                titleStyles,
                descStyles,
                title,
                titleTag,
                desc,
                effect,
                hoverEffect,
                height,
                minHeight,
                verAlign,
                hovered,
                responsive,
                background,
                urlCheck,
                target,
                url,
                sepColor,
                filter,

                border,
                titleTextShadow,
                descTextShadow,
                containerShadow,
                blockId,
                hoverBackground,
                imgTagWidth,
                imgTagHeight,
                follow,
            } = props.attributes;
            return (
                imageURL && (
                    <div
                        {...useBlockProps.save({
                            className: clsx(
                                blockId,
                                `premium-banner__responsive_${responsive}`,
                                className,
                            ),
                        })}
                    >
                        <div className="premium-banner">
                            <div
                                className={`premium-banner__inner premium-banner__min premium-banner__${effect} premium-banner__${hoverEffect} hover_${hovered}`}
                                style={filterJsCss({
                                    boxShadow: `${containerShadow.horizontal}px ${containerShadow.vertical}px ${containerShadow.blur}px ${containerShadow.color} ${containerShadow.position}`,
                                    borderStyle: border && border.borderType,
                                    borderColor: border && border.borderColor,
                                    minHeight:
                                        height == "custom" ? minHeight : "",
                                })}
                            >
                                <div
                                    className={`premium-banner__bg-overlay ${
                                        hoverBackground == "" ||
                                        hoverBackground == undefined
                                            ? "premium-banner-hover-overlay"
                                            : ""
                                    }`}
                                    style={filterJsCss({
                                        backgroundColor: `${background}`,
                                    })}
                                ></div>
                                <div
                                    className={`premium-banner__img_wrap premium-banner__${height}`}
                                    style={filterJsCss({
                                        // minHeight: minHeight,
                                        alignItems: verAlign,
                                    })}
                                >
                                    <img
                                        className={`premium-banner__img`}
                                        alt={alt}
                                        src={imageURL}
                                        srcSet={imageURL}
                                        sizes="(max-width: 480px) 150px"
                                        width={imgTagWidth}
                                        height={imgTagHeight}
                                        loading="lazy"
                                        style={filterJsCss({
                                            filter: `brightness( ${filter?.bright}% ) contrast( ${filter?.contrast}% ) saturate( ${filter?.saturation}% ) blur( ${filter?.blur}px ) hue-rotate( ${filter?.hue}deg )`,
                                        })}
                                    />
                                </div>

                                <div
                                    className={`premium-banner__content`}
                                    style={filterJsCss({
                                        background:
                                            "effect2" === effect
                                                ? titleStyles[0].titleBack
                                                : "transparent",
                                    })}
                                >
                                    <div
                                        className={`premium-banner__title_wrap`}
                                    >
                                        <RichText.Content
                                            tagName={titleTag.toLowerCase()}
                                            className={`premium-banner__title`}
                                            value={title}
                                            style={filterJsCss({
                                                color: titleStyles[0]
                                                    .titleColor,
                                                textShadow: `${titleTextShadow.horizontal}px ${titleTextShadow.vertical}px ${titleTextShadow.blur}px ${titleTextShadow.color}`,
                                            })}
                                        />
                                    </div>
                                    <div
                                        className={`premium-banner__desc_wrap`}
                                    >
                                        <RichText.Content
                                            tagName="p"
                                            className={`premium-banner__desc`}
                                            value={desc}
                                            style={filterJsCss({
                                                color: descStyles[0].descColor,
                                                textShadow: `${descTextShadow.horizontal}px ${descTextShadow.vertical}px ${descTextShadow.blur}px ${descTextShadow.color}`,
                                            })}
                                        />
                                    </div>
                                </div>
                                {urlCheck && "" !== url && (
                                    <a
                                        className={`premium-banner__link`}
                                        href={url}
                                        target={target ? "_blank" : "_self"}
                                        rel={`noopener noreferrer ${
                                            follow ? "nofollow" : ""
                                        }`}
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                )
            );
        },
    },
    {
        attributes: newAttributes_2_1_54,
        isEligible: (attributes) => {
            return attributes?.follow && typeof attributes.follow === "boolean";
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
                imageURL,
                alt,
                titleStyles,
                descStyles,
                title,
                titleTag,
                desc,
                effect,
                hoverEffect,
                height,
                minHeight,
                verAlign,
                hovered,
                responsive,
                background,
                urlCheck,
                target,
                url,
                sepColor,
                filter,

                border,
                titleTextShadow,
                descTextShadow,
                containerShadow,
                blockId,
                hoverBackground,
                imgTagWidth,
                imgTagHeight,
            } = props.attributes;
            return (
                imageURL && (
                    <div
                        {...useBlockProps.save({
                            className: clsx(
                                blockId,
                                `premium-banner__responsive_${responsive}`,
                                className,
                            ),
                        })}
                    >
                        <div className="premium-banner">
                            <div
                                className={`premium-banner__inner premium-banner__min premium-banner__${effect} premium-banner__${hoverEffect} hover_${hovered}`}
                                style={filterJsCss({
                                    boxShadow: `${containerShadow.horizontal}px ${containerShadow.vertical}px ${containerShadow.blur}px ${containerShadow.color} ${containerShadow.position}`,
                                    borderStyle: border && border.borderType,
                                    borderColor: border && border.borderColor,
                                    minHeight:
                                        height == "custom" ? minHeight : "",
                                })}
                            >
                                <div
                                    className={`premium-banner__bg-overlay ${
                                        hoverBackground == "" ||
                                        hoverBackground == undefined
                                            ? "premium-banner-hover-overlay"
                                            : ""
                                    }`}
                                    style={filterJsCss({
                                        backgroundColor: `${background}`,
                                    })}
                                ></div>
                                <div
                                    className={`premium-banner__img_wrap premium-banner__${height}`}
                                    style={filterJsCss({
                                        // minHeight: minHeight,
                                        alignItems: verAlign,
                                    })}
                                >
                                    <img
                                        className={`premium-banner__img`}
                                        alt={alt}
                                        src={imageURL}
                                        srcSet={imageURL}
                                        sizes="(max-width: 480px) 150px"
                                        width={imgTagWidth}
                                        height={imgTagHeight}
                                        loading="lazy"
                                        style={filterJsCss({
                                            filter: `brightness( ${filter?.bright}% ) contrast( ${filter?.contrast}% ) saturate( ${filter?.saturation}% ) blur( ${filter?.blur}px ) hue-rotate( ${filter?.hue}deg )`,
                                        })}
                                    />
                                </div>

                                <div
                                    className={`premium-banner__content`}
                                    style={filterJsCss({
                                        background:
                                            "effect2" === effect
                                                ? titleStyles[0].titleBack
                                                : "transparent",
                                    })}
                                >
                                    <div
                                        className={`premium-banner__title_wrap`}
                                    >
                                        <RichText.Content
                                            tagName={titleTag.toLowerCase()}
                                            className={`premium-banner__title`}
                                            value={title}
                                            style={filterJsCss({
                                                color: titleStyles[0]
                                                    .titleColor,
                                                textShadow: `${titleTextShadow.horizontal}px ${titleTextShadow.vertical}px ${titleTextShadow.blur}px ${titleTextShadow.color}`,
                                            })}
                                        />
                                    </div>
                                    <div
                                        className={`premium-banner__desc_wrap`}
                                    >
                                        <RichText.Content
                                            tagName="p"
                                            className={`premium-banner__desc`}
                                            value={desc}
                                            style={filterJsCss({
                                                color: descStyles[0].descColor,
                                                textShadow: `${descTextShadow.horizontal}px ${descTextShadow.vertical}px ${descTextShadow.blur}px ${descTextShadow.color}`,
                                            })}
                                        />
                                    </div>
                                </div>
                                {urlCheck && "" !== url && (
                                    <a
                                        className={`premium-banner__link`}
                                        href={url}
                                        target={target && "_blank"}
                                        rel="noopener"
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                )
            );
        },
    },
    {
        attributes: v12Attributes,
        save: (props) => {
            const { className } = props;
            const {
                imageURL,
                alt,
                titleStyles,
                descStyles,
                title,
                titleTag,
                desc,
                effect,
                hoverEffect,
                height,
                minHeight,
                verAlign,
                hovered,
                responsive,
                background,
                urlCheck,
                target,
                url,
                sepColor,
                filter,

                border,
                titleTextShadow,
                descTextShadow,
                containerShadow,
                blockId,
                hoverBackground,
                imgTagWidth,
                imgTagHeight,
            } = props.attributes;
            return (
                imageURL && (
                    <div
                        {...useBlockProps.save({
                            className: clsx(
                                blockId,
                                `premium-banner__responsive_${responsive}`,
                                className,
                            ),
                        })}
                    >
                        <div className="premium-banner">
                            <div
                                className={`premium-banner__inner premium-banner__min premium-banner__${effect} premium-banner__${hoverEffect} hover_${hovered}`}
                                style={filterJsCss({
                                    boxShadow: `${containerShadow.horizontal}px ${containerShadow.vertical}px ${containerShadow.blur}px ${containerShadow.color} ${containerShadow.position}`,
                                    borderStyle: border && border.borderType,
                                    borderColor: border && border.borderColor,
                                    minHeight:
                                        height == "custom" ? minHeight : "",
                                })}
                            >
                                <div
                                    className={`premium-banner__bg-overlay ${
                                        hoverBackground == "" ||
                                        hoverBackground == undefined
                                            ? "premium-banner-hover-overlay"
                                            : ""
                                    }`}
                                    style={filterJsCss({
                                        backgroundColor: `${background}`,
                                    })}
                                ></div>
                                <div
                                    className={`premium-banner__img_wrap premium-banner__${height}`}
                                    style={filterJsCss({
                                        // minHeight: minHeight,
                                        alignItems: verAlign,
                                    })}
                                >
                                    <img
                                        className={`premium-banner__img`}
                                        alt={alt}
                                        src={imageURL}
                                        srcSet={imageURL}
                                        sizes="(max-width: 480px) 150px"
                                        width={imgTagWidth}
                                        height={imgTagHeight}
                                        loading="lazy"
                                        style={filterJsCss({
                                            filter: `brightness( ${filter?.bright}% ) contrast( ${filter?.contrast}% ) saturate( ${filter?.saturation}% ) blur( ${filter?.blur}px ) hue-rotate( ${filter?.hue}deg )`,
                                        })}
                                    />
                                </div>

                                <div
                                    className={`premium-banner__content`}
                                    style={filterJsCss({
                                        background:
                                            "effect2" === effect
                                                ? titleStyles[0].titleBack
                                                : "transparent",
                                    })}
                                >
                                    <div
                                        className={`premium-banner__title_wrap`}
                                    >
                                        <RichText.Content
                                            tagName={titleTag.toLowerCase()}
                                            className={`premium-banner__title`}
                                            value={title}
                                            style={filterJsCss({
                                                color: titleStyles[0]
                                                    .titleColor,
                                                textShadow: `${titleTextShadow.horizontal}px ${titleTextShadow.vertical}px ${titleTextShadow.blur}px ${titleTextShadow.color}`,
                                            })}
                                        />
                                    </div>
                                    <div
                                        className={`premium-banner__desc_wrap`}
                                    >
                                        <RichText.Content
                                            tagName="p"
                                            className={`premium-banner__desc`}
                                            value={desc}
                                            style={filterJsCss({
                                                color: descStyles[0].descColor,
                                                textShadow: `${descTextShadow.horizontal}px ${descTextShadow.vertical}px ${descTextShadow.blur}px ${descTextShadow.color}`,
                                            })}
                                        />
                                    </div>
                                </div>
                                {urlCheck && "" !== url && (
                                    <a
                                        className={`premium-banner__link`}
                                        href={url}
                                        target={target && "_blank"}
                                        rel="noopener"
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                )
            );
        },
    },
];

export default deprecatedContent;
