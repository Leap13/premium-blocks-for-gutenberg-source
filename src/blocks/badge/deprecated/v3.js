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
    },
    color: {
        type: "string",
        default: "#fff",
    },
    backgroundColor: {
        type: "string",
        default: "var(--pbg-global-color1,#0085BA)",
    },
    text: {
        type: "string",
        default: "Popular",
    },
    textWidth: {
        type: "number",
    },
    badgeSize: {
        type: "number",
    },
    position: {
        type: "string",
        default: "right",
    },
    vOffset: {
        type: "number",
    },
    hOffset: {
        type: "number",
    },
};

const deprecated = {
    attributes: attributes,
    isEligible(attributes) {
        return (
            attributes?.typography?.fontSize?.unit &&
            typeof attributes?.typography?.fontSize?.unit !== "object"
        );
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
        };
        return Object.assign(attributes, newAttributes);
    },
    save: ({ attributes }) => {
        const {
            blockId,
            hideDesktop,
            hideTablet,
            hideMobile,
            color,
            typography,
            text,
            position,
            vOffset,
            hOffset,
            backgroundColor,
            textWidth,
            badgeSize,
        } = attributes;

        const blockProps = useBlockProps.save({
            className: clsx(blockId, `premium-badge-${position}`, {
                ["premium-desktop-hidden"]: hideDesktop,
                ["premium-tablet-hidden"]: hideTablet,
                ["premium-mobile-hidden"]: hideMobile,
            }),
            style: {
                top: `${vOffset || 0}px`,
                [position]: `${hOffset || 0}px`,
            },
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
                        borderBottomWidth:
                            "right" === position && `${badgeSize}px`,
                        borderRightWidth: `${badgeSize}px`,
                        borderTopWidth: "left" === position && `${badgeSize}px`,
                    })}
                >
                    <RichText.Content
                        tagName="span"
                        value={text}
                        style={filterJsCss({
                            color: color,
                            width: `${textWidth}px`,
                        })}
                    />
                </div>
            </div>
        );
    },
};

export default deprecated;
