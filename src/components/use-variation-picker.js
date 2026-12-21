/**
 * External dependencies
 */

/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useDispatch, useSelect } from "@wordpress/data";
import {
    cloneBlock,
    createBlocksFromInnerBlocksTemplate,
} from "@wordpress/blocks";
import { store as blockEditorStore } from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import PremiumVariation from "./premium-variation";

/**
 * The variation picker will automatically show up when the block doesn't have a
 * uniqueId yet.  Note: The BlockDiv component automatically adds a uniqueId
 * attribute, use `autoApplyUniqueId={ false }` to disable this feature or else
 * the variation picker will never show up.
 *
 * @param {string} clientId The block client id
 * @param {string} uniqueId The uniqueId attribute of the block
 */
const UseVariationPicker = (props) => {
    const {
        Variations,
        variation,
        showVariation,
        clientId,
        setAttributes,
        allowSkip,
    } = props;

    const { defaultVariation, blockType, getBlockParents, getBlock } =
        useSelect(
            (select) => {
                const {
                    getBlockVariations,
                    getBlockType,
                    getDefaultBlockVariation,
                } = select("core/blocks");
                const { getBlock, getBlockParents } =
                    select("core/block-editor");

                if (!clientId) {
                    return {};
                }

                const block = getBlock(clientId);
                if (!block) {
                    return {};
                }

                const { name } = getBlock(clientId);

                return {
                    blockType: getBlockType(name),
                    defaultVariation: getDefaultBlockVariation(name, "block"),
                    variations: getBlockVariations(name, "block"),
                    getBlockParents: getBlockParents,
                    getBlock: getBlock,
                };
            },
            [clientId],
        );

    const { replaceInnerBlocks } = useDispatch("core/block-editor");

    const CONTENT_ATTRIBUTES = [
        "selectedIcon",
        "text",
        "iconStyles",
        "iconType",
        "iconTypeFile",
        "imageURL",
        "imageID",
        "icons",
        "hoverEffect",
        "hoversEffect",
        "iconSize",
        "iconBorder",
        "containerBorder",
        "containerBackground",
        "containerShadow",
        "iconShadow",
        "imgWidth",
        "svgUrl",
        "urlCheck",

        "textTag",
        "typography",
        "border",
        "textShadow",
        "color",
        "background",

        "buttonGap",
        "btnText",
        "btnSize",
        "btnStyles",
        "backgroundPresets",
        "backgroundOptions",
        "showIcon",
        "iconHoverColor",
        "iconColor",
        "iconPosition",

        "containerHoverShadow",
        "imageBorder",
        "ImgUrl",

        "iconsSize",
        "groupIconBorder",
        "groupIconColor",
        "groupIconBack",
        "groupIconHoverColor",
        "groupIconHoverBack",
        "titleTag",
        "style",
        "title",
        "iconValue",
        "iconTypeSelect",
        "lottieURl",
        "loop",
        "reversedir",
        "alt",
        "link",
        "url",
        "target",
        "stripePosition",
        "strokeStyles",
        "titleStyles",
        "titleBorder",
        "iconBG",
        "textStyles",
        "backgroundText",
        "BackText",
        "textWidth",
        "blend",
        "zIndex",
        "strokeFull",
        "rotateText",
        "verticalText",
        "horizontalText",
        "textBackshadow",
        "textTypography",
        "stripeHeight",
        "stripeWidth",
        "titleTypography",
        "titleShadow",
        "imgTagWidth",
        "imgTagHeight",
        "borderHoverColor",
        "iconHoverBG",
    ];

    const innerBlocks = useSelect(
        (select) => {
            const { getBlocks } = select(blockEditorStore);
            return getBlocks(clientId);
        },
        [clientId],
    );

    const blockVariationPickerOnSelect = (v) => {
        const nextVariation = v || defaultVariation;
        if (nextVariation.attributes) {
            setAttributes(nextVariation.attributes);
        }

        if (nextVariation.innerBlocks) {
            let nextVariationBlocks = createBlocksFromInnerBlocksTemplate(
                nextVariation.innerBlocks,
            );
            nextVariationBlocks = getNewVariationBlocks(nextVariationBlocks);
            nextVariationBlocks = megreExtraInnerBlocks(nextVariationBlocks);
            const notFoundBlocks = getNotFoundBlocks(
                nextVariationBlocks,
                innerBlocks,
            );
            if (notFoundBlocks.length) {
                nextVariationBlocks = [
                    ...nextVariationBlocks,
                    ...notFoundBlocks,
                ];
            }
            replaceInnerBlocks(clientId, nextVariationBlocks);
        }
    };

    const megreExtraInnerBlocks = (nextVariationBlocks) => {
        const currentBlocks = innerBlocks;
        const newVariationBlocks = nextVariationBlocks.map(
            (nextVariationBlock, index) => {
                const findedBlock = getCurrentBlockByUniqueId(
                    currentBlocks,
                    nextVariationBlock.attributes?.vUniqueId,
                );

                if (nextVariationBlock.innerBlocks.length) {
                    if (!findedBlock) {
                        // Recursively process innerBlocks if not found
                        nextVariationBlock.innerBlocks = megreExtraInnerBlocks(
                            nextVariationBlock.innerBlocks,
                        );
                        return {
                            ...nextVariationBlock,
                            key: `block-${index}`, // Adding a key when processing a non-found block
                        };
                    }

                    // Filter and update attributes for blocks without a `vUniqueId`
                    const fiendedBlockFilteredInnerBlocks =
                        findedBlock.innerBlocks.filter(
                            (block) => !block.attributes.vUniqueId,
                        );
                    if (fiendedBlockFilteredInnerBlocks.length) {
                        fiendedBlockFilteredInnerBlocks.forEach(
                            (block, innerIndex) => {
                                block.attributes.added = true;
                                // Optionally set keys on inner blocks if needed when returned as JSX
                                block.key = `inner-block-${innerIndex}`;
                            },
                        );
                    }

                    // Merge new and filtered inner blocks, and process them recursively
                    nextVariationBlock.innerBlocks = [
                        ...nextVariationBlock.innerBlocks,
                        ...fiendedBlockFilteredInnerBlocks,
                    ];
                    nextVariationBlock.innerBlocks = megreExtraInnerBlocks(
                        nextVariationBlock.innerBlocks,
                    );
                }

                return {
                    ...nextVariationBlock,
                    key: `block-${nextVariationBlock.attributes?.vUniqueId || index}`, // Adding a key to returned blocks
                };
            },
        );

        return newVariationBlocks;
    };

    const getNotFoundBlocks = (nextVariationBlocks, currentBlocks) => {
        const notFoundBlocks = [];

        currentBlocks.forEach((currentBlock) => {
            const findedBlock = getCurrentBlockByUniqueId(
                nextVariationBlocks,
                currentBlock.attributes?.vUniqueId,
            );
            if (!findedBlock) {
                if (!currentBlock.attributes?.vUniqueId) {
                    notFoundBlocks.push(currentBlock);
                }
                if (currentBlock.name === "premium/section") {
                    const notFoundInnerBlocks = getNotFoundBlocks(
                        nextVariationBlocks,
                        currentBlock.innerBlocks,
                    );
                    if (notFoundInnerBlocks.length) {
                        notFoundBlocks.push(...notFoundInnerBlocks);
                    }
                }
            }
        });

        return notFoundBlocks;
    };

    // const getNewVariationBlocks = (nextVariationBlocks) => {
    //     const currentBlocks = innerBlocks;
    //     const newVariationBlocks = nextVariationBlocks.map((nextVariationBlock) => {
    //         if (!nextVariationBlock.attributes?.vUniqueId && nextVariationBlock.innerBlocks.length) {
    //             nextVariationBlock.innerBlocks = getNewVariationBlocks(nextVariationBlock.innerBlocks);
    //             return nextVariationBlock;
    //         }
    //         const currentBlock = getCurrentBlockByUniqueId(currentBlocks, nextVariationBlock.attributes.vUniqueId);
    //         if (!currentBlock) {
    //             if (nextVariationBlock.innerBlocks.length) {
    //                 nextVariationBlock.innerBlocks = getNewVariationBlocks(nextVariationBlock.innerBlocks);
    //             }
    //             return nextVariationBlock;
    //         }

    //         const newBlock = cloneBlock(nextVariationBlock);
    //         if (newBlock.name !== 'premium/container') {
    //             newBlock.attributes = {
    //                 ...newBlock.attributes,
    //                 ...pick(currentBlock.attributes, CONTENT_ATTRIBUTES)
    //             };
    //         }

    //         if (newBlock.innerBlocks.length) {
    //             newBlock.innerBlocks = getNewVariationBlocks(newBlock.innerBlocks);
    //         }
    //         return newBlock;
    //     }
    //     );

    //     return newVariationBlocks;
    // };

    const getNewVariationBlocks = (nextVariationBlocks) => {
        const currentBlocks = innerBlocks;
        const newVariationBlocks = nextVariationBlocks.map(
            (nextVariationBlock, index) => {
                // Check if the block has a unique ID or needs to recursively handle innerBlocks
                if (
                    !nextVariationBlock.attributes?.vUniqueId &&
                    nextVariationBlock.innerBlocks.length
                ) {
                    // Recursively process innerBlocks
                    nextVariationBlock.innerBlocks = getNewVariationBlocks(
                        nextVariationBlock.innerBlocks,
                    );
                    return {
                        ...nextVariationBlock,
                        key: `block-${index}`, // Adding a key when processing
                    };
                }

                const currentBlock = getCurrentBlockByUniqueId(
                    currentBlocks,
                    nextVariationBlock.attributes.vUniqueId,
                );
                if (!currentBlock) {
                    if (nextVariationBlock.innerBlocks.length) {
                        nextVariationBlock.innerBlocks = getNewVariationBlocks(
                            nextVariationBlock.innerBlocks,
                        );
                    }
                    return {
                        ...nextVariationBlock,
                        key: `block-${index}`, // Adding a key when returning a block
                    };
                }

                // Clone and merge attributes for the new block
                const newBlock = cloneBlock(nextVariationBlock);
                if (newBlock.name !== "premium/container") {
                    newBlock.attributes = {
                        ...newBlock.attributes,
                        ...Object.fromEntries(CONTENT_ATTRIBUTES.filter(k => k in currentBlock.attributes).map(k => [k, currentBlock.attributes[k]])),
                    };
                }

                // Recursively process innerBlocks if present
                if (newBlock.innerBlocks.length) {
                    newBlock.innerBlocks = getNewVariationBlocks(
                        newBlock.innerBlocks,
                    );
                }

                return {
                    ...newBlock,
                    key: `block-${nextVariationBlock.attributes?.vUniqueId || index}`, // Adding a key when returning a cloned block
                };
            },
        );

        return newVariationBlocks;
    };

    const getCurrentBlockByUniqueId = (blocks, uniqueId) => {
        if (!blocks || !uniqueId) return null;
        let currentBlock = null;
        blocks.forEach((block) => {
            if (block.attributes && block.attributes.vUniqueId === uniqueId) {
                currentBlock = block;
            }
            if (block.innerBlocks.length) {
                const innerBlock = getCurrentBlockByUniqueId(
                    block.innerBlocks,
                    uniqueId,
                );
                if (innerBlock) {
                    currentBlock = innerBlock;
                }
            }
        });

        return currentBlock;
    };

    const onSelectVariations = (v) => {
        setAttributes({
            variation: v,
            showVariation: false,
        });
        blockVariationPickerOnSelect(v);
    };

    const onSelectBack = () => {
        if (variation.length == 0) {
            setAttributes({
                variation: Variations[0],
            });
        }
        setAttributes({
            showVariation: false,
        });
    };

    return (
        <PremiumVariation
            setAttributes={setAttributes}
            variations={Variations}
            onSelect={onSelectVariations}
            name={blockType.title}
            allowSkip={allowSkip}
            onSelectBack={onSelectBack}
        />
    );
};
export default UseVariationPicker;
