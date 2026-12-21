/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * Wordpress dependencies
 */
import { useBlockProps, RichText } from "@wordpress/block-editor";

export default function save({ attributes, className }) {
    const { blockId, text, textTag, classes } = attributes;

    const blockProps = useBlockProps.save({
        className: clsx(blockId, `premium-text ${classes}`, className),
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
}
