/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { memo, Fragment } from "@wordpress/element";
import { ToolbarGroup, ToolbarButton, Dashicon } from "@wordpress/components";
import { InspectorControls, BlockControls } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    Icons,
    AdvancedPanel,
    PBGToggleControl,
    PBGResponsiveRadioControl,
    PBGSpacingControl,
    PBGResponsiveRangeControl,
} from "@pbg/components";
import metadata from "../../../blocks-config/person/block.json";

function Inspector({ attributes, setAttributes }) {
    const {
        align,
        contentPadding,
        variation,
        showVariation,
        HoverEffect,
        bottomOffset,
    } = attributes;

    return (
        <Fragment>
            <BlockControls key="controls">
                <ToolbarGroup>
                    <ToolbarButton
                        label={__(
                            "Edit variations",
                            "premium-blocks-for-gutenberg"
                        )}
                        icon={
                            <span className="premium-toolbar-button-pb-badge">
                                <Dashicon icon="edit" />
                                {Icons.pbBadge}
                            </span>
                        }
                        onClick={() => setAttributes({ showVariation: true })}
                        disabled={showVariation}
                    />
                </ToolbarGroup>
            </BlockControls>
            <InspectorControls key={"inspector"}>
                <InspectorTabs tabs={["layout", "style", "advance"]}>
                    <InspectorTab key={"layout"}>
                        <AdvancedPanel
                            initialOpen={true}
                            className="premium-panel-body"
                            panelName={"pbg-person-general-settings"}
                        >
                            <PBGToggleControl
                                label={__(
                                    "Hover Content Effect On Image",
                                    "premium-blocks-for-gutenberg"
                                )}
                                checked={HoverEffect}
                                onChange={(value) =>
                                    setAttributes({ HoverEffect: value })
                                }
                            />
                            <PBGResponsiveRadioControl
                                label={__(
                                    "Alignment",
                                    "premium-blocks-for-gutenberg"
                                )}
                                choices={[
                                    {
                                        value: "left",
                                        label: __(
                                            "Left",
                                            "premium-blocks-for-gutenberg"
                                        ),
                                        icon: Icons.alignLeft,
                                    },
                                    {
                                        value: "center",
                                        label: __(
                                            "Center",
                                            "premium-blocks-for-gutenberg"
                                        ),
                                        icon: Icons.alignCenter,
                                    },
                                    {
                                        value: "right",
                                        label: __(
                                            "Right",
                                            "premium-blocks-for-gutenberg"
                                        ),
                                        icon: Icons.alignRight,
                                    },
                                ]}
                                value={align}
                                onChange={(newValue) =>
                                    setAttributes({ align: newValue })
                                }
                                showIcons={true}
                            />
                        </AdvancedPanel>
                    </InspectorTab>
                    <InspectorTab key={"style"}>
                        <AdvancedPanel
                            initialOpen={true}
                            className="premium-panel-body"
                            panelName={"pbg-person-content-style"}
                        >
                            {variation.name === "style2" && (
                                <PBGResponsiveRangeControl
                                    label={__(
                                        "Bottom Offset",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={bottomOffset}
                                    onChange={(value) =>
                                        setAttributes({ bottomOffset: value })
                                    }
                                    min={0}
                                    max={500}
                                    step={1}
                                    showUnit={true}
                                    units={["px", "em", "rem"]}
                                    defaultValue={
                                        metadata.attributes.bottomOffset.default
                                    }
                                />
                            )}
                            <PBGSpacingControl
                                label={__(
                                    "Padding",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={contentPadding}
                                onChange={(value) =>
                                    setAttributes({ contentPadding: value })
                                }
                                showUnits={true}
                                responsive={true}
                            />
                        </AdvancedPanel>
                    </InspectorTab>
                    <InspectorTab key={"advance"}></InspectorTab>
                </InspectorTabs>
            </InspectorControls>
        </Fragment>
    );
}
export default memo(Inspector);
