/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useSelect, useDispatch } from "@wordpress/data";
import { useEffect, Fragment, useMemo } from "@wordpress/element";
import {
    useBlockProps,
    useInnerBlocksProps,
    InnerBlocks,
    store as blockEditorStore,
} from "@wordpress/block-editor";
import { compose } from "@wordpress/compose";
/**
 * Internal dependencies
 */
import { BlockContent, addPreviewType, PBGCssLoader, useBlockId } from "@pbg/components";
import Inspector from "./inspector";
import loadStyles from "./styling";

const INNER_BLOCKS_TEMPLATE = [
    [
        "premium/list-item",
        {
            title: __("Title #1", "premium-blocks-for-gutenberg"),
            icon: "ic_circleRight",
        },
    ],
    [
        "premium/list-item",
        {
            title: __("Title #2", "premium-blocks-for-gutenberg"),
            icon: "ic_circleRight",
        },
    ],
    [
        "premium/list-item",
        {
            title: __("Title #3", "premium-blocks-for-gutenberg"),
            icon: "ic_circleRight",
        },
    ],
];

function Edit(props) {
    const { attributes, setAttributes, className, clientId, deviceType } =
        props;

    const {
        blockId,
        layoutPos,
        iconTypeSelect,
        selectedIcon,
        imageID,
        imageURL,
        imgTagWidth,
        imgTagHeight,
        lottieURl,
        loop,
        reversedir,
        svgUrl,
    } = attributes;

    const { listItemsCount, bulletListBlock, selectedBlockClientId } =
        useSelect(
            (select) => {
                const { getSelectedBlockClientId, getBlock } =
                    select(blockEditorStore);

                const bulletListBlock = getBlock(clientId);

                const selectedBlockClientId = getSelectedBlockClientId();

                const listItemsCount = bulletListBlock?.innerBlocks.length ?? 0;

                return {
                    listItemsCount,
                    bulletListBlock,
                    selectedBlockClientId,
                };
            },
            [clientId],
        );

    const isAnyChildSelected = bulletListBlock?.innerBlocks.some(
        (innerBlock) => innerBlock.clientId === selectedBlockClientId,
    );

    const { updateBlockAttributes } = useDispatch(blockEditorStore);

    const innerBlocksProps = useInnerBlocksProps(
        {
            className: clsx(
                `premium-bullet-list-${layoutPos}`,
                "premium-bullet-list",
            ),
        },
        {
            template: INNER_BLOCKS_TEMPLATE,
            templateLock: false,
            allowedBlocks: ["premium/list-item"],
            ...(isAnyChildSelected
                ? { renderAppender: () => <InnerBlocks.ButtonBlockAppender /> }
                : {}),
        },
    );

    const blockStyles = useMemo(
        () => loadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    useBlockId(props, "premium-bullet-list");

    useEffect(() => {
        if (bulletListBlock && bulletListBlock?.innerBlocks) {
            bulletListBlock.innerBlocks.forEach((block) => {
                updateBlockAttributes(block.clientId, {
                    parentIconTypeSelect: iconTypeSelect,
                    parentSelectedIcon: selectedIcon,
                    parentSvgUrl: svgUrl,
                    parentImageID: imageID,
                    parentImageURL: imageURL,
                    parentImgTagWidth: imgTagWidth,
                    parentImgTagHeight: imgTagHeight,
                    parentLottieURl: lottieURl,
                    parentLoop: loop,
                    parentReversedir: reversedir,
                });
            });
        }
    }, [
        iconTypeSelect,
        selectedIcon,
        svgUrl,
        imageURL,
        lottieURl,
        loop,
        reversedir,
        listItemsCount,
    ]);

    return (
        <Fragment>
            <Inspector {...{ attributes, setAttributes }} />
            <div
                {...useBlockProps({
                    className: clsx(
                        className,
                        `premium-bullet-list ${blockId}`,
                    ),
                })}
                style={{
                    ...props.style,
                }}
            >
                <PBGCssLoader {...{ blockStyles }} />
                <BlockContent blockProps={props}>
                    <ul {...innerBlocksProps} />
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
