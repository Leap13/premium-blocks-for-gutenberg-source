/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import {
    InspectorControls,
    useBlockProps,
    InnerBlocks,
    useInnerBlocksProps,
    store as blockEditorStore,
} from "@wordpress/block-editor";
import { useSelect, useDispatch } from "@wordpress/data";
import { compose } from "@wordpress/compose";
import { Fragment, useEffect } from "@wordpress/element";
import { Icon, plusCircle } from "@wordpress/icons";
/**
 * Internal dependencies
 */
import {
    PBGResponsiveRangeControl,
    PBGIconPicker,
    addPreviewType,
    AdvancedPanel,
    useBlockId,
} from "@pbg/components";
import { filterEmptyAttributes } from "@pbg/helpers";
import metadata from "../../../blocks-config/tabs/block.json";

const iconTypes = [
    {
        label: __("Icon", "premium-blocks-for-gutenberg"),
        value: "icon",
    },
    {
        label: __("Image", "premium-blocks-for-gutenberg"),
        value: "img",
    },
    {
        label: __("SVG", "premium-blocks-for-gutenberg"),
        value: "svg",
    },
    {
        label: __("Lottie", "premium-blocks-for-gutenberg"),
        value: "lottie",
    },
];

function Edit(props) {
    const { attributes, setAttributes, clientId } = props;
    const { blockId, tabId } = attributes;

    const { rootClientId, rootBlock, isSelected } = useSelect(
        (select) => {
            const { getBlock, getBlockRootClientId, isBlockSelected } =
                select(blockEditorStore);
            const rootId = getBlockRootClientId(clientId);

            return {
                rootClientId: rootId,
                rootBlock: getBlock(rootId),
                isSelected: isBlockSelected(clientId),
            };
        },
        [clientId],
    );

    const { updateBlockAttributes } = useDispatch(blockEditorStore);

    const { titleTabs, showIcon, tabActive } = rootBlock?.attributes;

    const blockProps = useBlockProps();

    const tabIndexId = tabId - 1;

    const onChangeIconValue = (label, index) => {
        const newItems = [...titleTabs];
        newItems[index] = {
            ...newItems[index],
            icon: { ...newItems[index].icon, ...label },
        };

        updateBlockAttributes(rootClientId, {
            titleTabs: filterEmptyAttributes(newItems),
        });
    };

    const saveArrayChanges = (value, index) => {
        const newItems = [...titleTabs];
        newItems[index] = { ...newItems[index], ...value };

        updateBlockAttributes(rootClientId, {
            titleTabs: filterEmptyAttributes(newItems),
        });
    };

    const innerBlocksProps = useInnerBlocksProps(blockProps, {
        __experimentalLayout: false,
        templateLock: false,
        templateInsertUpdatesSelection: true,
        renderAppender: () => {
            const ButtonBlockAppender = InnerBlocks.ButtonBlockAppender;
            return (
                <span
                    role="button"
                    tabIndex={0}
                    className="block-list-appender block-premium-appender"
                >
                    <ButtonBlockAppender />
                    <Icon
                        icon={plusCircle}
                        size={24}
                        style={{ marginRight: "8px" }}
                    />
                    Add Block
                </span>
            );
        },
    });

    useBlockId(props, "premium-tab-item");

    // When this Tab Item is selected, sync the parent Tabs active index
    useEffect(() => {
        const currentActive =
            rootBlock?.attributes && rootBlock.attributes.tabActive;
        if (
            isSelected &&
            typeof tabIndexId === "number" &&
            rootClientId &&
            currentActive !== tabIndexId
        ) {
            updateBlockAttributes(rootClientId, { tabActive: tabIndexId });
        }
    }, [isSelected, tabIndexId, rootClientId, rootBlock?.attributes?.tabActive]);

    return (
        <Fragment>
            <InspectorControls>
                {showIcon && (
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-tabs-item-icon"}
                    >
                        <PBGResponsiveRangeControl
                            label={__(
                                "Icon Size",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={titleTabs?.[tabIndexId]?.iconSize}
                            units={["px", "%"]}
                            onChange={(newValue) =>
                                saveArrayChanges(
                                    { iconSize: newValue },
                                    tabIndexId,
                                )
                            }
                            showUnit={true}
                            min={1}
                            max={200}
                            defaultValue={
                                metadata.attributes.titleTabs.default[0]
                                    .iconSize
                            }
                        />
                        <PBGIconPicker
                            iconTypeSelect={
                                titleTabs?.[tabIndexId]?.icon?.iconTypeSelect
                            }
                            imageID={titleTabs?.[tabIndexId]?.icon?.imageID}
                            imageURL={titleTabs?.[tabIndexId]?.icon?.imageURL}
                            selectedIcon={
                                titleTabs?.[tabIndexId]?.icon?.selectedIcon
                            }
                            lottieURl={titleTabs?.[tabIndexId]?.icon?.lottieURl}
                            loop={titleTabs?.[tabIndexId]?.icon?.loop}
                            reversedir={
                                titleTabs?.[tabIndexId]?.icon?.reversedir
                            }
                            svgUrl={titleTabs?.[tabIndexId]?.icon?.svgUrl}
                            name="tabs"
                            setAttributes={(value) =>
                                onChangeIconValue(value, tabIndexId)
                            }
                            iconTypes={iconTypes}
                        />
                    </AdvancedPanel>
                )}
            </InspectorControls>
            <section
                id={`premium-accordion-content-${tabIndexId}`}
                className={`premium-tabs-content-section ${
                    tabIndexId == tabActive ? "active" : "inactive"
                }`}
            >
                <div
                    className={`premium-tab-content premium-tab-${blockId}`}
                    aria-labelledby={`premium-tabs__tab${blockId}`}
                >
                    <div {...innerBlocksProps} />
                </div>
            </section>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
