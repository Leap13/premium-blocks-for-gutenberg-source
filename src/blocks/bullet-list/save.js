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

    const { blockId = "", layoutPos } = attributes;

    return (
        <div
            {...useBlockProps.save({
                className: clsx(className, `premium-bullet-list ${blockId}`),
            })}
        >
            <ul
                className={`premium-bullet-list-${layoutPos} premium-bullet-list`}
            >
                <InnerBlocks.Content />
            </ul>
        </div>
    );
}
