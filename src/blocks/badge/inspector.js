/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { memo } from "@wordpress/element";
import { InspectorControls } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    Icons,
    AdvancedPanel,
    PBGTypoControl,
    PBGSelectControl,
    PBGRadioControl,
    PBGResponsiveRangeControl,
    PBGShadowControl,
    PBGColorControl,
} from "@pbg/components";
import metadata from "../../../blocks-config/badge/block.json";

const TYPE = [
    {
        value: "triangle",
        label: __("Triangle", "premium-blocks-for-gutenberg"),
    },
    {
        value: "circle",
        label: __("Circle", "premium-blocks-for-gutenberg"),
    },
    {
        value: "stripe",
        label: __("Stripe", "premium-blocks-for-gutenberg"),
    },
    {
        value: "flag",
        label: __("Flag", "premium-blocks-for-gutenberg"),
    },
];

function Inspector({ attributes, setAttributes }) {
    const {
        color,
        typography,
        position,
        vOffset,
        hOffset,
        backgroundColor,
        textWidth,
        badgeSize,
        type,
        badgeCircleSize,
        boxShadow,
    } = attributes;

    return (
        <InspectorControls>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-badge-display-options "}
                    >
                        <PBGSelectControl
                            label={__("Type", "premium-blocks-for-gutenberg")}
                            value={type}
                            onChange={(newValue) =>
                                setAttributes({ type: newValue })
                            }
                            options={TYPE}
                        />
                        {type == "triangle" && (
                            <>
                                <PBGResponsiveRangeControl
                                    label={__(
                                        "Text Width",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={textWidth}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            textWidth: newValue,
                                        })
                                    }
                                    showUnit={false}
                                    defaultValue={
                                        metadata.attributes.textWidth.default
                                    }
                                    max={200}
                                    step={1}
                                />
                                <PBGResponsiveRangeControl
                                    label={__(
                                        "Badge Size",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={badgeSize}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            badgeSize: newValue,
                                        })
                                    }
                                    showUnit={false}
                                    defaultValue={
                                        metadata.attributes.badgeSize.default
                                    }
                                    max={250}
                                    step={1}
                                />
                            </>
                        )}
                        {type === "circle" && (
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Badge Size",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={badgeCircleSize}
                                onChange={(newValue) =>
                                    setAttributes({
                                        badgeCircleSize: newValue,
                                    })
                                }
                                showUnit={false}
                                defaultValue={
                                    metadata.attributes.badgeCircleSize.default
                                }
                                max={10}
                                step={1}
                            />
                        )}
                        <PBGRadioControl
                            choices={[
                                {
                                    value: "left",
                                    label: __(
                                        "Left",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: Icons.arrowLeft,
                                },
                                {
                                    value: "right",
                                    label: __(
                                        "Right",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: Icons.arrowRight,
                                },
                            ]}
                            value={position}
                            onChange={(newEffect) =>
                                setAttributes({ position: newEffect })
                            }
                            label={__(
                                "Position",
                                "premium-blocks-for-gutenberg",
                            )}
                            showIcons={true}
                        />
                        {type !== "stripe" && (
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Vertical Offset",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={vOffset}
                                onChange={(value) =>
                                    setAttributes({ vOffset: value })
                                }
                                min={0}
                                max={100}
                                step={1}
                                showUnit={true}
                                units={["px", "em", "%"]}
                                defaultValue={
                                    metadata.attributes.vOffset.default
                                }
                            />
                        )}
                        {(type === "triangle" ||
                            type === "circle" ||
                            type == undefined) && (
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Horizontal Offset",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={hOffset}
                                onChange={(value) =>
                                    setAttributes({ hOffset: value })
                                }
                                min={0}
                                max={150}
                                step={1}
                                showUnit={true}
                                units={["px", "em", "%"]}
                                defaultValue={
                                    metadata.attributes.hOffset.default
                                }
                            />
                        )}
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"style"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-badge-general-style "}
                    >
                        <PBGTypoControl
                            value={typography}
                            onChange={(newValue) =>
                                setAttributes({ typography: newValue })
                            }
                        />
                        <PBGColorControl
                            label={__("Color", "premium-blocks-for-gutenberg")}
                            colorValue={color}
                            colorDefault={metadata.attributes.color.default}
                            onColorChange={(value) =>
                                setAttributes({ color: value })
                            }
                        />
                        <PBGColorControl
                            label={__(
                                "Background Color",
                                "premium-blocks-for-gutenberg",
                            )}
                            colorValue={backgroundColor}
                            colorDefault={
                                metadata.attributes.backgroundColor.default
                            }
                            onColorChange={(value) =>
                                setAttributes({ backgroundColor: value })
                            }
                        />
                        {type !== "triangle" && (
                            <PBGShadowControl
                                value={boxShadow}
                                boxShadow={true}
                                onChange={(value) =>
                                    setAttributes({
                                        boxShadow: value,
                                    })
                                }
                            />
                        )}
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"advance"}></InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
}
export default memo(Inspector);
