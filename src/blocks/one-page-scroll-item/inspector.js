/**
 * Wordpress dependdencies
 */
import { __ } from "@wordpress/i18n";
import { memo, Fragment } from "@wordpress/element";
import { InspectorControls, BlockControls } from "@wordpress/block-editor";
import { ToolbarGroup, ToolbarButton } from "@wordpress/components";
/**
 * Internal dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    PBGBackgroundControl,
    PBGSpacingControl,
    PBGRangeControl,
    PBGFiltersControl,
    PBGSelectControl,
    AdvancedPanel,
    Icons,
} from "@pbg/components";
import metadata from "../../../blocks-config/one-page-scroll-item/block.json";

const BLEND_MODES = [
    {
        label: "Normal",
        value: "normal",
    },
    {
        label: "Multiply",
        value: "multiply",
    },
    {
        label: "Screen",
        value: "screen",
    },
    {
        label: "Overlay",
        value: "overlay",
    },
    {
        label: "Darken",
        value: "darken",
    },
    {
        label: "Lighten",
        value: "lighten",
    },
    {
        label: "Color Dodge",
        value: "color-dodge",
    },
    {
        label: "Saturation",
        value: "saturation",
    },
    {
        label: "Color",
        value: "color",
    },
    {
        label: "Luminosity",
        value: "luminosity",
    },
];

function Inspector({
    attributes,
    setAttributes,
    addScrollItem,
    removeScrollItem,
}) {
    const {
        scrollItemBackground,
        scrollItemBackgroundOverlay,
        overlayOpacity,
        overlayFilter,
        overlayBlendMode,
        scrollItemPadding,
        scrollItemMargin,
    } = attributes;

    return (
        <Fragment>
            <BlockControls>
                <ToolbarGroup>
                    <ToolbarButton
                        icon="plus-alt2"
                        label={__(
                            "Add One Page Scroll Item",
                            "premium-blocks-for-gutenberg"
                        )}
                        onClick={addScrollItem}
                    />
                    <ToolbarButton
                        icon="minus"
                        label={__(
                            "Remove One Page Scroll Item",
                            "premium-blocks-for-gutenberg"
                        )}
                        onClick={removeScrollItem}
                    />
                    <div className="premium-toolbar-group-pb-badge">
                        {Icons.pbBadge}
                    </div>
                </ToolbarGroup>
            </BlockControls>
            <InspectorControls key={"inspector"}>
                <InspectorTabs tabs={["style", "advance"]}>
                    <InspectorTab key={"style"}>
                        <AdvancedPanel
                            title={__(
                                "Background",
                                "premium-blocks-for-gutenberg"
                            )}
                            className="premium-panel-body"
                            panelName="pbg-one-page-scroll-item-background-style"
                        >
                            <PBGBackgroundControl
                                label={__(
                                    "Background Type",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={scrollItemBackground}
                                onChange={(value) =>
                                    setAttributes({
                                        scrollItemBackground: value,
                                    })
                                }
                                defaultValue={
                                    metadata.attributes.scrollItemBackground
                                        .default
                                }
                            />
                        </AdvancedPanel>
                        <AdvancedPanel
                            title={__(
                                "Background Overlay",
                                "premium-blocks-for-gutenberg"
                            )}
                            className="premium-panel-body"
                            panelName="pbg-one-page-scroll-item-background-overlay-style"
                        >
                            <PBGBackgroundControl
                                label={__(
                                    "Background Type",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={scrollItemBackgroundOverlay}
                                onChange={(value) =>
                                    setAttributes({
                                        scrollItemBackgroundOverlay: value,
                                    })
                                }
                                defaultValue={
                                    metadata.attributes
                                        .scrollItemBackgroundOverlay.default
                                }
                            />
                            {(scrollItemBackgroundOverlay?.["backgroundType"] ==
                                "solid" ||
                                scrollItemBackgroundOverlay?.[
                                    "backgroundType"
                                ] == "gradient") && (
                                <Fragment>
                                    <PBGRangeControl
                                        label={__(
                                            "Opacity",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={overlayOpacity}
                                        min={1}
                                        max={100}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                overlayOpacity: newValue,
                                            })
                                        }
                                        defaultValue={
                                            metadata.attributes.overlayOpacity
                                                .default
                                        }
                                    />
                                    <PBGFiltersControl
                                        label={__(
                                            "Overlay Filters",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={overlayFilter}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                overlayFilter: newValue,
                                            })
                                        }
                                    />
                                    <PBGSelectControl
                                        label={__(
                                            "Blend Mode",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={overlayBlendMode}
                                        onChange={(newSelect) =>
                                            setAttributes({
                                                overlayBlendMode: newSelect,
                                            })
                                        }
                                        options={BLEND_MODES}
                                    />
                                </Fragment>
                            )}
                        </AdvancedPanel>
                        <AdvancedPanel
                            title={__(
                                "Spacing",
                                "premium-blocks-for-gutenberg"
                            )}
                            className="premium-panel-body"
                            panelName="pbg-one-page-scroll-item-spacing-style"
                        >
                            <PBGSpacingControl
                                label={__(
                                    "Padding",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={scrollItemPadding}
                                onChange={(value) =>
                                    setAttributes({
                                        scrollItemPadding: value,
                                    })
                                }
                                showUnits={true}
                                responsive={true}
                            />
                            <PBGSpacingControl
                                label={__(
                                    "Margin",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={scrollItemMargin}
                                onChange={(value) =>
                                    setAttributes({
                                        scrollItemMargin: value,
                                    })
                                }
                                showUnits={true}
                                responsive={true}
                            />
                        </AdvancedPanel>
                    </InspectorTab>
                    <InspectorTab key={"layout"}></InspectorTab>
                </InspectorTabs>
            </InspectorControls>
        </Fragment>
    );
}

export default memo(Inspector);
