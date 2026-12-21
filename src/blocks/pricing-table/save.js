/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { useBlockProps, InnerBlocks } from "@wordpress/block-editor";

const save = (props) => {
    const { className } = props;

    const { blockId } = props.attributes;

    return (
        <div
            {...useBlockProps.save({
                className: clsx(`${blockId}`, className),
            })}
        >
            <div className="premium-pricing-table">
                <InnerBlocks.Content />
            </div>
        </div>
    );
};

export default save;
