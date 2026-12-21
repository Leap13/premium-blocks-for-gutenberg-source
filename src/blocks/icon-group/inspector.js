/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { Fragment, memo } from "@wordpress/element";
import { InspectorControls } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    Icons,
    InsideTabs,
    InsideTab,
    AdvancedPanel,
    PBGSelectControl,
    PBGResponsiveRadioControl,
    PBGResponsiveRangeControl,
    PBGBorderControl,
    PBGSpacingControl,
    PBGColorControl,
} from "@pbg/components";
import metadata from "./block.json";

const GroupAlign = [
    {
        value: "horizontal",
        label: __("Horizontal", "premium-blocks-for-gutenberg"),
    },
    {
        value: "vertical",
        label: __("Vertical", "premium-blocks-for-gutenberg"),
    },
];

const EFFECTS = [
    {
        value: "none",
        label: __("None", "premium-blocks-for-gutenberg"),
    },
    {
        value: "pulse",
        label: __("Pulse", "premium-blocks-for-gutenberg"),
    },
    {
        value: "rotate",
        label: __("Rotate", "premium-blocks-for-gutenberg"),
    },
    {
        value: "drotate",
        label: __("3D Rotate", "premium-blocks-for-gutenberg"),
    },
    {
        value: "buzz",
        label: __("Buzz", "premium-blocks-for-gutenberg"),
    },
    {
        value: "drop",
        label: __("Drop Shadow", "premium-blocks-for-gutenberg"),
    },
    {
        value: "wobble",
        label: __("Wobble", "premium-blocks-for-gutenberg"),
    },
];

function Inspector({ attributes, setAttributes }) {
    const {
        align,
        groupAlign,
        iconsSize,
        iconsGap,
        groupIconBorder,
        groupIconMargin,
        groupIconPadding,
        groupIconColor,
        groupIconBack,
        groupIconHoverColor,
        groupIconHoverBack,
        hoversEffect,
    } = attributes;

    return (
        <InspectorControls>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-icongroup-general-layout"}
                    >
                        <PBGSelectControl
                            label={__(
                                "Group Alignment",
                                "premium-blocks-for-gutenberg",
                            )}
                            options={GroupAlign}
                            value={groupAlign}
                            onChange={(newEffect) =>
                                setAttributes({ groupAlign: newEffect })
                            }
                        />
                        <PBGSelectControl
                            label={__(
                                "Hover Effect",
                                "premium-blocks-for-gutenberg",
                            )}
                            options={EFFECTS}
                            value={hoversEffect}
                            onChange={(newEffect) =>
                                setAttributes({
                                    hoversEffect: newEffect,
                                })
                            }
                        />
                        <PBGResponsiveRadioControl
                            label={__(
                                "Alignment",
                                "premium-blocks-for-gutenberg",
                            )}
                            choices={[
                                {
                                    value: "left",
                                    label: __(
                                        "Left",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: Icons.alignLeft,
                                },
                                {
                                    value: "center",
                                    label: __(
                                        "Center",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: Icons.alignCenter,
                                },
                                {
                                    value: "right",
                                    label: __(
                                        "Right",
                                        "premium-blocks-for-gutenberg",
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
                        panelName={"pbg-icongroup-general-style"}
                    >
                        <PBGResponsiveRangeControl
                            label={__(
                                "Icons Size",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={iconsSize}
                            onChange={(value) =>
                                setAttributes({ iconsSize: value })
                            }
                            min={0}
                            max={300}
                            step={1}
                            showUnit={true}
                            units={["px", "em", "rem"]}
                            defaultValue={metadata.attributes.iconsSize.default}
                        />

                        <PBGResponsiveRangeControl
                            label={__(
                                "Icons Gap",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={iconsGap}
                            onChange={(value) =>
                                setAttributes({ iconsGap: value })
                            }
                            min={0}
                            max={300}
                            step={1}
                            showUnit={true}
                            units={["px", "em", "rem"]}
                            defaultValue={metadata.attributes.iconsGap.default}
                        />
                        <InsideTabs>
                            <InsideTab
                                tabTitle={__(
                                    "Normal",
                                    "premium-blocks-for-gutenberg",
                                )}
                            >
                                <Fragment>
                                    <PBGColorControl
                                        label={__(
                                            "Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={groupIconColor}
                                        onColorChange={(value) =>
                                            setAttributes({
                                                groupIconColor: value,
                                            })
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            "Background Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={groupIconBack}
                                        onColorChange={(value) =>
                                            setAttributes({
                                                groupIconBack: value,
                                            })
                                        }
                                    />
                                </Fragment>
                            </InsideTab>
                            <InsideTab
                                tabTitle={__(
                                    "Hover",
                                    "premium-blocks-for-gutenberg",
                                )}
                            >
                                <Fragment>
                                    <PBGColorControl
                                        label={__(
                                            "Hover Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={groupIconHoverColor}
                                        onColorChange={(value) =>
                                            setAttributes({
                                                groupIconHoverColor: value,
                                            })
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            "Hover Background Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={groupIconHoverBack}
                                        onColorChange={(value) =>
                                            setAttributes({
                                                groupIconHoverBack: value,
                                            })
                                        }
                                    />
                                </Fragment>
                            </InsideTab>
                        </InsideTabs>
                        <PBGBorderControl
                            label={__("Border", "premium-blocks-for-gutenberg")}
                            value={groupIconBorder}
                            onChange={(value) =>
                                setAttributes({ groupIconBorder: value })
                            }
                        />
                        <PBGSpacingControl
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            value={groupIconMargin}
                            onChange={(value) =>
                                setAttributes({ groupIconMargin: value })
                            }
                            showUnits={true}
                            responsive={true}
                        />
                        <PBGSpacingControl
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={groupIconPadding}
                            onChange={(value) =>
                                setAttributes({ groupIconPadding: value })
                            }
                            showUnits={true}
                            responsive={true}
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"advance"}></InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
}
export default memo(Inspector);
