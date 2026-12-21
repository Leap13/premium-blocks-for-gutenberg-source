/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * Wordpress depdencnies
 */
import { useBlockProps, InnerBlocks } from "@wordpress/block-editor";

const attributes = {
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
    hideDesktop: {
        type: "boolean",
        default: false,
    },
    classMigrate: {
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
    typography: {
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
    groupMargin: {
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
    groupPadding: {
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
    groupAlign: {
        type: "object",
        default: {
            Desktop: "horizontal",
            Tablet: "horizontal",
            Mobile: "horizontal",
        },
        isStyle: true,
    },
    buttonGap: {
        type: "object",
        default: {
            Desktop: "10",
            Tablet: "10",
            Mobile: "10",
        },
        isStyle: true,
    },
};

const deprecatedAttribtues_2_2_9 = {
    blockId: {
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
    classMigrate: {
        type: "boolean",
        default: false,
    },
    typography: {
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
    groupMargin: {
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
    groupPadding: {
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
    groupAlign: {
        type: "object",
        default: {
            Desktop: "horizontal",
            Tablet: "horizontal",
            Mobile: "horizontal",
        },
        isStyle: true,
    },
    buttonGap: {
        type: "object",
        default: {
            Desktop: "10",
            Tablet: "10",
            Mobile: "10",
        },
        isStyle: true,
    },
};

const deprecatedContent = [
    {
        attributes: deprecatedAttribtues_2_2_9,
        isEligible: (attributes) => {
            return attributes?.buttonGap && !attributes?.buttonGap?.unit;
        },
        migrate: (attributes) => {
            let newAttributes = {
                buttonGap: {
                    Desktop: attributes?.buttonGap?.Desktop || "10",
                    Tablet: attributes?.buttonGap?.Tablet || "",
                    Mobile: attributes?.buttonGap?.Mobile || "",
                    unit: "px",
                },
            };
            return Object.assign(attributes, newAttributes);
        },
        save: ({ attributes, className }) => {
            const { blockId } = attributes;

            const blockProps = useBlockProps.save({
                className: clsx("premium-button-group", blockId, className, {}),
            });

            return (
                <div {...blockProps}>
                    <div
                        className={`premium-button-group_wrap premium-button-group-class-css`}
                    >
                        <InnerBlocks.Content />
                    </div>
                </div>
            );
        },
    },
    {
        attributes: attributes,
        isEligible: (attributes) => {
            const unitValues = [
                attributes?.groupPadding?.unit,
                attributes?.groupMargin?.unit,
                attributes?.typography?.fontSize?.unit,
            ];

            return unitValues.some((unit) => unit && typeof unit !== "object");
        },
        migrate: (attributes) => {
            let newAttributes = {
                typography: {
                    fontWeight: attributes?.typography?.fontWeight,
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
                groupMargin: {
                    Desktop: {
                        top: attributes?.groupMargin?.Desktop?.top,
                        right: attributes?.groupMargin?.Desktop?.right,
                        bottom: attributes?.groupMargin?.Desktop?.bottom,
                        left: attributes?.groupMargin?.Desktop?.left,
                    },
                    Tablet: {
                        top: attributes?.groupMargin?.Tablet?.top,
                        right: attributes?.groupMargin?.Tablet?.right,
                        bottom: attributes?.groupMargin?.Tablet?.bottom,
                        left: attributes?.groupMargin?.Tablet?.left,
                    },
                    Mobile: {
                        top: attributes?.groupMargin?.Mobile?.top,
                        right: attributes?.groupMargin?.Mobile?.right,
                        bottom: attributes?.groupMargin?.Mobile?.bottom,
                        left: attributes?.groupMargin?.Mobile?.left,
                    },
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                groupPadding: {
                    Desktop: {
                        top: attributes?.groupPadding?.Desktop?.top,
                        right: attributes?.groupPadding?.Desktop?.right,
                        bottom: attributes?.groupPadding?.Desktop?.bottom,
                        left: attributes?.groupPadding?.Desktop?.left,
                    },
                    Tablet: {
                        top: attributes?.groupPadding?.Tablet?.top,
                        right: attributes?.groupPadding?.Tablet?.right,
                        bottom: attributes?.groupPadding?.Tablet?.bottom,
                        left: attributes?.groupPadding?.Tablet?.left,
                    },
                    Mobile: {
                        top: attributes?.groupPadding?.Mobile?.top,
                        right: attributes?.groupPadding?.Mobile?.right,
                        bottom: attributes?.groupPadding?.Mobile?.bottom,
                        left: attributes?.groupPadding?.Mobile?.left,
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
            const { blockId, hideDesktop, hideTablet, hideMobile } = attributes;
            const blockProps = useBlockProps.save({
                className: clsx("premium-button-group", blockId, {
                    ["premium-desktop-hidden"]: hideDesktop,
                    ["premium-tablet-hidden"]: hideTablet,
                    ["premium-mobile-hidden"]: hideMobile,
                }),
            });

            return (
                <div {...blockProps}>
                    <div
                        className={`premium-button-group_wrap premium-button-group-class-css`}
                    >
                        <InnerBlocks.Content />
                    </div>
                </div>
            );
        },
    },
];

export default deprecatedContent;
