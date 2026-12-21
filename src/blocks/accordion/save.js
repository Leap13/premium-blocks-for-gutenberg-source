/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";

export default function save({ attributes, className }) {
    const { blockId } = attributes;

    return (
        <div
            {...useBlockProps.save({
                className: clsx(className, `premium-accordion ${blockId}`),
            })}
        >
            <InnerBlocks.Content />
        </div>
    );
}
