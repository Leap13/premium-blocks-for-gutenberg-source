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
    InsideTabs,
    InsideTab,
    Icons,
    AdvancedPanel,
    PBGSelectControl,
    PBGToggleControl,
    PBGRadioControl,
    PBGResponsiveRadioControl,
    PBGResponsiveRangeControl,
    PBGRangeControl,
    PBGSpacingControl,
    PBGBorderControl,
    PBGColorControl,
    PBGBackgroundControl,
    PBGTypoControl,
    PBGShadowControl,
    PBGIconPicker,
} from "@pbg/components";
import { filterEmptyAttributes } from "@pbg/helpers";
import metadata from "../../../blocks-config/content-switcher/block.json";

const iconTypes = [
    {
        label: __("Icon", "premium-blocks-for-gutenberg"),
        value: "icon",
    },
    {
        label: __("Image", "premium-blocks-for-gutenberg"),
        value: "img",
    },
    {
        label: __("SVG", "premium-blocks-for-gutenberg"),
        value: "svg",
    },
    {
        label: __("Lottie", "premium-blocks-for-gutenberg"),
        value: "lottie",
    },
];

const DISPLAY = [
    {
        label: __("Block", "premium-blocks-for-gutenberg"),
        value: "block",
    },
    {
        label: __("Inline", "premium-blocks-for-gutenberg"),
        value: "inline",
    },
];

const SWITCH = [
    {
        value: "rounded",
        label: __("Rounded", "premium-blocks-for-gutenberg"),
    },
    {
        value: "button",
        label: __("Button", "premium-blocks-for-gutenberg"),
    },
];

function Inspector({ attributes, setAttributes }) {
    const {
        showLabel,
        display,
        labelTag,
        labelStyles,
        firstLabelborder,
        firstLabelPadding,
        secondLabelPadding,
        containerPadding,
        containerMargin,
        switchSize,
        containerRadius,
        containerRadiusUnit,
        switchRadius,
        switchRadiusUnit,
        labelSpacing,
        switchShadow,
        containerShadow,
        firstLabelShadow,
        firstLabelBoxShadow,
        firstLabelTypography,
        secondLabelTypography,
        secondLabelShadow,
        secondLabelBoxShadow,
        secondLabelborder,
        containerBoxShadow,
        containerborder,
        controllerOneBackground,
        switcherBackground,
        containerBackground,
        align,
        switchType,
        boxBackground,
        boxBoxShadow,
        boxBorder,
        boxPadding,
        switcherMargin,
        switcherPadding,
        firstLabelIcon,
        secondLabelIcon,
        firstLabelIconType,
        firstLabelImageID,
        firstLabelImageURL,
        firstLabelLottieURl,
        firstLabelLoop,
        firstLabelReversedir,
        firstLabelSvgUrl,
        secondLabelIconType,
        secondLabelImageID,
        secondLabelImageURL,
        secondLabelLottieURl,
        secondLabelLoop,
        secondLabelReversedir,
        secondLabelSvgUrl,
        showFirstToggleIcon,
        showSecondToggleIcon,
        controllerTwoBackground,
        firstIconColor,
        secondIconColor,
        switcherTwoBackground
    } = attributes;

    const saveLabelStyles = (item, value) => {
        const newUpdate = { ...labelStyles, [item]: value };
        setAttributes({ labelStyles: filterEmptyAttributes(newUpdate) });
    };

    const setFirstLabelAttributes = (newAttrs) => {
        const map = {
            iconTypeSelect: "firstLabelIconType",
            imageID: "firstLabelImageID",
            imageURL: "firstLabelImageURL",
            lottieURl: "firstLabelLottieURl",
            loop: "firstLabelLoop",
            reversedir: "firstLabelReversedir",
            svgUrl: "firstLabelSvgUrl",
            selectedIcon: "firstLabelIcon",
        };
        const updated = {};
        Object.keys(newAttrs).forEach((key) => {
            if (map[key]) updated[map[key]] = newAttrs[key];
        });
        setAttributes(updated);
    };

    const setSecondLabelAttributes = (newAttrs) => {
        const map = {
            iconTypeSelect: "secondLabelIconType",
            imageID: "secondLabelImageID",
            imageURL: "secondLabelImageURL",
            lottieURl: "secondLabelLottieURl",
            loop: "secondLabelLoop",
            reversedir: "secondLabelReversedir",
            svgUrl: "secondLabelSvgUrl",
            selectedIcon: "secondLabelIcon",
        };
        const updated = {};
        Object.keys(newAttrs).forEach((key) => {
            if (map[key]) updated[map[key]] = newAttrs[key];
        });
        setAttributes(updated);
    };

    return (
        <InspectorControls>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-content-switcher-layout"}
                    >
                        <PBGSelectControl
                            label={__(
                                "Switch Type",
                                "premium-blocks-for-gutenberg"
                            )}
                            options={SWITCH}
                            value={switchType}
                            onChange={(newValue) =>
                                setAttributes({ switchType: newValue })
                            }
                        />
                        {switchType === "rounded" && (
                            <>
                                <PBGToggleControl
                                    label={__(
                                        "Show Labels",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    checked={showLabel}
                                    onChange={(newCheck) =>
                                        setAttributes({ showLabel: newCheck })
                                    }
                                />
                                <PBGToggleControl
                                    label={__(
                                        "Show Left Toggle Icon",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    checked={showFirstToggleIcon}
                                    onChange={(newCheck) =>
                                        setAttributes({ showFirstToggleIcon: newCheck })
                                    }
                                />
                                {showFirstToggleIcon && (
                                    <PBGIconPicker
                                        label={__(
                                            "Left Toggle Icon",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        iconTypeSelect={firstLabelIconType}
                                        imageID={firstLabelImageID}
                                        imageURL={firstLabelImageURL}
                                        lottieURl={firstLabelLottieURl}
                                        loop={firstLabelLoop}
                                        reversedir={firstLabelReversedir}
                                        svgUrl={firstLabelSvgUrl}
                                        selectedIcon={firstLabelIcon}
                                        setAttributes={setFirstLabelAttributes}
                                        name="firstLabelIcon"
                                        iconTypes={iconTypes}
                                    />
                                )}
                                <PBGToggleControl
                                    label={__(
                                        "Show Right Toggle Icon",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    checked={showSecondToggleIcon}
                                    onChange={(newCheck) =>
                                        setAttributes({ showSecondToggleIcon: newCheck })
                                    }
                                />
                                {showSecondToggleIcon && (
                                    <PBGIconPicker
                                        label={__(
                                            "Right Toggle Icon",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        iconTypeSelect={secondLabelIconType}
                                        imageID={secondLabelImageID}
                                        imageURL={secondLabelImageURL}
                                        lottieURl={secondLabelLottieURl}
                                        loop={secondLabelLoop}
                                        reversedir={secondLabelReversedir}
                                        svgUrl={secondLabelSvgUrl}
                                        selectedIcon={secondLabelIcon}
                                        setAttributes={setSecondLabelAttributes}
                                        name="secondLabelIcon"
                                        iconTypes={iconTypes}
                                    />
                                )}
                            </>
                        )}
                        {showLabel && (
                            <>
                                <PBGRadioControl
                                    label={__(
                                        "HTML Tag",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    choices={[
                                        {
                                            value: "h1",
                                            label: __(
                                                "H1",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                        },
                                        {
                                            value: "h2",
                                            label: __(
                                                "H2",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                        },
                                        {
                                            value: "h3",
                                            label: __(
                                                "H3",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                        },
                                        {
                                            value: "h4",
                                            label: __(
                                                "H4",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                        },
                                        {
                                            value: "h5",
                                            label: __(
                                                "H5",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                        },
                                        {
                                            value: "h6",
                                            label: __(
                                                "H6",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                        },
                                    ]}
                                    value={labelTag}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            labelTag: newValue,
                                        })
                                    }
                                    isDeselectable={false}
                                />
                                <PBGSelectControl
                                    label={__(
                                        "Display",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    options={DISPLAY}
                                    value={display}
                                    onChange={(newValue) =>
                                        setAttributes({ display: newValue })
                                    }
                                />
                            </>
                        )}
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
                        title={__(
                            "Switcher Style",
                            "premium-blocks-for-gutenberg"
                        )}
                        className="premium-panel-body"
                        panelName={"pbg-content-switcher-style"}
                    >
                        {switchType === "rounded" && (
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Size",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={switchSize}
                                onChange={(value) =>
                                    setAttributes({ switchSize: value })
                                }
                                min={1}
                                max={40}
                                defaultValue={
                                    metadata.attributes.switchSize.default
                                }
                            />
                        )}
                        <InsideTabs key={switchType}>
                            <InsideTab
                                tabTitle={__(
                                    switchType === "button"
                                        ? "Active"
                                        : "Controller",
                                    "premium-blocks-for-gutenberg"
                                )}
                            >
                                {switchType === "rounded" && (
                                    <>
                                        {showFirstToggleIcon && <PBGColorControl
                                            label={__(
                                                "Left Icon Color",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                            colorValue={firstIconColor}
                                            onColorChange={(newValue) =>
                                                setAttributes({ firstIconColor: newValue })
                                            }
                                        />}
                                        {showSecondToggleIcon && <PBGColorControl
                                            label={__(
                                                "Right Icon Color",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                            colorValue={secondIconColor}
                                            onColorChange={(newValue) =>
                                                setAttributes({ secondIconColor: newValue })
                                            }
                                        />}
                                    </>
                                )}
                                <PBGBackgroundControl
                                    label={__(
                                        "Left Background",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={controllerOneBackground}
                                    onChange={(value) =>
                                        setAttributes({
                                            controllerOneBackground: value,
                                        })
                                    }
                                    defaultValue={
                                        metadata.attributes
                                            .controllerOneBackground.default
                                    }
                                />
                                <PBGBackgroundControl
                                    label={__(
                                        "Right Background",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={controllerTwoBackground}
                                    onChange={(value) =>
                                        setAttributes({ controllerTwoBackground: value })
                                    }
                                    defaultValue={
                                        metadata.attributes.controllerTwoBackground
                                            .default
                                    }
                                />
                                <PBGShadowControl
                                    label={__(
                                        "Controller Shadow",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={containerShadow}
                                    onChange={(value) =>
                                        setAttributes({
                                            containerShadow: value,
                                        })
                                    }
                                    boxShadow={true}
                                />
                                <PBGRangeControl
                                    label={__(
                                        "Controller Border Radius",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={containerRadius}
                                    onChange={(newSize) =>
                                        setAttributes({
                                            containerRadius: newSize,
                                        })
                                    }
                                    min={1}
                                    showUnit={true}
                                    units={["px", "%"]}
                                    defaultValue={
                                        metadata.attributes.containerRadius
                                            .default
                                    }
                                    unit={containerRadiusUnit}
                                    onChangeUnit={(newSize) =>
                                        setAttributes({
                                            containerRadiusUnit: newSize,
                                        })
                                    }
                                />
                            </InsideTab>
                            <InsideTab
                                tabTitle={__(
                                    switchType === "button"
                                        ? "Normal"
                                        : "Switcher",
                                    "premium-blocks-for-gutenberg"
                                )}
                            >
                                <PBGBackgroundControl
                                    label={__(
                                        "Left Background",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={switcherBackground}
                                    onChange={(value) =>
                                        setAttributes({
                                            switcherBackground: value,
                                        })
                                    }
                                    defaultValue={
                                        metadata.attributes.switcherBackground
                                            .default
                                    }
                                />
                                <PBGBackgroundControl
                                    label={__(
                                        "Right Background",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={switcherTwoBackground}
                                    onChange={(value) =>
                                        setAttributes({
                                            switcherTwoBackground: value,
                                        })
                                    }
                                    defaultValue={
                                        metadata.attributes.switcherTwoBackground
                                            .default
                                    }
                                />
                                <PBGShadowControl
                                    label={__(
                                        "Switcher Shadow",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={switchShadow}
                                    onChange={(value) =>
                                        setAttributes({
                                            switchShadow: value,
                                        })
                                    }
                                    boxShadow={true}
                                />
                                <PBGRangeControl
                                    label={__(
                                        "Switcher Border Radius",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={switchRadius}
                                    onChange={(newSize) =>
                                        setAttributes({
                                            switchRadius: newSize,
                                        })
                                    }
                                    min={1}
                                    showUnit={true}
                                    units={["px", "%"]}
                                    defaultValue={
                                        metadata.attributes.switchRadius.default
                                    }
                                    unit={switchRadiusUnit}
                                    onChangeUnit={(newSize) =>
                                        setAttributes({
                                            switchRadiusUnit: newSize,
                                        })
                                    }
                                />
                            </InsideTab>
                        </InsideTabs>
                        {switchType === "button" && (
                            <>
                                <PBGSpacingControl
                                    label={__(
                                        "Margin",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={switcherMargin}
                                    onChange={(value) =>
                                        setAttributes({ switcherMargin: value })
                                    }
                                    showUnits={true}
                                    responsive={true}
                                />
                                <PBGSpacingControl
                                    label={__(
                                        "Padding",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={switcherPadding}
                                    onChange={(value) =>
                                        setAttributes({
                                            switcherPadding: value,
                                        })
                                    }
                                    showUnits={true}
                                    responsive={true}
                                />
                            </>
                        )}
                    </AdvancedPanel>
                    {switchType === "button" && (
                        <AdvancedPanel
                            title={__(
                                "Box Style",
                                "premium-blocks-for-gutenberg"
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-content-box-style"}
                        >
                            <PBGBackgroundControl
                                value={boxBackground}
                                onChange={(value) =>
                                    setAttributes({
                                        boxBackground: value,
                                    })
                                }
                                defaultValue={
                                    metadata.attributes.boxBackground.default
                                }
                            />
                            <PBGShadowControl
                                value={boxBoxShadow}
                                onChange={(value) =>
                                    setAttributes({
                                        boxBoxShadow: value,
                                    })
                                }
                                boxShadow={true}
                            />
                            <PBGBorderControl
                                label={__(
                                    "Border",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={boxBorder}
                                onChange={(value) =>
                                    setAttributes({
                                        boxBorder: value,
                                    })
                                }
                            />
                            <PBGSpacingControl
                                label={__(
                                    "Padding",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={boxPadding}
                                onChange={(value) =>
                                    setAttributes({
                                        boxPadding: value,
                                    })
                                }
                                showUnits={true}
                                responsive={true}
                            />
                        </AdvancedPanel>
                    )}
                    {showLabel && (
                        <AdvancedPanel
                            title={__("Labels Style")}
                            className="premium-panel-body"
                            panelName={"pbg-content-switcher-label-style"}
                        >
                            {switchType === "rounded" && (
                                <PBGResponsiveRangeControl
                                    label={__(
                                        "Spacing",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={labelSpacing}
                                    onChange={(value) =>
                                        setAttributes({ labelSpacing: value })
                                    }
                                    min={1}
                                    defaultValue={
                                        metadata.attributes.labelSpacing.default
                                    }
                                />
                            )}
                            <InsideTabs>
                                <InsideTab
                                    tabTitle={__(
                                        "First Label",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                >
                                    <PBGTypoControl
                                        value={firstLabelTypography}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                firstLabelTypography: newValue,
                                            })
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            "Active Text Color",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        colorValue={
                                            labelStyles?.firstLabelColor
                                        }
                                        onColorChange={(newValue) =>
                                            saveLabelStyles(
                                                "firstLabelColor",
                                                newValue
                                            )
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            "Inactive Text Color",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        colorValue={
                                            labelStyles?.firstLabelInactiveColor
                                        }
                                        onColorChange={(newValue) =>
                                            saveLabelStyles(
                                                "firstLabelInactiveColor",
                                                newValue
                                            )
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            "Background Color",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        colorValue={
                                            labelStyles?.firstLabelBGColor
                                        }
                                        onColorChange={(newValue) =>
                                            saveLabelStyles(
                                                "firstLabelBGColor",
                                                newValue
                                            )
                                        }
                                    />
                                    <PBGShadowControl
                                        label={__(
                                            "Text Shadow",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={firstLabelShadow}
                                        onChange={(value) =>
                                            setAttributes({
                                                firstLabelShadow: value,
                                            })
                                        }
                                    />
                                    <PBGShadowControl
                                        value={firstLabelBoxShadow}
                                        onChange={(value) =>
                                            setAttributes({
                                                firstLabelBoxShadow: value,
                                            })
                                        }
                                        boxShadow={true}
                                    />
                                    <PBGBorderControl
                                        label={__(
                                            "Border",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={firstLabelborder}
                                        onChange={(value) =>
                                            setAttributes({
                                                firstLabelborder: value,
                                            })
                                        }
                                    />
                                    <PBGSpacingControl
                                        label={__(
                                            "Padding",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={firstLabelPadding}
                                        onChange={(value) =>
                                            setAttributes({
                                                firstLabelPadding: value,
                                            })
                                        }
                                        showUnits={true}
                                        responsive={true}
                                    />
                                </InsideTab>
                                <InsideTab
                                    tabTitle={__(
                                        "Second Label",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                >
                                    <PBGTypoControl
                                        value={secondLabelTypography}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                secondLabelTypography: newValue,
                                            })
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            "Active Text Color",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        colorValue={
                                            labelStyles?.secondLabelColor
                                        }
                                        onColorChange={(newValue) =>
                                            saveLabelStyles(
                                                "secondLabelColor",
                                                newValue
                                            )
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            "Inactive Text Color",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        colorValue={
                                            labelStyles?.secondLabelInactiveColor
                                        }
                                        onColorChange={(newValue) =>
                                            saveLabelStyles(
                                                "secondLabelInactiveColor",
                                                newValue
                                            )
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            "Background Color",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        colorValue={
                                            labelStyles?.secondLabelBGColor
                                        }
                                        onColorChange={(newValue) =>
                                            saveLabelStyles(
                                                "secondLabelBGColor",
                                                newValue
                                            )
                                        }
                                    />
                                    <PBGShadowControl
                                        label={__(
                                            "Text Shadow",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={secondLabelShadow}
                                        onChange={(value) =>
                                            setAttributes({
                                                secondLabelShadow: value,
                                            })
                                        }
                                    />
                                    <PBGShadowControl
                                        value={secondLabelBoxShadow}
                                        onChange={(value) =>
                                            setAttributes({
                                                secondLabelBoxShadow: value,
                                            })
                                        }
                                        boxShadow={true}
                                    />
                                    <PBGBorderControl
                                        label={__(
                                            "Border",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={secondLabelborder}
                                        onChange={(value) =>
                                            setAttributes({
                                                secondLabelborder: value,
                                            })
                                        }
                                    />
                                    <PBGSpacingControl
                                        label={__(
                                            "Padding",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={secondLabelPadding}
                                        onChange={(value) =>
                                            setAttributes({
                                                secondLabelPadding: value,
                                            })
                                        }
                                        showUnits={true}
                                        responsive={true}
                                    />
                                </InsideTab>
                            </InsideTabs>
                        </AdvancedPanel>
                    )}
                    <AdvancedPanel
                        title={__(
                            "Container Style",
                            "premium-blocks-for-gutenberg"
                        )}
                        className="premium-panel-body"
                        panelName={"pbg-content-switcher-container-style"}
                    >
                        <PBGBackgroundControl
                            value={containerBackground}
                            onChange={(value) =>
                                setAttributes({
                                    containerBackground: value,
                                })
                            }
                        />
                        <PBGShadowControl
                            value={containerBoxShadow}
                            onChange={(value) =>
                                setAttributes({ containerBoxShadow: value })
                            }
                            boxShadow={true}
                        />
                        <PBGBorderControl
                            label={__("Border", "premium-blocks-for-gutenberg")}
                            value={containerborder}
                            onChange={(value) =>
                                setAttributes({ containerborder: value })
                            }
                        />
                        <PBGSpacingControl
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            value={containerMargin}
                            onChange={(value) =>
                                setAttributes({ containerMargin: value })
                            }
                            showUnits={true}
                            responsive={true}
                        />
                        <PBGSpacingControl
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg"
                            )}
                            value={containerPadding}
                            onChange={(value) =>
                                setAttributes({ containerPadding: value })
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
