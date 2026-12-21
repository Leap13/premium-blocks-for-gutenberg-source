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

export default function save({ attributes, className }) {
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
                        "right" === position ? backgroundColor : "transparent",
                    borderTopColor:
                        "left" === position ? backgroundColor : "transparent",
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
}
