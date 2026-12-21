/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * Wordpress dependencies
 */
import { useBlockProps, InnerBlocks } from "@wordpress/block-editor";

export default function save({ attributes, className }) {
    const { blockId, groupAlign } = attributes;

    const blockProps = useBlockProps.save({
        className: clsx("premium-icon-group", blockId, className),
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
}
