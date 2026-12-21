/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * Wordpress depdencnies
 */
import { useBlockProps, InnerBlocks } from "@wordpress/block-editor";

export default function save({ attributes, className }) {
    const { blockId } = attributes;

    const blockProps = useBlockProps.save({
        className: clsx("premium-button-group", blockId, className, {}),
    });

    return (
        <div {...blockProps}>
            <div
                className={`premium-button-group_wrap premium-button-group-class-css`}
            >
                <InnerBlocks.Content />
            </div>
        </div>
    );
}
