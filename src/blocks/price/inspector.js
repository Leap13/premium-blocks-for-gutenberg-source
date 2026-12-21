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
    Icons,
    alignIcons,
    AdvancedPanel,
    PBGTypoControl,
    PBGResponsiveRadioControl,
    PBGTextControl,
    PBGSpacingControl,
    PBGColorControl,
} from "@pbg/components";

const ALIGNS = [
    {
        value: "flex-start",
        label: __("Top", "premium-blocks-for-gutenberg"),
        icon: alignIcons.vertical_top,
    },
    {
        value: "center",
        label: __("Middle", "premium-blocks-for-gutenberg"),
        icon: alignIcons.vertical_middle,
    },
    {
        value: "flex-end",
        label: __("Bottom", "premium-blocks-for-gutenberg"),
        icon: alignIcons.vertical_bottom,
    },
];

function Inspector({ attributes, setAttributes }) {
    const {
        align,
        padding,
        margin,
        slashedTypography,
        slashedColor,
        slashedAlign,
        slashedBgColor,
        currencyTypography,
        currencyColor,
        currencyAlign,
        currencyBgColor,
        priceTypography,
        priceColor,
        priceAlign,
        priceBgColor,
        dividerTypography,
        dividerColor,
        dividerAlign,
        dividerBgColor,
        durationTypography,
        durationColor,
        durationAlign,
        durationBgColor,
        slashedPriceText,
        currencyText,
        priceText,
        dividerText,
        durationText,
    } = attributes;

    return (
        <InspectorControls>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-price-container-layout"}
                    >
                        <PBGResponsiveRadioControl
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
                            onChange={(align) =>
                                setAttributes({ align: align })
                            }
                            label={__("Align", "premium-blocks-for-gutenberg")}
                            showIcons={true}
                        />
                        <PBGTextControl
                            label={__(
                                "Slashed Price",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={slashedPriceText}
                            onChange={(value) =>
                                setAttributes({ slashedPriceText: value })
                            }
                        />
                        <PBGTextControl
                            label={__(
                                "Currency",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={currencyText}
                            onChange={(value) =>
                                setAttributes({ currencyText: value })
                            }
                        />
                        <PBGTextControl
                            label={__("Price", "premium-blocks-for-gutenberg")}
                            value={priceText}
                            onChange={(value) =>
                                setAttributes({ priceText: value })
                            }
                        />
                        <PBGTextControl
                            label={__(
                                "Divider",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={dividerText}
                            onChange={(value) =>
                                setAttributes({ dividerText: value })
                            }
                        />
                        <PBGTextControl
                            label={__(
                                "Duration",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={durationText}
                            onChange={(value) =>
                                setAttributes({ durationText: value })
                            }
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"style"}>
                    <AdvancedPanel
                        title={__("Container", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-price-container-style"}
                    >
                        <PBGSpacingControl
                            value={margin}
                            responsive={true}
                            showUnits={true}
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            onChange={(value) =>
                                setAttributes({ margin: value })
                            }
                        />
                        <PBGSpacingControl
                            value={padding}
                            responsive={true}
                            showUnits={true}
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            onChange={(value) =>
                                setAttributes({ padding: value })
                            }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__(
                            "Slashed Price",
                            "premium-blocks-for-gutenberg",
                        )}
                        className="premium-panel-body"
                        panelName={"pbg-price-slash-style"}
                    >
                        <PBGResponsiveRadioControl
                            choices={ALIGNS}
                            value={slashedAlign}
                            onChange={(newAlign) =>
                                setAttributes({ slashedAlign: newAlign })
                            }
                            label={__(
                                "Vertical Alignment",
                                "premium-blocks-for-gutenberg",
                            )}
                            showIcons={true}
                        />
                        <PBGTypoControl
                            value={slashedTypography}
                            onChange={(newValue) =>
                                setAttributes({
                                    slashedTypography: newValue,
                                })
                            }
                        />
                        <PBGColorControl
                            label={__("Color", "premium-blocks-for-gutenberg")}
                            colorValue={slashedColor}
                            onColorChange={(value) =>
                                setAttributes({ slashedColor: value })
                            }
                        />
                        <PBGColorControl
                            label={__(
                                "Background Color",
                                "premium-blocks-for-gutenberg",
                            )}
                            colorValue={slashedBgColor}
                            onColorChange={(value) =>
                                setAttributes({ slashedBgColor: value })
                            }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Currency", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        initialOpen={false}
                        panelName={"pbg-price-currency-style"}
                    >
                        <PBGResponsiveRadioControl
                            choices={ALIGNS}
                            value={currencyAlign}
                            onChange={(newAlign) =>
                                setAttributes({ currencyAlign: newAlign })
                            }
                            label={__(
                                "Vertical Alignment",
                                "premium-blocks-for-gutenberg",
                            )}
                            showIcons={true}
                        />
                        <PBGTypoControl
                            value={currencyTypography}
                            onChange={(newValue) =>
                                setAttributes({
                                    currencyTypography: newValue,
                                })
                            }
                        />
                        <PBGColorControl
                            label={__("Color", "premium-blocks-for-gutenberg")}
                            colorValue={currencyColor}
                            onColorChange={(value) =>
                                setAttributes({ currencyColor: value })
                            }
                        />
                        <PBGColorControl
                            label={__(
                                "Background Color",
                                "premium-blocks-for-gutenberg",
                            )}
                            colorValue={currencyBgColor}
                            onColorChange={(value) =>
                                setAttributes({ currencyBgColor: value })
                            }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Price", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-price-price-style"}
                    >
                        <PBGResponsiveRadioControl
                            choices={ALIGNS}
                            value={priceAlign}
                            onChange={(newAlign) =>
                                setAttributes({ priceAlign: newAlign })
                            }
                            label={__(
                                "Vertical Alignment",
                                "premium-blocks-for-gutenberg",
                            )}
                            showIcons={true}
                        />
                        <PBGTypoControl
                            value={priceTypography}
                            onChange={(newValue) =>
                                setAttributes({ priceTypography: newValue })
                            }
                        />
                        <PBGColorControl
                            label={__("Color", "premium-blocks-for-gutenberg")}
                            colorValue={priceColor}
                            onColorChange={(value) =>
                                setAttributes({ priceColor: value })
                            }
                        />
                        <PBGColorControl
                            label={__(
                                "Background Color",
                                "premium-blocks-for-gutenberg",
                            )}
                            colorValue={priceBgColor}
                            onColorChange={(value) =>
                                setAttributes({ priceBgColor: value })
                            }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Divider", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-price-divider-style"}
                    >
                        <PBGResponsiveRadioControl
                            choices={ALIGNS}
                            value={dividerAlign}
                            onChange={(newAlign) =>
                                setAttributes({ dividerAlign: newAlign })
                            }
                            label={__(
                                "Vertical Alignment",
                                "premium-blocks-for-gutenberg",
                            )}
                            showIcons={true}
                        />
                        <PBGTypoControl
                            value={dividerTypography}
                            onChange={(newValue) =>
                                setAttributes({
                                    dividerTypography: newValue,
                                })
                            }
                        />
                        <PBGColorControl
                            label={__("Color", "premium-blocks-for-gutenberg")}
                            colorValue={dividerColor}
                            onColorChange={(value) =>
                                setAttributes({ dividerColor: value })
                            }
                        />
                        <PBGColorControl
                            label={__(
                                "Background Color",
                                "premium-blocks-for-gutenberg",
                            )}
                            colorValue={dividerBgColor}
                            onColorChange={(value) =>
                                setAttributes({ dividerBgColor: value })
                            }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Duration", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-price-duration-style"}
                    >
                        <PBGResponsiveRadioControl
                            choices={ALIGNS}
                            value={durationAlign}
                            onChange={(newAlign) =>
                                setAttributes({ durationAlign: newAlign })
                            }
                            label={__(
                                "Vertical Alignment",
                                "premium-blocks-for-gutenberg",
                            )}
                            showIcons={true}
                        />
                        <PBGTypoControl
                            value={durationTypography}
                            onChange={(newValue) =>
                                setAttributes({
                                    durationTypography: newValue,
                                })
                            }
                        />
                        <PBGColorControl
                            label={__("Color", "premium-blocks-for-gutenberg")}
                            colorValue={durationColor}
                            onColorChange={(value) =>
                                setAttributes({ durationColor: value })
                            }
                        />
                        <PBGColorControl
                            label={__(
                                "Background Color",
                                "premium-blocks-for-gutenberg",
                            )}
                            colorValue={durationBgColor}
                            onColorChange={(value) =>
                                setAttributes({ durationBgColor: value })
                            }
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"advance"}></InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
}

export default memo(Inspector);
