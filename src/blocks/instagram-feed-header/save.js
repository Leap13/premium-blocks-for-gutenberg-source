/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { useBlockProps, useInnerBlocksProps } from "@wordpress/block-editor";

export default function save({ attributes, className }) {
    const { blockId } = attributes;

    const blockProps = useBlockProps.save({
        className: clsx(blockId, "pbg-insta-feed-header", className),
    });

    const innerBlocksProps = useInnerBlocksProps.save(blockProps);

    return <div {...innerBlocksProps} />;
}
