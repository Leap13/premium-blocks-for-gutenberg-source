/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose } from "@wordpress/compose";
import { createBlock } from "@wordpress/blocks";
import { useDispatch, useSelect } from "@wordpress/data";
import { Fragment, useEffect, useRef } from "@wordpress/element";
/**
 * Internal dependencies
 */

import { addPreviewType, useBlockId } from "@pbg/components";
import { filterEmptyAttributes } from "@pbg/helpers";
import Render from "./render";
import Inspector from "./inspector";

const edit = (props) => {
    const { attributes, clientId, setAttributes, deviceType } = props;

    const { block_id, variationSelected, isBlockRootParent } = attributes;

    const containerRef = useRef(0);

    const { variations, defaultVariation } = useSelect((select) => {
        const { getBlockVariations, getDefaultBlockVariation } =
            select("core/blocks");
        return {
            variations: getBlockVariations(props.name),
            defaultVariation: getDefaultBlockVariation(props.name),
        };
    }, []);

    const { innerBlocks, getBlock, detectedIsRoot } = useSelect(
        (select) => {
            const { getBlockParents, getBlocksByClientId, getBlock, getBlocks } =
                select("core/block-editor");

            const parentBlockIDs = getBlockParents(clientId);
            const parentBlocks = getBlocksByClientId(parentBlockIDs);

            let isRoot = true;
            if (parentBlocks && parentBlocks.length > 0) {
                const lastParent = parentBlocks[parentBlocks.length - 1];
                if (lastParent && lastParent.name === "premium/container") {
                    isRoot = false;
                }
            }

            return {
                getBlock,
                innerBlocks: getBlocks(clientId),
                detectedIsRoot: isRoot,
            };
        },
        [clientId]
    );

    useEffect(() => {
        if (isBlockRootParent !== detectedIsRoot) {
            setAttributes({ isBlockRootParent: detectedIsRoot });
        }
    }, [detectedIsRoot, isBlockRootParent]);

    const { replaceInnerBlocks, removeBlock } =
        useDispatch("core/block-editor");

    const blockVariationPickerOnSelect = (nextVariation = defaultVariation) => {
        if (nextVariation.attributes) {
            setAttributes(filterEmptyAttributes(nextVariation.attributes));
        }

        if (nextVariation.innerBlocks) {
            replaceInnerBlocks(
                clientId,
                createBlocksFromInnerBlocksTemplate(nextVariation.innerBlocks),
            );
        }
    };

    const createBlocksFromInnerBlocksTemplate = (innerBlocksTemplate) => {
        return innerBlocksTemplate.map(
            (
                [name, attributes, innerBlocks = []], // eslint-disable-line no-shadow
            ) =>
                createBlock(
                    name,
                    filterEmptyAttributes(attributes),
                    createBlocksFromInnerBlocksTemplate(innerBlocks),
                ),
        );
    };

    useBlockId(props, "premium-container", "block_id");

    if (isBlockRootParent && !variationSelected) {
        return (
            <Fragment>
                <div className="premium-blocks__row_container">
                    <button
                        className="premium-blocks-add-container-close"
                        onClick={(e) => {
                            e.preventDefault();
                            removeBlock(clientId, true);
                        }}
                    >
                        X
                    </button>
                    <div className="premium-blocks__placeholder_title">
                        {__(
                            "Select Container Structure",
                            "premium-blocks-for-gutenberg",
                        )}
                    </div>
                    <ul className="premium-blocks__placeholder-group">
                        {variations.map((data, index) => (
                            <i key={index}>
                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        blockVariationPickerOnSelect(data);
                                    }}
                                >
                                    {data.icon}
                                </button>
                            </i>
                        ))}
                    </ul>
                </div>
            </Fragment>
        );
    }

    return (
        <Fragment>
            <Inspector
                {...{
                    attributes,
                    setAttributes,
                    clientId,
                    containerRef,
                    deviceType,
                    getBlock,
                    innerBlocks,
                }}
            />
            <Render parentProps={props} ref={containerRef} />
        </Fragment>
    );
};

export default compose(addPreviewType)(edit);
