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
import { filterEmptyAttributes } from "./HelperFunction";

const EXCLUDED_ATTRIBUTES = ["classes"];

function PBGVariationPicker({
    Variations,
    variation,
    clientId,
    setAttributes,
    allowSkip,
}) {
    const { defaultVariation, blockType } = useSelect(
        (select) => {
            const { getBlockType, getDefaultBlockVariation } =
                select("core/blocks");

            if (!clientId) {
                return {};
            }

            const { getBlock } = select("core/block-editor");

            const block = getBlock(clientId);

            if (!block) {
                return {};
            }

            const { name } = getBlock(clientId);

            return {
                blockType: getBlockType(name),
                defaultVariation: getDefaultBlockVariation(name, "block"),
            };
        },
        [clientId],
    );

    const { replaceInnerBlocks } = useDispatch("core/block-editor");

    const { innerBlocks } = useSelect(
        (select) => {
            const { getBlocks } = select(blockEditorStore);
            return { innerBlocks: getBlocks(clientId) };
        },
        [clientId],
    );

    const filterInnerBlocksAttributes = (innerBlock) => {
        const blockName = innerBlock[0];
        const blockAttributes = innerBlock[1];
        const nestedBlocks = innerBlock[2];

        const filteredAttributes = filterEmptyAttributes(blockAttributes);

        let processedNestedBlocks = [];
        if (nestedBlocks && Array.isArray(nestedBlocks)) {
            nestedBlocks.forEach((nestedInnerBlock) => {
                processedNestedBlocks.push(
                    filterInnerBlocksAttributes(nestedInnerBlock),
                );
            });
        }

        if (processedNestedBlocks.length > 0) {
            return [blockName, filteredAttributes, processedNestedBlocks];
        } else {
            return [blockName, filteredAttributes];
        }
    };

    const blockVariationPickerOnSelect = (v) => {
        const nextVariation = v || defaultVariation;

        if (nextVariation.attributes) {
            setAttributes(nextVariation.attributes);
        }

        if (nextVariation.innerBlocks) {
            // old code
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
                    key: `block-${
                        nextVariationBlock.attributes?.vUniqueId || index
                    }`, // Adding a key to returned blocks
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
                        ...Object.fromEntries(
                            Object.entries(currentBlock.attributes).filter(
                                ([key]) => !EXCLUDED_ATTRIBUTES.includes(key),
                            ),
                        ),
                        // ...pick(currentBlock.attributes, CONTENT_ATTRIBUTES),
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
                    key: `block-${
                        nextVariationBlock.attributes?.vUniqueId || index
                    }`, // Adding a key when returning a cloned block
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

    const onSelectVariations = (newVariation) => {
        let variationInnerBlocks = [];

        if (newVariation?.innerBlocks) {
            newVariation.innerBlocks.forEach((innerBlock) => {
                variationInnerBlocks.push(
                    filterInnerBlocksAttributes(innerBlock),
                );
            });
        }

        const updatedState = {
            ...newVariation,
            ...(variationInnerBlocks.length
                ? { innerBlocks: variationInnerBlocks }
                : {}),
        };

        setAttributes({
            variation: updatedState,
            showVariation: false,
        });

        blockVariationPickerOnSelect(updatedState);
    };

    const onSelectBack = () => {
        if (variation.length == 0) {
            let variationInnerBlocks = [];

            if (Variations[0]?.innerBlocks) {
                Variations[0].innerBlocks.forEach((innerBlock) => {
                    variationInnerBlocks.push(
                        filterInnerBlocksAttributes(innerBlock),
                    );
                });
            }

            const updatedState = {
                ...Variations[0],
                ...(variationInnerBlocks.length
                    ? { innerBlocks: variationInnerBlocks }
                    : {}),
            };

            setAttributes({
                variation: updatedState,
            });
        }
        setAttributes({
            showVariation: false,
        });
    };

    return (
        <PremiumVariation
            variations={Variations}
            onSelect={onSelectVariations}
            name={blockType.title}
            allowSkip={allowSkip}
            onSelectBack={onSelectBack}
        />
    );
}
export default PBGVariationPicker;
