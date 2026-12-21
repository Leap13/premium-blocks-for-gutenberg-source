/**
 * Wordpress dependencies
 */
import clsx from "clsx";
/**
 * Wordpress dependencies
 */
import { useBlockProps, InnerBlocks } from "@wordpress/block-editor";

const attributes = {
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
    align: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    groupAlign: {
        type: "string",
        default: "horizontal",
        isStyle: true,
    },
    iconsSize: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
            unit: "px",
        },
        isStyle: true,
    },
    groupIconMargin: {
        type: "object",
        default: {
            Desktop: {
                top: "0",
                right: "0",
                bottom: "0",
                left: "0",
            },
            Tablet: {
                top: "0",
                right: "0",
                bottom: "0",
                left: "0",
            },
            Mobile: {
                top: "0",
                right: "0",
                bottom: "0",
                left: "0",
            },
            unit: "px",
        },
        isStyle: true,
    },
    groupIconPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "0",
                right: "0",
                bottom: "0",
                left: "0",
            },
            Tablet: {
                top: "0",
                right: "0",
                bottom: "0",
                left: "0",
            },
            Mobile: {
                top: "0",
                right: "0",
                bottom: "0",
                left: "0",
            },
            unit: "px",
        },
        isStyle: true,
    },
    groupIconBorder: {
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
    groupIconColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    groupIconBack: {
        type: "string",
        default: "",
        isStyle: true,
    },
    groupIconHoverColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    groupIconHoverBack: {
        type: "string",
        default: "",
        isStyle: true,
    },
    hoversEffect: {
        type: "string",
        default: "none",
        context: true,
        isStyle: true,
    },
};

const deprecated = {
    attributes: attributes,
    isEligible(attributes) {
        const unitValues = [
            attributes?.iconsSize?.unit,
            attributes?.groupIconMargin?.unit,
            attributes?.groupIconPadding?.unit,
        ];

        return unitValues.some((unit) => unit && typeof unit !== "object");
    },
    migrate: (attributes) => {
        let newAttributes = {
            iconsSize: {
                Desktop: attributes?.iconsSize?.Desktop,
                Tablet: attributes?.iconsSize?.Tablet,
                Mobile: attributes?.iconsSize?.Mobile,
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
            groupIconMargin: {
                Desktop: {
                    top: attributes?.groupIconMargin?.Desktop?.top,
                    right: attributes?.groupIconMargin?.Desktop?.right,
                    bottom: attributes?.groupIconMargin?.Desktop?.bottom,
                    left: attributes?.groupIconMargin?.Desktop?.left,
                },
                Tablet: {
                    top: attributes?.groupIconMargin?.Tablet?.top,
                    right: attributes?.groupIconMargin?.Tablet?.right,
                    bottom: attributes?.groupIconMargin?.Tablet?.bottom,
                    left: attributes?.groupIconMargin?.Tablet?.left,
                },
                Mobile: {
                    top: attributes?.groupIconMargin?.Mobile?.top,
                    right: attributes?.groupIconMargin?.Mobile?.right,
                    bottom: attributes?.groupIconMargin?.Mobile?.bottom,
                    left: attributes?.groupIconMargin?.Mobile?.left,
                },
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
            groupIconPadding: {
                Desktop: {
                    top: attributes?.groupIconPadding?.Desktop?.top,
                    right: attributes?.groupIconPadding?.Desktop?.right,
                    bottom: attributes?.groupIconPadding?.Desktop?.bottom,
                    left: attributes?.groupIconPadding?.Desktop?.left,
                },
                Tablet: {
                    top: attributes?.groupIconPadding?.Tablet?.top,
                    right: attributes?.groupIconPadding?.Tablet?.right,
                    bottom: attributes?.groupIconPadding?.Tablet?.bottom,
                    left: attributes?.groupIconPadding?.Tablet?.left,
                },
                Mobile: {
                    top: attributes?.groupIconPadding?.Mobile?.top,
                    right: attributes?.groupIconPadding?.Mobile?.right,
                    bottom: attributes?.groupIconPadding?.Mobile?.bottom,
                    left: attributes?.groupIconPadding?.Mobile?.left,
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
        const { blockId, groupAlign, hideDesktop, hideTablet, hideMobile } =
            attributes;

        const blockProps = useBlockProps.save({
            className: clsx("premium-icon-group", blockId, {
                ["premium-desktop-hidden"]: hideDesktop,
                ["premium-tablet-hidden"]: hideTablet,
                ["premium-mobile-hidden"]: hideMobile,
            }),
        });

        return (
            <div {...blockProps}>
                <div
                    className={`premium-icon-group-container premium-icon-group-${groupAlign}`}
                >
                    <InnerBlocks.Content />
                </div>
            </div>
        );
    },
};

export default deprecated;
