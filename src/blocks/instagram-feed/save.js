/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * Wordpress dependencies
 */
import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";

const save = ({ attributes, className }) => {
    const { blockId } = attributes;

    const blockProps = useBlockProps.save({
        className: clsx(blockId, className),
    });

    return (
        <div {...blockProps}>
            <InnerBlocks.Content />
        </div>
    );
};

export default save;
