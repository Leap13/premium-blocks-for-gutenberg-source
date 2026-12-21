/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose } from "@wordpress/compose";
import { Fragment, useMemo } from "@wordpress/element";
import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import { BlockContent, addPreviewType, PBGCssLoader, useBlockId } from "@pbg/components";
import Inspector from "./inspector";
import LoadStyles from "./styling";

const INNER_BLOCKS_TEMPLATE = [
    [
        "premium/accordion-item",
        {
            title: __("Awesome Title", "premium-blocks-for-gutenberg"),
            placeholder: __(
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
            ),
        },
    ],
    [
        "premium/accordion-item",
        {
            title: __("Awesome Title", "premium-blocks-for-gutenberg"),
            placeholder: __("Cool Description."),
        },
    ],
];

function PremiumAccordion(props) {
    const { setAttributes, className, clientId, attributes, deviceType } =
        props;

    const { blockId } = attributes;

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    useBlockId(props, "premium-accordion");

    return (
        <Fragment>
            <Inspector {...{ attributes, setAttributes }} />
            <div
                {...useBlockProps({
                    className: clsx(className, `premium-accordion ${blockId}`),
                })}
                style={{
                    ...props.style,
                }}
            >
                <PBGCssLoader {...{ blockStyles }} />
                <BlockContent blockProps={props}>
                    <InnerBlocks
                        template={INNER_BLOCKS_TEMPLATE}
                        templateLock={false}
                        allowedBlocks={["premium/accordion-item"]}
                    />
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(PremiumAccordion);
