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

const deprecatedAttributes = {
    blockId: { type: "string" },
    typography: { type: "object" },
    color: { type: "string" },
    backgroundColor: { type: "string" },
    text: { type: "string" },
    textWidth: { type: "object" },
    badgeSize: { type: "object" },
    position: { type: "string" },
    vOffset: { type: "number" },
    hOffset: { type: "number" },
};

const deprecated = {
    attributes: deprecatedAttributes,

    isEligible: (oldAttributes) => {
        return (
            !oldAttributes.hasOwnProperty("type") &&
            !oldAttributes.hasOwnProperty("badgeCircleSize") &&
            !oldAttributes.hasOwnProperty("boxShadow") &&
            ((oldAttributes?.vOffset &&
                typeof oldAttributes.vOffset === "number") ||
                (oldAttributes?.hOffset &&
                    typeof oldAttributes.hOffset === "number"))
        );
    },

    migrate: (oldAttributes) => {
        const newAttributes = {
            type: "triangle",

            text: oldAttributes.text || "Popular",

            badgeCircleSize: {
                Desktop: "4",
                Tablet: "",
                Mobile: "",
            },

            boxShadow: {
                color: "transparent",
                blur: "10",
                horizontal: "0",
                vertical: "0",
                position: "",
            },

            vOffset: {
                Desktop: oldAttributes.vOffset || "",
                Tablet: "",
                Mobile: "",
                unit: { Desktop: "px", Tablet: "px", Mobile: "px" },
            },

            hOffset: {
                Desktop: oldAttributes.hOffset || "",
                Tablet: "",
                Mobile: "",
                unit: { Desktop: "px", Tablet: "px", Mobile: "px" },
            },
        };
        return { ...oldAttributes, ...newAttributes };
    },

    save: ({ attributes: oldAttributes, className }) => {
        const {
            blockId,
            color,
            text,
            position,
            vOffset,
            hOffset,
            backgroundColor,
        } = oldAttributes;

        const blockProps = useBlockProps.save({
            className: clsx(
                blockId,
                className,
                `premium-badge-${position}`,
                `premium-badge-circle`,
            ),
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
