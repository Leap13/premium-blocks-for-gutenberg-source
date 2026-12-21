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
    AdvancedPanel,
    PBGResponsiveRadioControl,
    PBGResponsiveRangeControl,
    PBGRangeControl,
    PBGColorControl,
    PBGSpacingControl,
    PBGBackgroundControl,
    PBGShadowControl,
    Icons,
    PBGBorderControl,
} from "@pbg/components";
import { filterEmptyAttributes } from "@pbg/helpers";
import metadata from "../../../blocks-config/testimonials/block.json";

const Inspector = ({ attributes, setAttributes }) => {
    const {
        align,
        quotSize,
        quoteStyles,
        topPosition,
        bottomPosition,
        background,
        boxShadow,
        padding,
        containerBorder,
    } = attributes;

    const saveQuoteStyles = (value) => {
        const newUpdate = [{ ...quoteStyles?.[0], ...value }];

        setAttributes({ quoteStyles: filterEmptyAttributes(newUpdate) });
    };

    return (
        <InspectorControls key="inspector">
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key="layout">
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-testimonial-general-settings"}
                    >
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
                <InspectorTab key="style">
                    <AdvancedPanel
                        title={__("Quotations", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-testimonial-quot-style"}
                    >
                        <PBGResponsiveRangeControl
                            label={__("Size", "premium-blocks-for-gutenberg")}
                            value={quotSize}
                            onChange={(value) =>
                                setAttributes({ quotSize: value })
                            }
                            showUnit={true}
                            units={["px", "em", "%"]}
                            defaultValue={metadata.attributes.quotSize.default}
                        />
                        <PBGColorControl
                            label={__(
                                "Quotations Color",
                                "premium-blocks-for-gutenberg"
                            )}
                            colorValue={quoteStyles?.[0]?.quotColor}
                            onColorChange={(newValue) =>
                                saveQuoteStyles({ quotColor: newValue })
                            }
                        />
                        <PBGRangeControl
                            label={__(
                                "Opacity",
                                "premium-blocks-for-gutenberg"
                            )}
                            value={quoteStyles?.[0]?.quotOpacity}
                            onChange={(newValue) =>
                                saveQuoteStyles({ quotOpacity: newValue })
                            }
                            defaultValue={
                                metadata.attributes.quoteStyles.default[0]
                                    .quotOpacity
                            }
                        />
                        <PBGSpacingControl
                            label={__(
                                "Top Icon Position",
                                "premium-blocks-for-gutenberg"
                            )}
                            value={topPosition}
                            onChange={(value) =>
                                setAttributes({ topPosition: value })
                            }
                            responsive={true}
                            showUnits={true}
                            renderedSides={["top", "left"]}
                            defaultValue={
                                metadata.attributes.topPosition.default
                            }
                        />
                        <PBGSpacingControl
                            label={__(
                                "Bottom Icon Position",
                                "premium-blocks-for-gutenberg"
                            )}
                            value={bottomPosition}
                            onChange={(value) =>
                                setAttributes({ bottomPosition: value })
                            }
                            responsive={true}
                            showUnits={true}
                            renderedSides={["bottom", "right"]}
                            defaultValue={
                                metadata.attributes.bottomPosition.default
                            }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Container", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-testimonial-container-style"}
                    >
                        <PBGBackgroundControl
                            value={background}
                            onChange={(value) =>
                                setAttributes({ background: value })
                            }
                        />
                        <PBGShadowControl
                            boxShadow={true}
                            value={boxShadow}
                            onChange={(value) =>
                                setAttributes({ boxShadow: value })
                            }
                        />
                        <PBGBorderControl
                            label={__("Border", "premium-blocks-for-gutenberg")}
                            value={containerBorder}
                            onChange={(value) =>
                                setAttributes({
                                    containerBorder: value,
                                })
                            }
                        />
                        <PBGSpacingControl
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg"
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
                <InspectorTab key="advance"></InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
};

export default memo(Inspector);
