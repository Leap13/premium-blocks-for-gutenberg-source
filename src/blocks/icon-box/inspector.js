/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { Fragment, memo } from "@wordpress/element";
import { InspectorControls, BlockControls } from "@wordpress/block-editor";
import { ToolbarGroup, ToolbarButton, Dashicon } from "@wordpress/components";
/**
 * Internal dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    AdvancedPanel,
    Icons,
    PBGResponsiveRadioControl,
    PBGRangeControl,
    PBGSelectControl,
    PBGBackgroundControl,
    PBGSpacingControl,
    PBGShadowControl,
    PBGBorderControl,
    InsideTabs,
    InsideTab,
    alignIcons,
} from "@pbg/components";
import metadata from "../../../blocks-config/icon-box/block.json";

const LAYOUT = [
    {
        value: "left",
        label: __("Left", "premium-blocks-for-gutenberg"),
    },
    {
        value: "right",
        label: __("Right", "premium-blocks-for-gutenberg"),
    },
];

const VERTICAL_ALIGNMENT = [
    {
        label: __("Top", "premium-blocks-for-gutenberg"),
        value: "flex-start",
        icon: alignIcons.vertical_top,
    },
    {
        label: __("Middle", "premium-blocks-for-gutenberg"),
        value: "center",
        icon: alignIcons.vertical_middle,
    },
    {
        label: __("Bottom", "premium-blocks-for-gutenberg"),
        value: "flex-end",
        icon: alignIcons.vertical_bottom,
    },
];

function Inspector({ attributes, setAttributes }) {
    const {
        containerPadding,
        containerMargin,
        containerBorder,
        containerBackground,
        containerHoverBackground,
        containerShadow,
        containerHoverShadow,
        align,
        variation,
        showVariation,
        iconPosition,
        iconRange,
        iconHorRange,
        containerHoverBorder,
        verticalAlign,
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
                            panelName={"pbg-iconbox-general-layout"}
                        >
                            {(variation.name == "horizontal" ||
                                variation.name == "Advanced-Horizontal") && (
                                <PBGSelectControl
                                    options={LAYOUT}
                                    label={__(
                                        "Icon Position",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={iconPosition}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            iconPosition: newValue,
                                        })
                                    }
                                />
                            )}
                            {variation.name == "Advanced-Vertical" && (
                                <PBGRangeControl
                                    label={__(
                                        "Icon Range",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={iconRange}
                                    min={0}
                                    max={100}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            iconRange: parseInt(newValue),
                                        })
                                    }
                                    defaultValue={
                                        metadata.attributes.iconRange.default
                                    }
                                />
                            )}
                            {variation.name == "Advanced-Horizontal" && (
                                <PBGRangeControl
                                    label={__(
                                        "Icon Range",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={iconHorRange}
                                    min={0}
                                    max={100}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            iconHorRange: parseInt(newValue),
                                        })
                                    }
                                    defaultValue={
                                        metadata.attributes.iconHorRange.default
                                    }
                                />
                            )}
                            <PBGResponsiveRadioControl
                                label={__(
                                    "Content Alignment",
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
                            {variation.name == "horizontal" && (
                                <PBGResponsiveRadioControl
                                    label={__(
                                        "Content Vertical Alignment",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    choices={VERTICAL_ALIGNMENT}
                                    value={verticalAlign}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            verticalAlign: newValue,
                                        })
                                    }
                                    showIcons={true}
                                />
                            )}
                        </AdvancedPanel>
                    </InspectorTab>
                    <InspectorTab key={"style"}>
                        <AdvancedPanel
                            initialOpen={true}
                            className="premium-panel-body"
                            panelName={"pbg-iconbox-container-style"}
                        >
                            <InsideTabs>
                                <InsideTab
                                    tabTitle={__(
                                        "Normal",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                >
                                    <PBGBackgroundControl
                                        value={containerBackground}
                                        onChange={(value) =>
                                            setAttributes({
                                                containerBackground: value,
                                            })
                                        }
                                        defaultValue={
                                            metadata.attributes
                                                .containerBackground.default
                                        }
                                    />
                                    <PBGShadowControl
                                        value={containerShadow}
                                        onChange={(value) =>
                                            setAttributes({
                                                containerShadow: value,
                                            })
                                        }
                                        boxShadow={true}
                                    />
                                    <PBGBorderControl
                                        label={__(
                                            "Border",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={containerBorder}
                                        onChange={(value) =>
                                            setAttributes({
                                                containerBorder: value,
                                            })
                                        }
                                    />
                                </InsideTab>
                                <InsideTab
                                    tabTitle={__(
                                        "Hover",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                >
                                    <PBGBackgroundControl
                                        value={containerHoverBackground}
                                        onChange={(value) =>
                                            setAttributes({
                                                containerHoverBackground: value,
                                            })
                                        }
                                        defaultValue={
                                            metadata.attributes
                                                .containerHoverBackground
                                                .default
                                        }
                                    />
                                    <PBGShadowControl
                                        label={__(
                                            "Hover Box Shadow",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={containerHoverShadow}
                                        onChange={(value) =>
                                            setAttributes({
                                                containerHoverShadow: value,
                                            })
                                        }
                                        boxShadow={true}
                                    />
                                    <PBGBorderControl
                                        label={__(
                                            "Border",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={containerHoverBorder}
                                        onChange={(value) =>
                                            setAttributes({
                                                containerHoverBorder: value,
                                            })
                                        }
                                    />
                                </InsideTab>
                            </InsideTabs>
                            <PBGSpacingControl
                                label={__(
                                    "Margin",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={containerMargin}
                                onChange={(value) =>
                                    setAttributes({
                                        containerMargin: value,
                                    })
                                }
                                showUnits={false}
                                responsive={true}
                            />
                            <PBGSpacingControl
                                label={__(
                                    "Padding",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={containerPadding}
                                onChange={(value) =>
                                    setAttributes({
                                        containerPadding: value,
                                    })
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
