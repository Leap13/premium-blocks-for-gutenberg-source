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

    const { blockId, variation, showVariation, HoverEffect } = props.attributes;

    return (
        <div
            {...useBlockProps.save({
                className: clsx(className, `premium-person ${blockId}`),
            })}
        >
            {variation != {} && !showVariation && (
                <div
                    className={`${
                        Object.keys(variation).length !== 0
                            ? variation.attributes.className
                            : ""
                    } premium-person-hover-${HoverEffect}`}
                >
                    <InnerBlocks.Content />
                </div>
            )}
        </div>
    );
};

export default save;
