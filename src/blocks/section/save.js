/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */

const save = (props) => {
    const { className } = props;

    const { stretchSection, innerWidthType, vPos, blockId, classes } =
        props.attributes;

    return (
        <div
            {...useBlockProps.save({
                className: clsx(
                    className,
                    `${blockId} premium-section premium-section__stretch_${stretchSection} premium-section__${innerWidthType} ${classes}`,
                    `${stretchSection ? "alignfull" : ""}`,
                ),
            })}
        >
            <div
                className={`premium-section__content_wrap premium-section__${vPos}`}
            >
                <div
                    className={`premium-section__content_inner premium-section__content_inner-variations`}
                >
                    <InnerBlocks.Content />
                </div>
            </div>
        </div>
    );
};

export default save;
