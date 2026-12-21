/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { useBlockProps, RichText } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import { filterJsCss } from "@pbg/helpers";

const deprecatedAttributes_2_2_10 = {
    blockId: {
        type: "string",
    },
    typography: {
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
        isStyle: true,
    },
    color: {
        type: "string",
        default: "#fff",
        isStyle: true,
    },
    backgroundColor: {
        type: "string",
        default: "var(--pbg-global-color1,#0085BA)",
        isStyle: true,
    },
    text: {
        type: "string",
        default: "New",
    },
    textWidth: {
        type: "object",
        default: {
            Desktop: "80",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    badgeSize: {
        type: "object",
        default: {
            Desktop: "130",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    position: {
        type: "string",
        default: "right",
        isStyle: true,
    },
    vOffset: {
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
    hOffset: {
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
    type: {
        type: "string",
        default: "triangle",
        isStyle: true,
    },
    badgeCircleSize: {
        type: "object",
        default: {
            Desktop: "4",
            Tablet: "",
            Mobile: "",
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
};

const deprecated = {
    attributes: deprecatedAttributes_2_2_10,

    isEligible: (oldAttributes) => {
        const attrs = [
            oldAttributes?.textWidth,
            oldAttributes?.badgeSize,
            oldAttributes?.badgeCircleSize,
        ];

        return attrs.some((attr) => attr && !attr?.unit);
    },

    migrate: (oldAttributes) => {
        let newAttributes = {
            textWidth: {
                Desktop: oldAttributes?.textWidth?.Desktop || "80",
                Tablet: oldAttributes?.textWidth?.Tablet || "",
                Mobile: oldAttributes?.textWidth?.Mobile || "",
                unit: "px",
            },

            badgeSize: {
                Desktop: oldAttributes?.badgeSize?.Desktop || "130",
                Tablet: oldAttributes?.badgeSize?.Tablet || "",
                Mobile: oldAttributes?.badgeSize?.Mobile || "",
                unit: "px",
            },

            badgeCircleSize: {
                Desktop: oldAttributes?.badgeCircleSize?.Desktop || "4",
                Tablet: oldAttributes?.badgeCircleSize?.Tablet || "",
                Mobile: oldAttributes?.badgeCircleSize?.Mobile || "",
                unit: "em",
            },
        };

        return Object.assign(oldAttributes, newAttributes);
    },

    save: ({ attributes, className }) => {
        const { blockId, color, text, position, backgroundColor, type } =
            attributes;

        const blockProps = useBlockProps.save({
            className: clsx(
                blockId,
                className,
                `premium-badge-${type} premium-badge-${position}`,
            ),
        });
        return (
            <div {...blockProps}>
                <div
                    className="premium-badge-wrap"
                    style={filterJsCss({
                        borderRightColor:
                            "right" === position
                                ? backgroundColor
                                : "transparent",
                        borderTopColor:
                            "left" === position
                                ? backgroundColor
                                : "transparent",
                    })}
                >
                    <RichText.Content
                        tagName="span"
                        value={text}
                        style={filterJsCss({
                            color: color,
                        })}
                    />
                </div>
            </div>
        );
    },
};

export default deprecated;
