/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";

export default function save(props) {
    const { attributes, className } = props;

    const { blockId } = attributes;

    return (
        <div
            {...useBlockProps.save({
                className: clsx(className, `premium-switcher-child ${blockId}`),
            })}
        >
            <InnerBlocks.Content />
        </div>
    );
}
