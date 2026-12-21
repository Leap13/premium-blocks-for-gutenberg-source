/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose } from "@wordpress/compose";
import { useSelect } from "@wordpress/data";
import { Fragment, useMemo } from "@wordpress/element";
import { useBlockProps, useInnerBlocksProps } from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import { BlockContent, addPreviewType, PBGCssLoader, useBlockId } from "@pbg/components";
import Inspector from "./inspector";
import LoadStyles from "./styling";

const INNER_BLOCKS_TEMPLATE = [
    [
        "premium/icon",
        {
            iconTypeFile: "icon",
            selectedIcon: "dashicons clock",
        },
    ],
    [
        "premium/counter",
        {
            prefix: false,
            suffix: false,
            increment: 500,
            suffixStyles: [
                {
                    suffixTxt: "Suffix",
                },
            ],
            prefixStyles: [
                {
                    prefixTxt: "Prefix",
                },
            ],
        },
    ],
    [
        "premium/text",
        {
            text: __("Premium Count Up", "premium-blocks-for-gutenberg"),
            textTag: "h4",
            align: {
                Desktop: "center",
            },
        },
    ],
];

const ALLOWED_BLOCKS = [
    "premium/image",
    "premium/icon",
    "premium/heading",
    "premium/container",
    "premium/lottie",
    "premium/text",
];

function Edit(props) {
    const { setAttributes, className, clientId, attributes, deviceType } =
        props;

    const { blockId, iconPosition } = attributes;

    const innerBlocksProps = useInnerBlocksProps(
        {
            className: clsx(
                `premium-countup-content-wrapper icon-position-${iconPosition}`,
            ),
        },
        {
            template: INNER_BLOCKS_TEMPLATE,
            templateLock: false,
            allowedBlocks: ALLOWED_BLOCKS,
        },
    );

    const { hasPremiumIcon } = useSelect(
        (select) => {
            const { getBlock } = select("core/block-editor");
            const block = getBlock(clientId);

            return {
                hasPremiumIcon:
                    block?.innerBlocks?.some(
                        (innerBlock) => innerBlock.name === "premium/icon",
                    ) ?? false,
            };
        },
        [clientId],
    );

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    useBlockId(props, "premium-countup");

    return (
        <Fragment>
            <Inspector
                attributes={attributes}
                setAttributes={setAttributes}
                hasPremiumIcon={hasPremiumIcon}
            />
            <div
                {...useBlockProps({
                    className: clsx(
                        className,
                        `${blockId} premium-countup__wrap`,
                    ),
                })}
                style={{
                    ...props.style,
                }}
            >
                <PBGCssLoader {...{ blockStyles }} />
                <BlockContent blockProps={props}>
                    <div {...innerBlocksProps} />
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
