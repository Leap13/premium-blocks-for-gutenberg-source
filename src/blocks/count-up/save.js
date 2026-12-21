/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { useBlockProps, useInnerBlocksProps } from "@wordpress/block-editor";

const save = (props) => {
    const { className } = props;
    const { blockId, iconPosition } = props.attributes;

    const blockProps = useBlockProps.save({
        className: clsx(className, `premium-countup__wrap ${blockId}`),
    });

    const innerBlocksProps = useInnerBlocksProps.save({
        className: clsx(
            `premium-countup-content-wrapper icon-position-${iconPosition}`,
        ),
    });

    return (
        <div {...blockProps}>
            <div {...innerBlocksProps} />
        </div>
    );
};

export default save;
