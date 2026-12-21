/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * Wordpress dependencies
 */
import { useBlockProps, RichText } from "@wordpress/block-editor";

const attributes = {
    blockId: {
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
    text: {
        type: "string",
    },
    typography: {
        type: "object",
        default: {
            fontWeight: "",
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
    border: {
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
    textShadow: {
        type: "object",
        default: {
            color: "undefined",
            blur: "10",
            horizontal: "0",
            vertical: "0",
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
    color: {
        type: "string",
        default: "",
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
    textTag: {
        type: "string",
        default: "p",
    },
    classes: {
        type: "string",
        default: "",
    },
    rotateText: {
        type: "object",
        default: {
            Desktop: 0,
            Tablet: 0,
            Mobile: 0,
            unit: "deg",
        },
    },
};
const deprecatedContent = [
    {
        attributes: attributes,
        isEligible: (attributes) => {
            const unitValues = [
                attributes?.padding?.unit,
                attributes?.margin?.unit,
                attributes?.typography?.fontSize?.unit,
            ];

            return unitValues.some((unit) => unit && typeof unit !== "object");
        },
        migrate: (attributes) => {
            let newAttributes = {
                typography: {
                    fontWeight:
                        attributes?.typography?.fontWeight === "" ||
                        attributes?.typography?.fontWeight === undefined
                            ? "Default"
                            : attributes?.typography?.fontWeight,
                    fontStyle: attributes?.typography?.fontStyle,
                    letterSpacing: {
                        Desktop: attributes?.typography?.letterSpacing?.Desktop,
                        Tablet: attributes?.typography?.letterSpacing?.Tablet,
                        Mobile: attributes?.typography?.letterSpacing?.Mobile,
                        unit: "px",
                    },
                    fontFamily: attributes?.typography?.fontFamily,
                    lineHeight: {
                        Desktop: attributes?.typography?.lineHeight?.Desktop,
                        Tablet: attributes?.typography?.lineHeight?.Tablet,
                        Mobile: attributes?.typography?.lineHeight?.Mobile,
                        unit: "px",
                    },
                    textDecoration: attributes?.typography?.textDecoration,
                    textTransform: attributes?.typography?.textTransform,
                    fontSize: {
                        Desktop: attributes?.typography?.fontSize?.Desktop,
                        Tablet: attributes?.typography?.fontSize?.Tablet,
                        Mobile: attributes?.typography?.fontSize?.Mobile,
                        unit: {
                            Desktop: "px",
                            Tablet: "px",
                            Mobile: "px",
                        },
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
            };
            return Object.assign(attributes, newAttributes);
        },
        save: ({ attributes }) => {
            const {
                blockId,
                hideDesktop,
                hideTablet,
                hideMobile,
                text,
                textTag,
                classes,
            } = attributes;

            const blockProps = useBlockProps.save({
                className: clsx(blockId, `premium-text ${classes}`, {
                    ["premium-desktop-hidden"]: hideDesktop,
                    ["premium-tablet-hidden"]: hideTablet,
                    ["premium-mobile-hidden"]: hideMobile,
                }),
            });

            return (
                <div {...blockProps}>
                    <RichText.Content
                        tagName={textTag}
                        value={text}
                        className="premium-text-wrap"
                    />
                </div>
            );
        },
    },
];
export default deprecatedContent;
