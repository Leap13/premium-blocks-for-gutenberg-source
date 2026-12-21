/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { useBlockProps, InnerBlocks } from "@wordpress/block-editor";
import { Fragment } from "@wordpress/element";

export default function save({ attributes, className }) {
    const { blockId } = attributes;

    const blockProps = useBlockProps.save({
        className: clsx(blockId, "premium-one-page-scroll-item", className),
    });

    return (
        <Fragment>
            <div {...blockProps}>
                <InnerBlocks.Content />
            </div>
        </Fragment>
    );
}
