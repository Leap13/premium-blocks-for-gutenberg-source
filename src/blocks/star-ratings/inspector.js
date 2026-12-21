/**
 * Wordpress dependencies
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
    AdvancedPanel,
    Icons,
    PBGResponsiveRadioControl,
    PBGIconPicker,
    PBGRangeControl,
    PBGRadioControl,
    PBGResponsiveRangeControl,
    PBGColorControl,
    PBGTypoControl,
    PBGToggleControl,
} from "@pbg/components";
import metadata from "../../../blocks-config/star-ratings/block.json";

const RATING_ICONS = [
    {
        label: __("Icon", "premium-blocks-for-gutenberg"),
        value: "icon",
    },
    {
        label: __("SVG", "premium-blocks-for-gutenberg"),
        value: "svg",
    },
];

const POSITIONS = [
    {
        label: __("Bottom", "premium-blocks-for-gutenberg"),
        value: "bottom",
        icon: Icons.positionTop,
    },
    {
        label: __("Left", "premium-blocks-for-gutenberg"),
        value: "left",
        icon: Icons.positionRight,
    },

    {
        label: __("Top", "premium-blocks-for-gutenberg"),
        value: "top",
        icon: Icons.positionBottom,
    },
    {
        label: __("Right", "premium-blocks-for-gutenberg"),
        value: "right",
        icon: Icons.positionLeft,
    },
];


function Inspector({ attributes, setAttributes }) {
    const {
        rateScale,
        rateValue,
        ratingIcon,
        selectedIcon,
        svgUrl,
        ratePosition,
        titleGap,
        rateGap,
        rateAlign,
        rateSize,
        rateColor,
        unmarkedColor,
        textColor,
        typography,
        showTitle
    } = attributes;

    return (
        <InspectorControls key={"inspector"}>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-ratings-layout"}
                    >
                        <PBGToggleControl
                            label={__(
                                "Display Title",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={showTitle}
                            onChange={(newValue) =>
                                setAttributes({ showTitle: newValue })
                            }
                        />
                        <PBGRangeControl
                            label={__(
                                "Number Of Stars",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={rateScale}
                            onChange={(value) =>
                                setAttributes({
                                    rateScale: value,
                                })
                            }
                            defaultValue={metadata.attributes.rateScale.default}
                            min={1}
                            max={10}
                            step={1}
                        />
                        <PBGRangeControl
                            label={__(
                                "Rating Score",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={rateValue}
                            onChange={(value) =>
                                setAttributes({
                                    rateValue: value,
                                })
                            }
                            defaultValue={metadata.attributes.rateValue.default}
                            min={1}
                            max={rateScale}
                            step={0.1}
                        />
                        <PBGRadioControl
                            choices={RATING_ICONS}
                            value={ratingIcon}
                            onChange={(newValue) =>
                                setAttributes({ ratingIcon: newValue })
                            }
                            label={__(
                                "Star Icon Type",
                                "premium-blocks-for-gutenberg",
                            )}
                            isDeselectable={false}
                        />
                        {
                            ratingIcon == 'icon' ?
                                <PBGIconPicker
                                    iconTypeSelect={"icon"}
                                    selectedIcon={selectedIcon}
                                    name="star-rating-trigger"
                                    setAttributes={setAttributes}
                                />
                                : <PBGIconPicker
                                    iconTypeSelect={"svg"}
                                    svgUrl={svgUrl}
                                    name="star-rating-trigger"
                                    setAttributes={setAttributes}
                                />
                        }
                        {showTitle && <>
                            <PBGResponsiveRadioControl
                                choices={POSITIONS}
                                value={ratePosition}
                                onChange={(newValue) => {
                                    setAttributes({
                                        ratePosition: newValue,
                                    });
                                }}
                                label={__(
                                    "Star Position",
                                    "premium-blocks-for-gutenberg",
                                )}
                                showIcons={true}
                                isDeselectable={false}
                            />
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Title and Stars Gap",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={titleGap}
                                onChange={(newValue) =>
                                    setAttributes({
                                        titleGap: newValue,
                                    })
                                }
                                units={["px", "em", "%"]}
                                showUnit={true}
                                min={0}
                                max={500}
                                defaultValue={
                                    metadata.attributes.titleGap.default
                                }
                            />
                        </>
                        }
                        <PBGResponsiveRangeControl
                            label={__(
                                "Gap Between Stars",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={rateGap}
                            onChange={(newValue) =>
                                setAttributes({
                                    rateGap: newValue,
                                })
                            }
                            units={["px", "em", "%"]}
                            showUnit={true}
                            min={0}
                            max={500}
                            defaultValue={
                                metadata.attributes.rateGap.default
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
                            value={rateAlign}
                            onChange={(value) =>
                                setAttributes({ rateAlign: value })
                            }
                            showIcons={true}
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"style"}>
                    <AdvancedPanel
                        title={__("Icon Style", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-icon-style"}
                    >
                        <PBGResponsiveRangeControl
                            label={__(
                                "Size",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={rateSize}
                            onChange={(newValue) =>
                                setAttributes({
                                    rateSize: newValue,
                                })
                            }
                            units={["px", "em", "%"]}
                            showUnit={true}
                            min={0}
                            max={500}
                            defaultValue={
                                metadata.attributes.rateSize.default
                            }
                        />
                        <PBGColorControl
                            label={__(
                                "Color",
                                "premium-blocks-for-gutenberg",
                            )}
                            colorValue={rateColor}
                            onColorChange={(newValue) =>
                                setAttributes({
                                    rateColor: newValue,
                                })
                            }
                        />
                        <PBGColorControl
                            label={__(
                                "Unmarked Color",
                                "premium-blocks-for-gutenberg",
                            )}
                            colorValue={unmarkedColor}
                            onColorChange={(newValue) =>
                                setAttributes({
                                    unmarkedColor: newValue,
                                })
                            }
                        />
                    </AdvancedPanel>
                    {showTitle && <AdvancedPanel
                        title={__("Title Style", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-text-style"}
                    >
                        <PBGTypoControl
                            value={typography}
                            onChange={(newValue) =>
                                setAttributes({ typography: newValue })
                            }
                        />
                        <PBGColorControl
                            label={__(
                                "Color",
                                "premium-blocks-for-gutenberg",
                            )}
                            colorValue={textColor}
                            onColorChange={(newValue) =>
                                setAttributes({
                                    textColor: newValue,
                                })
                            }
                        />
                    </AdvancedPanel>
                    }
                </InspectorTab>
                <InspectorTab key={"advance"}></InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
}

export default memo(Inspector);