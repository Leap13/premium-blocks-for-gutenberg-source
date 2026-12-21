/**
 * External dependencies
 */
import hexToRgba from "hex-to-rgba";
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import { filterJsCss } from "@pbg/helpers";

const className = "premium-container";

const attributes = {
    stretchSection: {
        type: "boolean",
        default: false,
    },
    innerWidthType: {
        type: "string",
        default: "boxed",
    },
    isUpdated: {
        type: "boolean",
        default: false,
    },
    horAlign: {
        type: "string",
        default: "center",
    },
    height: {
        type: "string",
        default: "min",
    },
    innerWidth: {
        type: "number",
    },
    minHeight: {
        type: "number",
    },
    minHeightUnit: {
        type: "string",
    },
    vPos: {
        type: "string",
        default: "top",
    },
    color: {
        type: "string",
    },
    opacity: {
        type: "number",
        default: "1",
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
    borderType: {
        type: "string",
        default: "none",
    },
    borderWidth: {
        type: "number",
        default: "1",
    },
    borderTop: {
        type: "number",
    },
    borderRight: {
        type: "number",
    },
    borderBottom: {
        type: "number",
    },
    borderLeft: {
        type: "number",
    },
    borderRadius: {
        type: "number",
    },
    borderColor: {
        type: "string",
    },
    marginTop: {
        type: "number",
    },
    marginBottom: {
        type: "number",
    },
    marginLeft: {
        type: "number",
    },
    marginRight: {
        type: "number",
    },
    marginUnit: {
        type: "string",
    },
    paddingTop: {
        type: "number",
    },
    paddingRight: {
        type: "number",
    },
    paddingBottom: {
        type: "number",
    },
    paddingLeft: {
        type: "number",
    },
    paddingUnit: {
        type: "string",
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
    shadowPosition: {
        type: "string",
        default: "",
    },
    block_id: {
        type: "string",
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
const new_Attributes = {
    containerStyles: {
        type: "array",
        default: [
            {
                containerBack: "",
                opacity: 1,
                backgroundImageID: "",
                backgroundImageURL: "",
                backgroundRepeat: "no-reapet",
                backgroundPosition: "top center",
                backgroundSize: "auto",
                fixed: false,
                borderType: "none",
                borderWidth: 1,
                borderRadius: "",
                borderColor: "",
                shadowColor: "",
                shadowBlur: "0",
                shadowHorizontal: "0",
                shadowVertical: "0",
                shadowPosition: "",
                marginUnit: "px",
                paddingUnit: "px",
                gradientColorOne: "",
                gradientLocationOne: "0",
                gradientColorTwo: "",
                gradientLocationTwo: "100",
                gradientType: "linear",
                gradientAngle: "180",
                gradientPosition: "center center",
            },
        ],
    },
};
const deprecated_Attributes = Object.assign(attributes, new_Attributes);

const new_Attributes_0_1 = {
    blockId: {
        type: "string",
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
    boxShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: " ",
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
    background: {
        type: "object",
        default: {
            backgroundType: "",
            backgroundColor: "",
            backgroundImageID: "",
            backgroundImageURL: "",
            backgroundPosition: "center center",
            backgroundRepeat: "repeat",
            backgroundSize: "auto",
            fixed: false,
            gradientLocationOne: "0",
            gradientColorTwo: "",
            gradientLocationTwo: "100",
            gradientAngle: "180",
            gradientPosition: "center center",
            gradientType: "linear",
        },
    },
};
const v2Attributes = {
    stretchSection: {
        type: "boolean",
        default: false,
    },
    innerWidthType: {
        type: "string",
        default: "boxed",
        isStyle: true,
    },
    isUpdated: {
        type: "boolean",
        default: false,
    },
    horAlign: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
        isStyle: true,
    },
    height: {
        type: "string",
        default: "min",
        isStyle: true,
    },
    innerWidth: {
        type: "number",
        isStyle: true,
    },
    minHeight: {
        type: "number",
        isStyle: true,
    },
    minHeightUnit: {
        type: "string",
        default: "px",
        isStyle: true,
    },
    vPos: {
        type: "string",
        default: "top",
        isStyle: true,
    },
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
        isStyle: true,
    },
    boxShadow: {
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
    background: {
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
    classes: {
        type: "string",
        default: "",
    },
};

const deprecatedAttributes2_2_12 = {
    stretchSection: {
        type: "boolean",
        default: false,
    },
    innerWidthType: {
        type: "string",
        default: "boxed",
        isStyle: true,
    },
    isUpdated: {
        type: "boolean",
        default: false,
    },
    horAlign: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    height: {
        type: "string",
        default: "min",
        isStyle: true,
    },
    innerWidth: {
        type: "number",
        isStyle: true,
    },
    minHeight: {
        type: "number",
        isStyle: true,
    },
    minHeightUnit: {
        type: "string",
        default: "px",
        isStyle: true,
    },
    vPos: {
        type: "string",
        default: "top",
        isStyle: true,
    },
    blockId: {
        type: "string",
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
    boxShadow: {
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
    background: {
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
    classes: {
        type: "string",
        default: "",
    },
};

const deprecatedContent = [
    {
        attributes: deprecatedAttributes2_2_12,
        isEligible: (oldAttributes) => {
            return (
                (oldAttributes?.innerWidth &&
                    typeof oldAttributes?.innerWidth !== "object") ||
                (oldAttributes?.minHeight &&
                    typeof oldAttributes?.minHeight !== "object" &&
                    oldAttributes?.minHeightUnit)
            );
        },
        migrate: (oldAttributes) => {
            return {
                ...oldAttributes,
                innerWidth: {
                    Desktop: oldAttributes?.innerWidth ?? 1140,
                    Tablet: "",
                    Mobile: "",
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                minHeight: {
                    Desktop: oldAttributes?.minHeight ?? "",
                    Tablet: "",
                    Mobile: "",
                    unit: {
                        Desktop: oldAttributes?.minHeightUnit ?? "px",
                        Tablet: oldAttributes?.minHeightUnit ?? "px",
                        Mobile: oldAttributes?.minHeightUnit ?? "px",
                    },
                },
            };
        },
        save: (props) => {
            const { className } = props;

            const {
                stretchSection,
                innerWidthType,
                height,
                innerWidth,
                minHeight,
                minHeightUnit,
                vPos,
                blockId,
                boxShadow,
                border,
                classes,
            } = props.attributes;

            return (
                <div
                    {...useBlockProps.save({
                        className: clsx(
                            className,
                            `${blockId} premium-section premium-section__stretch_${stretchSection} premium-section__${innerWidthType} ${classes}`,
                            `${stretchSection ? "alignfull" : ""}`,
                        ),
                    })}
                    style={filterJsCss({
                        minHeight:
                            "fit" === height
                                ? "100vh"
                                : minHeight + minHeightUnit,
                        borderColor: border?.borderColor,
                        borderStyle: border?.borderType,
                        boxShadow: `${boxShadow?.horizontal}px ${boxShadow?.vertical}px ${boxShadow?.blur}px ${boxShadow?.color} ${boxShadow?.position}`,
                    })}
                >
                    <div
                        className={`premium-section__content_wrap premium-section__${vPos}`}
                        style={filterJsCss({
                            maxWidth:
                                "boxed" == innerWidthType && stretchSection
                                    ? innerWidth
                                        ? innerWidth + "px"
                                        : "1140px"
                                    : "100%",
                            minHeight:
                                "fit" === height
                                    ? "100vh"
                                    : minHeight + minHeightUnit,
                        })}
                    >
                        <div
                            className={`premium-section__content_inner premium-section__content_inner-variations`}
                        >
                            <InnerBlocks.Content />
                        </div>
                    </div>
                </div>
            );
        },
    },
    {
        attributes: v2Attributes,
        isEligible: (oldAttributes) => {
            return (
                (oldAttributes?.padding?.unit &&
                    typeof oldAttributes?.padding?.unit !== "object") ||
                (oldAttributes?.margin?.unit &&
                    typeof oldAttributes?.margin?.unit !== "object")
            );
        },
        migrate: (oldAttributes) => {
            const newAttributes = {
                margin: {
                    Desktop: {
                        top: oldAttributes?.margin?.Desktop?.top,
                        right: oldAttributes?.margin?.Desktop?.right,
                        bottom: oldAttributes?.margin?.Desktop?.bottom,
                        left: oldAttributes?.margin?.Desktop?.left,
                    },
                    Tablet: {
                        top: oldAttributes?.margin?.Tablet?.top,
                        right: oldAttributes?.margin?.Tablet?.right,
                        bottom: oldAttributes?.margin?.Tablet?.bottom,
                        left: oldAttributes?.margin?.Tablet?.left,
                    },
                    Mobile: {
                        top: oldAttributes?.margin?.Mobile?.top,
                        right: oldAttributes?.margin?.Mobile?.right,
                        bottom: oldAttributes?.margin?.Mobile?.bottom,
                        left: oldAttributes?.margin?.Mobile?.left,
                    },
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                padding: {
                    Desktop: {
                        top: oldAttributes?.padding?.Desktop?.top,
                        right: oldAttributes?.padding?.Desktop?.right,
                        bottom: oldAttributes?.padding?.Desktop?.bottom,
                        left: oldAttributes?.padding?.Desktop?.left,
                    },
                    Tablet: {
                        top: oldAttributes?.padding?.Tablet?.top,
                        right: oldAttributes?.padding?.Tablet?.right,
                        bottom: oldAttributes?.padding?.Tablet?.bottom,
                        left: oldAttributes?.padding?.Tablet?.left,
                    },
                    Mobile: {
                        top: oldAttributes?.padding?.Mobile?.top,
                        right: oldAttributes?.padding?.Mobile?.right,
                        bottom: oldAttributes?.padding?.Mobile?.bottom,
                        left: oldAttributes?.padding?.Mobile?.left,
                    },
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
            };
            return Object.assign(oldAttributes, newAttributes);
        },
        save: (props) => {
            const { className } = props;

            const {
                stretchSection,
                innerWidthType,
                height,
                innerWidth,
                minHeight,
                minHeightUnit,
                vPos,
                blockId,
                hideDesktop,
                hideTablet,
                hideMobile,
                boxShadow,
                border,
                classes,
            } = props.attributes;

            return (
                <div
                    {...useBlockProps.save({
                        className: clsx(
                            className,
                            `${blockId} premium-container premium-container__stretch_${stretchSection} premium-container__${innerWidthType} ${classes}`,
                            {
                                " premium-desktop-hidden": hideDesktop,
                                " premium-tablet-hidden": hideTablet,
                                " premium-mobile-hidden": hideMobile,
                            },
                        ),
                    })}
                    style={filterJsCss({
                        minHeight:
                            "fit" === height
                                ? "100vh"
                                : minHeight + minHeightUnit,
                        borderColor: border?.borderColor,
                        borderStyle: border?.borderType,
                        boxShadow: `${boxShadow?.horizontal}px ${boxShadow?.vertical}px ${boxShadow?.blur}px ${boxShadow?.color} ${boxShadow?.position}`,
                    })}
                >
                    <div
                        className={`premium-container__content_wrap premium-container__${vPos}`}
                        style={filterJsCss({
                            maxWidth:
                                "boxed" == innerWidthType && stretchSection
                                    ? innerWidth
                                        ? innerWidth + "px"
                                        : "1140px"
                                    : "100%",
                            minHeight:
                                "fit" === height
                                    ? "100vh"
                                    : minHeight + minHeightUnit,
                        })}
                    >
                        <div
                            className={`premium-container__content_inner premium-container__content_inner-variations`}
                        >
                            <InnerBlocks.Content />
                        </div>
                    </div>
                </div>
            );
        },
    },
    {
        attributes: Object.assign(deprecated_Attributes, new_Attributes_0_1),
        migrate: (attributes) => {
            const newAttributes = {
                blockId: attributes.block_id
                    ? `premium-container-${attributes.block_id.split("-")[6]}`
                    : "",
                horAlign: {
                    Desktop: attributes?.horAlign || "center",
                    Tablet: attributes?.horAlign || "center",
                    Mobile: attributes?.horAlign || "center",
                },
                padding: {
                    Desktop: {
                        top: attributes?.paddingTop,
                        right: attributes?.paddingRight,
                        bottom: attributes?.paddingBottom,
                        left: attributes?.paddingLeft,
                    },
                    Tablet: {
                        top: attributes?.paddingTTablet,
                        right: attributes?.paddingRTablet,
                        bottom: attributes?.paddingBTablet,
                        left: attributes?.paddingLTablet,
                    },
                    Mobile: {
                        top: attributes?.paddingTMobile,
                        right: attributes?.paddingRMobile,
                        bottom: attributes?.paddingBMobile,
                        left: attributes?.paddingLMobile,
                    },
                    unit: "px",
                },
                margin: {
                    Desktop: {
                        top: attributes?.marginTop,
                        right: attributes?.marginRight,
                        bottom: attributes.marginBottom,
                        left: attributes.marginLeft,
                    },
                    Tablet: {
                        top: attributes?.marginTTablet,
                        right: attributes?.marginRTablet,
                        bottom: attributes?.marginBTablet,
                        left: attributes?.marginLTablet,
                    },
                    Mobile: {
                        top: attributes?.marginTMobile,
                        right: attributes?.marginRMobile,
                        bottom: attributes?.marginBMobile,
                        left: attributes?.marginLMobile,
                    },
                    unit: "px",
                },
                boxShadow: {
                    color: attributes?.containerStyles[0].shadowColor,
                    blur: attributes?.containerStyles[0].shadowBlur,
                    horizontal: attributes?.containerStyles[0].shadowHorizontal,
                    vertical: attributes?.containerStyles[0].shadowVertical,
                    position: attributes?.containerStyles[0].shadowPosition,
                },
                border: {
                    borderType:
                        attributes?.containerStyle[0].borderStyle || "none",
                    borderColor: attributes?.containerStyles[0].borderColor,
                    borderWidth: {
                        Desktop: {
                            top: attributes?.borderTop,
                            right: attributes?.borderRight,
                            bottom: attributes?.borderBottom,
                            left: attributes?.borderLeft,
                        },
                        Tablet: {
                            top: "",
                            right: "",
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
                            top: attributes?.containerStyle[0].borderRadius,
                            right: attributes?.containerStyle[0].borderRadius,
                            bottom: attributes?.containerStyle[0].borderRadius,
                            left: attributes?.containerStyle[0].borderRadius,
                        },
                        Tablet: {
                            top: "",
                            right: "",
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
                background: {
                    backgroundType: attributes?.backgroundType,
                    backgroundColor:
                        attributes?.containerStyles[0].containerBack,
                    backgroundImageID:
                        attributes?.containerStyles[0].backgroundImageID,
                    backgroundImageURL:
                        attributes?.containerStyles[0].backgroundImageURL,
                    backgroundPosition:
                        attributes?.containerStyle[0].backgroundPosition ||
                        "center center",
                    backgroundRepeat:
                        attributes?.containerStyles[0].backgroundRepeat ||
                        "repeat",
                    backgroundSize:
                        attributes?.containerStyles[0].backgroundSize || "auto",
                    fixed: attributes?.containerStyles[0].fixed,
                    gradientLocationOne:
                        attributes?.containerStyles[0].gradientLocationOne ||
                        "0",
                    gradientColorTwo:
                        attributes?.containerStyles[0].gradientColorTwo,
                    gradientLocationTwo:
                        attributes?.containerStyles[0].gradientLocationTwo ||
                        "100",
                    gradientAngle:
                        attributes?.containerStyles[0].gradientAngle || "180",
                    gradientPosition:
                        attributes?.containerStyles[0].gradientPosition ||
                        "center center",
                    gradientType:
                        attributes?.containerStyles[0].gradientType || "linear",
                },
            };
            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
            const {
                stretchSection,
                innerWidthType,
                isUpdated,
                horAlign,
                height,
                innerWidth,
                minHeight,
                minHeightUnit,
                vPos,
                hideDesktop,
                hideTablet,
                hideMobile,
                containerStyles,
                borderTop,
                borderRight,
                borderBottom,
                borderLeft,
                backgroundType,
            } = props.attributes;

            let btnGrad, btnGrad2, btnbg;
            if (undefined !== backgroundType && "gradient" === backgroundType) {
                btnGrad =
                    "transparent" === containerStyles[0].containerBack ||
                    undefined === containerStyles[0].containerBack
                        ? "rgba(255,255,255,0)"
                        : containerStyles[0].containerBack;
                btnGrad2 =
                    undefined !== containerStyles[0].gradientColorTwo &&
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
                    className={`${className} premium-container__stretch_${stretchSection} premium-container__${innerWidthType} ${hideDesktop} ${hideTablet} ${hideMobile}`}
                    style={{
                        textAlign: horAlign,
                        minHeight:
                            "fit" === height
                                ? "100vh"
                                : minHeight + minHeightUnit,
                        backgroundColor:
                            backgroundType === "solid"
                                ? containerStyles[0].containerBack
                                : "transparent",
                        borderStyle: containerStyles[0].borderType,
                        borderWidth: isUpdated
                            ? `${borderTop}px ${borderRight}px ${borderBottom}px ${borderLeft}px`
                            : containerStyles[0].borderWidth + "px",
                        borderRadius: containerStyles[0].borderRadius + "px",
                        borderColor: containerStyles[0].borderColor,
                        backgroundImage: btnbg,
                        backgroundRepeat: containerStyles[0].backgroundRepeat,
                        backgroundPosition:
                            containerStyles[0].backgroundPosition,
                        backgroundSize: containerStyles[0].backgroundSize,
                        backgroundAttachment: containerStyles[0].fixed
                            ? "fixed"
                            : "unset",
                        boxShadow: `${containerStyles[0].shadowHorizontal}px ${containerStyles[0].shadowVertical}px ${containerStyles[0].shadowBlur}px ${containerStyles[0].shadowColor} ${containerStyles[0].shadowPosition}`,
                    }}
                >
                    <div
                        className={`premium-container__content_wrap premium-container__${vPos}`}
                        style={{
                            maxWidth:
                                "boxed" == innerWidthType && stretchSection
                                    ? innerWidth
                                        ? innerWidth + "px"
                                        : "1140px"
                                    : "100%",
                            minHeight:
                                "fit" === height
                                    ? "100vh"
                                    : minHeight + minHeightUnit,
                        }}
                    >
                        <div className={`premium-container__content_inner`}>
                            <InnerBlocks.Content />
                        </div>
                    </div>
                </div>
            );
        },
    },
    {
        attributes: deprecated_Attributes,
        save: (props) => {
            const {
                stretchSection,
                innerWidthType,
                isUpdated,
                horAlign,
                height,
                innerWidth,
                minHeight,
                minHeightUnit,
                vPos,
                hideDesktop,
                hideTablet,
                hideMobile,
                containerStyles,
                borderTop,
                borderRight,
                borderBottom,
                borderLeft,
                backgroundType,
            } = props.attributes;

            let btnGrad, btnGrad2, btnbg;
            if (undefined !== backgroundType && "gradient" === backgroundType) {
                btnGrad =
                    "transparent" === containerStyles[0].containerBack ||
                    undefined === containerStyles[0].containerBack
                        ? "rgba(255,255,255,0)"
                        : containerStyles[0].containerBack;
                btnGrad2 =
                    undefined !== containerStyles[0].gradientColorTwo &&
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
                    className={`${className} premium-container__stretch_${stretchSection} premium-container__${innerWidthType} ${hideDesktop} ${hideTablet} ${hideMobile}`}
                    style={{
                        textAlign: horAlign,
                        minHeight:
                            "fit" === height
                                ? "100vh"
                                : minHeight + minHeightUnit,
                        backgroundColor:
                            backgroundType === "solid"
                                ? containerStyles[0].containerBack
                                : "transparent",
                        borderStyle: containerStyles[0].borderType,
                        borderWidth: isUpdated
                            ? `${borderTop}px ${borderRight}px ${borderBottom}px ${borderLeft}px`
                            : containerStyles[0].borderWidth + "px",
                        borderRadius: containerStyles[0].borderRadius + "px",
                        borderColor: containerStyles[0].borderColor,
                        backgroundImage: btnbg,
                        backgroundRepeat: containerStyles[0].backgroundRepeat,
                        backgroundPosition:
                            containerStyles[0].backgroundPosition,
                        backgroundSize: containerStyles[0].backgroundSize,
                        backgroundAttachment: containerStyles[0].fixed
                            ? "fixed"
                            : "unset",
                        boxShadow: `${containerStyles[0].shadowHorizontal}px ${containerStyles[0].shadowVertical}px ${containerStyles[0].shadowBlur}px ${containerStyles[0].shadowColor} ${containerStyles[0].shadowPosition}`,
                    }}
                >
                    <div
                        className={`premium-container__content_wrap premium-container__${vPos}`}
                        style={{
                            maxWidth:
                                "boxed" == innerWidthType && stretchSection
                                    ? innerWidth
                                        ? innerWidth + "px"
                                        : "1140px"
                                    : "100%",
                        }}
                    >
                        <div className={`premium-container__content_inner`}>
                            <InnerBlocks.Content />
                        </div>
                    </div>
                </div>
            );
        },
    },
    {
        attributes,
        migrate: (attributes) => {
            const newAttributes = {
                containerStyles: [
                    {
                        containerBack: attributes.color,
                        opacity: attributes.opacity,
                        backgroundImageID: attributes.imageID,
                        backgroundImageURL: attributes.imageURL,
                        backgroundRepeat: attributes.backgroundRepeat,
                        backgroundPosition: attributes.backgroundPosition,
                        backgroundSize: attributes.backgroundSize,
                        fixed: attributes.fixed,
                        borderType: attributes.borderType,
                        borderWidth: attributes.borderWidth,
                        borderRadius: attributes.borderRadius,
                        borderColor: attributes.borderColor,
                        shadowColor: attributes.shadowColor,
                        shadowBlur: attributes.shadowBlur,
                        shadowHorizontal: attributes.shadowHorizontal,
                        shadowVertical: attributes.shadowVertical,
                        shadowPosition: attributes.shadowPosition,
                        marginUnit: attributes.marginUnit,
                        paddingUnit: attributes.paddingUnit,
                        gradientColorOne: "",
                        gradientLocationOne: "0",
                        gradientColorTwo: "",
                        gradientLocationTwo: "100",
                        gradientType: "linear",
                        gradientAngle: "180",
                        gradientPosition: "center center",
                    },
                ],
                backgroundType: "solid",
                marginTTablet: "",
                marginRTablet: "",
                marginBTablet: "",
                marginLTablet: "",
                marginTMobile: "",
                marginRMobile: "",
                marginBMobile: "",
                marginLMobile: "",
                paddingTTablet: "",
                paddingRTablet: "",
                paddingBTablet: "",
                paddingLTablet: "",
                paddingTMobile: "",
                paddingRMobile: "",
                paddingLMobile: "",
                paddingBMobile: "",
            };
            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
            const {
                isUpdated,
                stretchSection,
                horAlign,
                innerWidthType,
                innerWidth,
                height,
                vPos,
                minHeight,
                minHeightUnit,
                color,
                opacity,
                imageURL,
                fixed,
                backgroundRepeat,
                backgroundPosition,
                backgroundSize,
                borderType,
                borderWidth,
                borderTop,
                borderRight,
                borderBottom,
                borderLeft,
                borderColor,
                borderRadius,
                marginTop,
                marginBottom,
                marginLeft,
                marginRight,
                marginUnit,
                paddingTop,
                paddingRight,
                paddingBottom,
                paddingLeft,
                paddingUnit,
                shadowBlur,
                shadowColor,
                shadowHorizontal,
                shadowVertical,
                shadowPosition,
                hideDesktop,
                hideTablet,
                hideMobile,
            } = props.attributes;

            return (
                <div
                    className={`${className} premium-container__stretch_${stretchSection} premium-container__${innerWidthType} ${hideDesktop} ${hideTablet} ${hideMobile}`}
                    style={{
                        textAlign: horAlign,
                        minHeight:
                            "fit" === height
                                ? "100vh"
                                : minHeight + minHeightUnit,
                        backgroundColor: color
                            ? hexToRgba(color, opacity)
                            : "transparent",
                        borderStyle: borderType,
                        borderWidth: isUpdated
                            ? `${borderTop}px ${borderRight}px ${borderBottom}px ${borderLeft}px`
                            : borderWidth + "px",
                        borderRadius: borderRadius + "px",
                        borderColor,
                        backgroundImage: `url('${imageURL}')`,
                        backgroundRepeat,
                        backgroundPosition,
                        backgroundSize,
                        backgroundAttachment: fixed ? "fixed" : "unset",
                        marginTop: marginTop + marginUnit,
                        marginBottom: marginBottom + marginUnit,
                        marginLeft: marginLeft + marginUnit,
                        marginRight: marginRight + marginUnit,
                        paddingTop: paddingTop + paddingUnit,
                        paddingBottom: paddingBottom + paddingUnit,
                        paddingLeft: paddingLeft + paddingUnit,
                        paddingRight: paddingRight + paddingUnit,
                        boxShadow: `${shadowHorizontal}px ${shadowVertical}px ${shadowBlur}px ${shadowColor} ${shadowPosition}`,
                    }}
                >
                    <div
                        className={`premium-container__content_wrap premium-container__${vPos}`}
                        style={{
                            maxWidth:
                                "boxed" == innerWidthType && stretchSection
                                    ? innerWidth
                                        ? innerWidth + "px"
                                        : "1140px"
                                    : "100%",
                        }}
                    >
                        <div className={`premium-container__content_inner`}>
                            <InnerBlocks.Content />
                        </div>
                    </div>
                </div>
            );
        },
    },
    {
        attributes,

        save: (props) => {
            const {
                stretchSection,
                horAlign,
                innerWidthType,
                innerWidth,
                height,
                vPos,
                minHeight,
                color,
                imageURL,
                fixed,
                backgroundRepeat,
                backgroundPosition,
                backgroundSize,
                borderType,
                borderWidth,
                borderColor,
                borderRadius,
                marginTop,
                marginBottom,
                marginLeft,
                marginRight,
                marginUnit,
                paddingTop,
                paddingRight,
                paddingBottom,
                paddingLeft,
                paddingUnit,
                shadowBlur,
                shadowColor,
                shadowHorizontal,
                shadowVertical,
                shadowPosition,
            } = props.attributes;
            return (
                <div
                    className={`${className} ${className}__stretch_${stretchSection} ${className}__${innerWidthType}`}
                    style={{
                        textAlign: horAlign,
                        minHeight: "fit" === height ? "100vh" : minHeight,
                        backgroundColor: color,
                        border: borderType,
                        borderWidth: borderWidth + "px",
                        borderRadius: borderRadius + "px",
                        borderColor,
                        backgroundImage: `url('${imageURL}')`,
                        backgroundRepeat,
                        backgroundPosition,
                        backgroundSize,
                        backgroundAttachment: fixed ? "fixed" : "unset",
                        marginTop: marginTop + marginUnit,
                        marginBottom: marginBottom + marginUnit,
                        marginLeft: marginLeft + marginUnit,
                        marginRight: marginRight + marginUnit,
                        paddingTop: paddingTop + paddingUnit,
                        paddingBottom: paddingBottom + paddingUnit,
                        paddingLeft: paddingLeft + paddingUnit,
                        paddingRight: paddingRight + paddingUnit,
                        boxShadow: `${shadowHorizontal}px ${shadowVertical}px ${shadowBlur}px ${shadowColor} ${shadowPosition}`,
                    }}
                >
                    <div
                        className={`${className}__content_wrap ${className}__${vPos}`}
                        style={{
                            maxWidth:
                                "boxed" == innerWidthType && stretchSection
                                    ? innerWidth
                                        ? innerWidth + "px"
                                        : "1140px"
                                    : "100%",
                        }}
                    >
                        <div className={`${className}__content_inner`}>
                            <InnerBlocks.Content />
                        </div>
                    </div>
                </div>
            );
        },
    },
    {
        attributes,
        migrate: (attributes) => {
            const newAttributes = {
                marginUnit: "",
            };
            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
            const {
                stretchSection,
                horAlign,
                innerWidthType,
                innerWidth,
                height,
                vPos,
                minHeight,
                color,
                imageURL,
                fixed,
                backgroundRepeat,
                backgroundPosition,
                backgroundSize,
                borderType,
                borderWidth,
                borderColor,
                borderRadius,
                marginTop,
                marginBottom,
                marginLeft,
                marginRight,
                paddingTop,
                paddingRight,
                paddingBottom,
                paddingLeft,
                paddingUnit,
                shadowBlur,
                shadowColor,
                shadowHorizontal,
                shadowVertical,
                shadowPosition,
            } = props.attributes;
            return (
                <div
                    className={`${className} ${className}__stretch_${stretchSection} ${className}__${innerWidthType}`}
                    style={{
                        textAlign: horAlign,
                        minHeight: "fit" === height ? "100vh" : minHeight,
                        backgroundColor: color,
                        border: borderType,
                        borderWidth: borderWidth + "px",
                        borderRadius: borderRadius + "px",
                        borderColor,
                        backgroundImage: `url('${imageURL}')`,
                        backgroundRepeat,
                        backgroundPosition,
                        backgroundSize,
                        backgroundAttachment: fixed ? "fixed" : "unset",
                        marginTop: marginTop + "px",
                        marginBottom: marginBottom + "px",
                        marginLeft: marginLeft + "px",
                        marginRight: marginRight + "px",
                        paddingTop: paddingTop + paddingUnit,
                        paddingBottom: paddingBottom + paddingUnit,
                        paddingLeft: paddingLeft + paddingUnit,
                        paddingRight: paddingRight + paddingUnit,
                        boxShadow: `${shadowHorizontal}px ${shadowVertical}px ${shadowBlur}px ${shadowColor} ${shadowPosition}`,
                    }}
                >
                    <div
                        className={`${className}__content_wrap ${className}__${vPos}`}
                        style={{
                            maxWidth:
                                "boxed" == innerWidthType && stretchSection
                                    ? innerWidth
                                        ? innerWidth + "px"
                                        : "1140px"
                                    : "100%",
                        }}
                    >
                        <div className={`${className}__content_inner`}>
                            <InnerBlocks.Content />
                        </div>
                    </div>
                </div>
            );
        },
    },
    {
        attributes,
        migrate: (attributes) => {
            const newAttributes = {
                paddingUnit: "",
            };
            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
            const {
                stretchSection,
                horAlign,
                innerWidthType,
                innerWidth,
                height,
                vPos,
                minHeight,
                color,
                imageURL,
                fixed,
                backgroundRepeat,
                backgroundPosition,
                backgroundSize,
                borderType,
                borderWidth,
                borderColor,
                borderRadius,
                marginTop,
                marginBottom,
                marginLeft,
                marginRight,
                paddingTop,
                paddingRight,
                paddingBottom,
                paddingLeft,
                shadowBlur,
                shadowColor,
                shadowHorizontal,
                shadowVertical,
                shadowPosition,
            } = props.attributes;
            return (
                <div
                    className={`${className} ${className}__stretch_${stretchSection} ${className}__${innerWidthType}`}
                    style={{
                        textAlign: horAlign,
                        minHeight: "fit" === height ? "100vh" : minHeight,
                        backgroundColor: color,
                        border: borderType,
                        borderWidth: borderWidth + "px",
                        borderRadius: borderRadius + "px",
                        borderColor,
                        backgroundImage: `url('${imageURL}')`,
                        backgroundRepeat,
                        backgroundPosition,
                        backgroundSize,
                        backgroundAttachment: fixed ? "fixed" : "unset",
                        marginTop: marginTop + "px",
                        marginBottom: marginBottom + "px",
                        paddingTop: paddingTop + "px",
                        marginLeft: marginLeft + "px",
                        marginRight: marginRight + "px",
                        paddingBottom: paddingBottom + "px",
                        paddingLeft: paddingLeft + "px",
                        paddingRight: paddingRight + "px",
                        boxShadow: `${shadowHorizontal}px ${shadowVertical}px ${shadowBlur}px ${shadowColor} ${shadowPosition}`,
                    }}
                >
                    <div
                        className={`${className}__content_wrap ${className}__${vPos}`}
                        style={{
                            maxWidth:
                                "boxed" == innerWidthType && stretchSection
                                    ? innerWidth
                                        ? innerWidth + "px"
                                        : "1140px"
                                    : "100%",
                        }}
                    >
                        <div className={`${className}__content_inner`}>
                            <InnerBlocks.Content />
                        </div>
                    </div>
                </div>
            );
        },
    },
    {
        attributes,
        save: (props) => {
            const {
                horAlign,
                innerWidth,
                height,
                vPos,
                minHeight,
                color,
                imageURL,
                fixed,
                backgroundRepeat,
                backgroundPosition,
                backgroundSize,
                borderType,
                borderWidth,
                borderColor,
                borderRadius,
                marginTop,
                marginBottom,
                marginLeft,
                marginRight,
                paddingTop,
                paddingRight,
                paddingBottom,
                paddingLeft,
                shadowBlur,
                shadowColor,
                shadowHorizontal,
                shadowVertical,
                shadowPosition,
            } = props.attributes;
            return (
                <div
                    className={className}
                    style={{
                        textAlign: horAlign,
                        height: "fit" === height ? "100vh" : minHeight,
                        backgroundColor: color,
                        border: borderType,
                        borderWidth: borderWidth + "px",
                        borderRadius: borderRadius + "px",
                        borderColor,
                        backgroundImage: `url('${imageURL}')`,
                        backgroundRepeat,
                        backgroundPosition,
                        backgroundSize,
                        backgroundAttachment: fixed ? "fixed" : "unset",
                        marginTop: marginTop + "px",
                        marginBottom: marginBottom + "px",
                        paddingTop: paddingTop + "px",
                        marginLeft: marginLeft + "px",
                        marginRight: marginRight + "px",
                        paddingBottom: paddingBottom + "px",
                        paddingLeft: paddingLeft + "px",
                        paddingRight: paddingRight + "px",
                        boxShadow: `${shadowHorizontal}px ${shadowVertical}px ${shadowBlur}px ${shadowColor} ${shadowPosition}`,
                    }}
                >
                    <div
                        className={`${className}__content_wrap ${className}__${vPos}`}
                        style={{
                            width: innerWidth ? innerWidth + "%" : "100%",
                        }}
                    >
                        <div className={`${className}__content_inner`}>
                            <InnerBlocks.Content />
                        </div>
                    </div>
                </div>
            );
        },
    },
];

export default deprecatedContent;
