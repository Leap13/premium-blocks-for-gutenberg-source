/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { InspectorControls } from "@wordpress/block-editor";
import { memo } from "@wordpress/element";

/**
 * Internal dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    Icons,
    AdvancedPanel,
    PBGTypoControl,
    PBGRadioControl,
    PBGResponsiveRadioControl,
    PBGResponsiveRangeControl,
    PBGBackgroundControl,
    PBGColorControl,
    PBGShadowControl,
    PBGBorderControl,
    PBGSpacingControl,
} from "@pbg/components";
import metadata from "../../../blocks-config/text/block.json";

const TEXT_TAGS = [
    {
        value: "h1",
        label: __("H1", "premium-blocks-for-gutenberg"),
    },
    {
        value: "h2",
        label: __("H2", "premium-blocks-for-gutenberg"),
    },
    {
        value: "h3",
        label: __("H3", "premium-blocks-for-gutenberg"),
    },
    {
        value: "h4",
        label: __("H4", "premium-blocks-for-gutenberg"),
    },
    {
        value: "h5",
        label: __("H5", "premium-blocks-for-gutenberg"),
    },
    {
        value: "h6",
        label: __("H6", "premium-blocks-for-gutenberg"),
    },
    {
        value: "div",
        label: __("DIV", "premium-blocks-for-gutenberg"),
    },
    {
        value: "span",
        label: __("SPAN", "premium-blocks-for-gutenberg"),
    },
    {
        value: "p",
        label: __("P", "premium-blocks-for-gutenberg"),
    },
];

const TEXT_ALIGN_CHOICES = [
    {
        value: "left",
        label: __("Left", "premium-blocks-for-gutenberg"),
        icon: Icons.alignLeft,
    },
    {
        value: "center",
        label: __("Center", "premium-blocks-for-gutenberg"),
        icon: Icons.alignCenter,
    },
    {
        value: "right",
        label: __("Right", "premium-blocks-for-gutenberg"),
        icon: Icons.alignRight,
    },
];

function Inspector({ attributes, setAttributes }) {
    const {
        typography,
        padding,
        margin,
        border,
        textShadow,
        align,
        color,
        background,
        textTag,
        rotateText,
    } = attributes;
    return (
        <InspectorControls>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-text-display-layout"}
                    >
                        <PBGRadioControl
                            choices={TEXT_TAGS}
                            value={textTag}
                            onChange={(newValue) =>
                                setAttributes({ textTag: newValue })
                            }
                            label={__(
                                "Text Tag",
                                "premium-blocks-for-gutenberg",
                            )}
                            isDeselectable={false}
                            isAdaptiveWidth={true}
                            isMedium={true}
                        />
                        <PBGResponsiveRangeControl
                            label={__(
                                "Rotate (degrees)",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={rotateText}
                            onChange={(newValue) =>
                                setAttributes({
                                    rotateText: newValue,
                                })
                            }
                            min={-180}
                            max={180}
                            step={1}
                            defaultValue={
                                metadata.attributes.rotateText.default
                            }
                        />
                        <PBGResponsiveRadioControl
                            choices={TEXT_ALIGN_CHOICES}
                            value={align}
                            onChange={(newValue) =>
                                setAttributes({ align: newValue })
                            }
                            label={__(
                                "Text Align",
                                "premium-blocks-for-gutenberg",
                            )}
                            showIcons={true}
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"style"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-text-general-styles"}
                    >
                        <PBGTypoControl
                            value={typography}
                            onChange={(newValue) =>
                                setAttributes({ typography: newValue })
                            }
                        />
                        <PBGBackgroundControl
                            value={background}
                            onChange={(value) =>
                                setAttributes({
                                    background: value,
                                })
                            }
                            defaultValue={
                                metadata.attributes.background.default
                            }
                        />
                        <PBGColorControl
                            label={__("Color", "premium-blocks-for-gutenberg")}
                            colorValue={color}
                            onColorChange={(value) =>
                                setAttributes({ color: value })
                            }
                        />
                        <PBGShadowControl
                            label={__(
                                "Text Shadow",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={textShadow}
                            onChange={(value) =>
                                setAttributes({ textShadow: value })
                            }
                        />
                        <PBGBorderControl
                            label={__("Border", "premium-blocks-for-gutenberg")}
                            value={border}
                            onChange={(value) =>
                                setAttributes({ border: value })
                            }
                        />
                        <PBGSpacingControl
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            value={margin}
                            onChange={(value) =>
                                setAttributes({ margin: value })
                            }
                            showUnits={true}
                            responsive={true}
                        />
                        <PBGSpacingControl
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={padding}
                            onChange={(value) =>
                                setAttributes({ padding: value })
                            }
                            responsive={true}
                            showUnits={true}
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"advance"}></InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
}

export default memo(Inspector);
