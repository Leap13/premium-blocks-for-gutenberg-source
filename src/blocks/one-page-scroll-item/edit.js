/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { compose } from "@wordpress/compose";
import {
    useBlockProps,
    InnerBlocks,
    store as blockEditorStore,
    ButtonBlockAppender,
} from "@wordpress/block-editor";
import { __ } from "@wordpress/i18n";
import { useEffect, Fragment, useMemo } from "@wordpress/element";
import { useSelect, useDispatch } from "@wordpress/data";
import { createBlock, store as blocksStore } from "@wordpress/blocks";
/**
 * Internal dependencies
 */
import { addPreviewType, useBlockId } from "@pbg/components";
import {
    generateCss,
    getBackgroundCss,
    getMarginCss,
    getPaddingCss,
    getFiltersCss,
} from "@pbg/helpers";
import Inspector from "./inspector";

function Edit(props) {
    const { setAttributes, clientId, attributes, className, deviceType } =
        props;

    const {
        blockId,
        scrollItemBackground,
        scrollItemBackgroundOverlay,
        overlayOpacity,
        overlayFilter,
        overlayBlendMode,
        scrollItemPadding,
        scrollItemMargin,
        templateInitialized,
    } = attributes;

    const blockProps = useBlockProps({
        className: clsx(blockId, "premium-one-page-scroll-item", className),
    });

    const {
        blockIndex,
        parentBlockId,
        parentBlockClientId,
        innerBlocksLength,
    } = useSelect(
        (select) => {
            const { getBlock, getBlockIndex, getBlockParents } =
                select(blockEditorStore);
            const parentBlocks = getBlockParents(clientId);
            const onePageScroll = getBlock(
                parentBlocks[parentBlocks.length - 1],
            );

            const selectedScrollItem = getBlock(clientId);

            const innerBlocksLength =
                selectedScrollItem?.innerBlocks?.length || 0;

            return {
                blockIndex: getBlockIndex(clientId),
                parentBlockId: onePageScroll.attributes.blockId,
                parentBlockClientId: parentBlocks[parentBlocks.length - 1],
                innerBlocksLength,
            };
        },
        [clientId],
    );

    const { blockTypes } = useSelect((select) => {
        const blockTypes = select(blocksStore).getBlockTypes();

        return {
            blockTypes,
        };
    }, []);

    const { insertBlock, removeBlock } = useDispatch(blockEditorStore);

    const initialTemplate = [
        [
            "premium/heading",
            {
                title: __(
                    `Section ${blockIndex + 1}`,
                    "premium-blocks-for-gutenberg",
                ),
                titleTag: "h3",
            },
        ],
    ];

    const template =
        !templateInitialized && innerBlocksLength === 0
            ? initialTemplate
            : undefined;

    useEffect(() => {
        if (!templateInitialized && innerBlocksLength > 0) {
            setAttributes({ templateInitialized: true });
        }
    }, [innerBlocksLength, templateInitialized]);

    const renderAppender = useMemo(() => {
        return () => (
            <ButtonBlockAppender
                rootClientId={clientId}
                className={clsx("pbg-block-appender", {
                    "has-childs": innerBlocksLength,
                })}
            />
        );
    }, [clientId, innerBlocksLength]);

    const addScrollItem = () => {
        const newBlock = createBlock("premium/one-page-scroll-item", {}, []);
        insertBlock(newBlock, blockIndex + 1, parentBlockClientId);
    };

    const removeScrollItem = () => {
        removeBlock(clientId);
    };

    useBlockId(props, "premium-one-page-scroll-item");

    const loadStyles = () => {
        const styles = {};
        styles[`.${parentBlockId} .${blockId}`] = {
            ...getBackgroundCss(scrollItemBackground, deviceType, "!important"), // Keep it important to override the default background styles for one page scroll items
            ...getMarginCss(scrollItemMargin, deviceType),
            ...getPaddingCss(scrollItemPadding, deviceType),
        };

        styles[`.${parentBlockId} .${blockId}::before`] = {
            ...getBackgroundCss(scrollItemBackgroundOverlay, deviceType),
            ...(scrollItemBackgroundOverlay?.backgroundType === "solid" ||
            scrollItemBackgroundOverlay?.backgroundType === "gradient"
                ? {
                      ...getFiltersCss(overlayFilter),
                      opacity: overlayOpacity / 100,
                      "mix-blend-mode": overlayBlendMode,
                  }
                : {}),
        };

        return generateCss(styles);
    };

    const ALLOWED_BLOCKS = useMemo(
        () =>
            blockTypes
                .filter((blockType) => !blockType.parent)
                .map((blockType) => blockType.name)
                .filter((blockName) => blockName !== "premium/one-page-scroll"),
        [],
    );

    return (
        <Fragment>
            <Inspector
                {...{
                    attributes,
                    setAttributes,
                    addScrollItem,
                    removeScrollItem,
                }}
            />
            <div {...blockProps}>
                <style>{loadStyles()}</style>
                <InnerBlocks
                    className="premium-one-page-scroll-item__inner"
                    template={template}
                    allowedBlocks={ALLOWED_BLOCKS}
                    renderAppender={renderAppender}
                />
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
