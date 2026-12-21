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
        default: "Popular",
    },
    textWidth: {
        type: "number",

        isStyle: true,
    },
    badgeSize: {
        type: "number",

        isStyle: true,
    },
    position: {
        type: "string",
        default: "right",
        isStyle: true,
    },
    vOffset: {
        type: "number",
        isStyle: true,
    },
    hOffset: {
        type: "number",
        isStyle: true,
    },
};

const deprecated = {
    attributes: attributes,
    isEligible(attributes) {
        const attrsValues = [attributes.textWidth, attributes.badgeSize];

        return attrsValues.some((attr) => attr && typeof attr !== "object");
    },
    migrate: (attributes) => {
        let newAttributes = {
            textWidth: {
                Desktop: attributes?.textWidth,
                Tablet: "",
                Mobile: "",
            },
            badgeSize: {
                Desktop: attributes?.badgeSize,
                Tablet: "",
                Mobile: "",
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
