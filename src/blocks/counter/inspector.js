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
    PBGToggleControl,
    PBGTextControl,
    PBGResponsiveRadioControl,
    PBGTypoControl,
    PBGColorControl,
    PBGSpacingControl,
    Icons,
} from "@pbg/components";
import { filterEmptyAttributes } from "@pbg/helpers";

function Inspector({ attributes, setAttributes }) {
    const {
        prefix,
        suffix,
        time,
        delay,
        align,
        numberTypography,
        numberStyles,
        numberMargin,
        numberPadding,
        prefixTypography,
        prefixStyles,
        prefixMargin,
        prefixPadding,
        suffixTypography,
        suffixStyles,
        suffixMargin,
        suffixPadding,
    } = attributes;

    const saveNumberStyles = (value) => {
        const newUpdate = [{ ...numberStyles?.[0], ...value }];
        setAttributes({ numberStyles: filterEmptyAttributes(newUpdate) });
    };

    const savePrefixStyle = (value) => {
        const newUpdate = [{ ...prefixStyles?.[0], ...value }];
        setAttributes({ prefixStyles: filterEmptyAttributes(newUpdate) });
    };

    const saveSuffixStyle = (value) => {
        const newUpdate = [{ ...suffixStyles?.[0], ...value }];
        setAttributes({ suffixStyles: filterEmptyAttributes(newUpdate) });
    };

    return (
        <InspectorControls>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key="layout">
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName="pbg-counter-layout"
                    >
                        <PBGToggleControl
                            label={__("Prefix", "premium-blocks-for-gutenberg")}
                            checked={prefix}
                            onChange={(value) =>
                                setAttributes({ prefix: value })
                            }
                        />
                        <PBGToggleControl
                            label={__("Suffix", "premium-blocks-for-gutenberg")}
                            checked={suffix}
                            onChange={(value) =>
                                setAttributes({ suffix: value })
                            }
                        />
                        <PBGTextControl
                            label={__(
                                "Counting Time",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={time}
                            onChange={(value) => setAttributes({ time: value })}
                            help={__(
                                "Set counting time in milliseconds, for example: 1000",
                                "premium-blocks-for-gutenberg",
                            )}
                        />
                        <PBGTextControl
                            label={__("Delay", "premium-blocks-for-gutenberg")}
                            value={delay}
                            onChange={(value) =>
                                setAttributes({ delay: value })
                            }
                            help={__(
                                "Set delay in milliseconds, for example: 500",
                                "premium-blocks-for-gutenberg",
                            )}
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
                            onChange={(value) =>
                                setAttributes({ align: value })
                            }
                            showIcons={true}
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key="style">
                    <AdvancedPanel
                        title={
                            prefix || suffix
                                ? __("Number", "premium-blocks-for-gutenberg")
                                : ""
                        }
                        className="premium-panel-body"
                        panelName="pbg-counter-number-style"
                        initialOpen={prefix || suffix ? false : true}
                    >
                        <PBGTypoControl
                            value={numberTypography}
                            onChange={(value) =>
                                setAttributes({ numberTypography: value })
                            }
                        />
                        <PBGColorControl
                            label={__(
                                "Number Color",
                                "premium-blocks-for-gutenberg",
                            )}
                            colorValue={numberStyles?.[0]?.numberColor}
                            onColorChange={(newValue) =>
                                saveNumberStyles({ numberColor: newValue })
                            }
                        />
                        <PBGSpacingControl
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            value={numberMargin}
                            onChange={(value) =>
                                setAttributes({ numberMargin: value })
                            }
                            responsive={true}
                            showUnits={true}
                        />
                        <PBGSpacingControl
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={numberPadding}
                            onChange={(value) =>
                                setAttributes({ numberPadding: value })
                            }
                            responsive={true}
                            showUnits={true}
                        />
                    </AdvancedPanel>
                    {prefix && (
                        <AdvancedPanel
                            title={__("Prefix", "premium-blocks-for-gutenberg")}
                            className="premium-panel-body"
                            panelName="pbg-counter-prefix-style"
                        >
                            <PBGTypoControl
                                value={prefixTypography}
                                onChange={(value) =>
                                    setAttributes({ prefixTypography: value })
                                }
                            />
                            <PBGColorControl
                                label={__(
                                    "Text Color",
                                    "premium-blocks-for-gutenberg",
                                )}
                                colorValue={prefixStyles?.[0]?.prefixColor}
                                onColorChange={(newValue) =>
                                    savePrefixStyle({
                                        prefixColor: newValue,
                                    })
                                }
                            />
                            <PBGSpacingControl
                                label={__(
                                    "Margin",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={prefixMargin}
                                onChange={(value) =>
                                    setAttributes({ prefixMargin: value })
                                }
                                responsive={true}
                                showUnits={true}
                            />
                            <PBGSpacingControl
                                label={__(
                                    "Padding",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={prefixPadding}
                                onChange={(value) =>
                                    setAttributes({ prefixPadding: value })
                                }
                                responsive={true}
                                showUnits={true}
                            />
                        </AdvancedPanel>
                    )}
                    {suffix && (
                        <AdvancedPanel
                            title={__("Suffix", "premium-blocks-for-gutenberg")}
                            className="premium-panel-body"
                            panelName="pbg-counter-suffix-style"
                        >
                            <PBGTypoControl
                                value={suffixTypography}
                                onChange={(value) =>
                                    setAttributes({ suffixTypography: value })
                                }
                            />
                            <PBGColorControl
                                label={__(
                                    "Text Color",
                                    "premium-blocks-for-gutenberg",
                                )}
                                colorValue={suffixStyles?.[0]?.suffixColor}
                                onColorChange={(newValue) =>
                                    saveSuffixStyle({
                                        suffixColor: newValue,
                                    })
                                }
                            />
                            <PBGSpacingControl
                                label={__(
                                    "Margin",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={suffixMargin}
                                onChange={(value) =>
                                    setAttributes({ suffixMargin: value })
                                }
                                responsive={true}
                                showUnits={true}
                            />
                            <PBGSpacingControl
                                label={__(
                                    "Padding",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={suffixPadding}
                                onChange={(value) =>
                                    setAttributes({ suffixPadding: value })
                                }
                                responsive={true}
                                showUnits={true}
                            />
                        </AdvancedPanel>
                    )}
                </InspectorTab>
                <InspectorTab key="advance"></InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
}

export default memo(Inspector);
