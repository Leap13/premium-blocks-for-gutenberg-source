/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { InspectorControls } from "@wordpress/block-editor";
import { Fragment, memo } from "@wordpress/element";
/**
 * Internal dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    Icons,
    alignIcons as verticalAlignIcons,
    InsideTabs,
    InsideTab,
    AdvancedPanel,
    PBGTypoControl,
    PBGSelectControl,
    PBGToggleControl,
    PBGColorControl,
    PBGRangeControl,
    PBGResponsiveRangeControl,
    PBGSpacingControl,
    PBGResponsiveRadioControl,
    PBGBorderControl,
    PBGShadowControl,
    PBGBackgroundControl,
    PBGAdvancedSelectControl,
} from "@pbg/components";
import metadata from "../../../blocks-config/tabs/block.json";

const accordionDevices = [
    {
        value: "tablet",
        label: __("Tablet", "premium-blocks-for-gutenberg"),
    },
    {
        value: "mobile",
        label: __("Mobile", "premium-blocks-for-gutenberg"),
    },
];

function Inspector({ attributes, setAttributes }) {
    const {
        tabActiveFront,
        showIcon,
        showSubtitle,
        showTitle,
        iconPosition,
        titleTabs,
        tabsTypes,
        tabsLayout,
        tabStyle,
        menuAlign,
        tabsAlign,
        tabVerticalAlign,
        stretchTabs,
        accordionTabs,
        accordionTabsDevices,
        animationTime,
        circleSize,
        sepColor,
        backColor,
        backHover,
        tabBorder,
        tabShadow,
        tabMargin,
        tabPadding,
        tabHoverShadow,
        tabHoverMargin,
        tabHoverPadding,
        BackActiveColor,
        tabActiveBorder,
        tabActiveShadow,
        tabActiveMargin,
        tabActivePadding,
        iconColor,
        iconBackground,
        iconHoverBackground,
        iconActiveBackground,
        iconActiveBorder,
        iconHoverColor,
        iconHoverBorder,
        iconActiveColor,
        iconBorder,
        iconShadow,
        iconMargin,
        iconPadding,
        titleColor,
        titleHoverColor,
        titleActiveColor,
        titleTypography,
        titleShadow,
        titleBorder,
        titleMargin,
        titlePadding,
        subColor,
        subHoverColor,
        subActiveColor,
        subTypography,
        subShadow,
        subBorder,
        subMargin,
        subPadding,
        descBorder,
        descBoxShadow,
        descMargin,
        descPadding,
        containerBackColor,
        containerBorder,
        containerBoxShadow,
        containerMargin,
        containerPadding,
        wrapBackColor,
        wrapBorder,
        wrapBoxShadow,
        wrapMargin,
        wrapPadding,
        autoChange,
        delayTime,
        bottomColor,
        tabBorderHover,
        tabGap,
        tabsWidth,
        tabContentBackground,
    } = attributes;

    const menuAlignOptions = [
        ...(tabsTypes === "horizontal"
            ? [
                  {
                      value: "flex-start",
                      label: __("Left", "premium-blocks-for-gutenberg"),
                      icon: Icons.alignLeft,
                  },
                  {
                      value: "center",
                      label: __("Center", "premium-blocks-for-gutenberg"),
                      icon: Icons.alignCenter,
                  },
                  {
                      value: "flex-end",
                      label: __("Right", "premium-blocks-for-gutenberg"),
                      icon: Icons.alignRight,
                  },
              ]
            : [
                  {
                      value: "flex-start",
                      label: __("Top", "premium-blocks-for-gutenberg"),
                      icon: verticalAlignIcons.vertical_top,
                  },
                  {
                      value: "center",
                      label: __("Center", "premium-blocks-for-gutenberg"),
                      icon: verticalAlignIcons.vertical_middle,
                  },
                  {
                      value: "flex-end",
                      label: __("Bottom", "premium-blocks-for-gutenberg"),
                      icon: verticalAlignIcons.vertical_bottom,
                  },
              ]),
    ];

    const tabsAlignOptions = [
        {
            value: "flex-start",
            label: __(
                iconPosition === "row-reverse" ? "Right" : "Left",
                "premium-blocks-for-gutenberg"
            ),
            icon:
                iconPosition === "row-reverse"
                    ? Icons.alignRight
                    : Icons.alignLeft,
        },
        {
            value: "center",
            label: __("Center", "premium-blocks-for-gutenberg"),
            icon: Icons.alignCenter,
        },
        {
            value: "flex-end",
            label: __(
                iconPosition === "row-reverse" ? "Left" : "Right",
                "premium-blocks-for-gutenberg"
            ),
            icon:
                iconPosition === "row-reverse"
                    ? Icons.alignLeft
                    : Icons.alignRight,
        },
    ];

    return (
        <Fragment>
            <InspectorControls key={"inspector"}>
                <InspectorTabs tabs={["layout", "style", "advance"]}>
                    <InspectorTab key={"layout"}>
                        <AdvancedPanel
                            initialOpen={true}
                            className="premium-panel-body"
                            panelName={"pbg-tabs-display-options"}
                        >
                            <PBGSelectControl
                                label={__(
                                    "Tabs Layout",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={tabsTypes}
                                options={[
                                    {
                                        label: __(
                                            "Horizontal",
                                            "premium-blocks-for-gutenberg"
                                        ),
                                        value: "horizontal",
                                    },
                                    {
                                        label: __(
                                            "Vertical",
                                            "premium-blocks-for-gutenberg"
                                        ),
                                        value: "vertical",
                                    },
                                ]}
                                onChange={(newValue) =>
                                    setAttributes({
                                        tabsTypes: newValue,
                                    })
                                }
                            />
                            <PBGSelectControl
                                label={__(
                                    "Tabs Style",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={tabStyle}
                                options={[
                                    {
                                        label: __(
                                            "Style 1",
                                            "premium-blocks-for-gutenberg"
                                        ),
                                        value: "style2",
                                    },
                                    {
                                        label: __(
                                            "Style 2",
                                            "premium-blocks-for-gutenberg"
                                        ),
                                        value: "style3",
                                    },
                                    {
                                        label: __(
                                            "Style 3",
                                            "premium-blocks-for-gutenberg"
                                        ),
                                        value: "style4",
                                    },
                                ]}
                                onChange={(newValue) =>
                                    setAttributes({ tabStyle: newValue })
                                }
                            />
                            <PBGSelectControl
                                label={__(
                                    "Initial Open Tab",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={tabActiveFront}
                                options={titleTabs.map(({ text }, index) => {
                                    return { value: index, label: text };
                                })}
                                onChange={(v) => {
                                    setAttributes({
                                        tabActiveFront: parseInt(v),
                                        tabActive: parseInt(v),
                                    });
                                }}
                            />
                            <PBGToggleControl
                                label={__(
                                    "Title",
                                    "premium-blocks-for-gutenberg"
                                )}
                                checked={showTitle}
                                onChange={(newValue) =>
                                    setAttributes({ showTitle: newValue })
                                }
                            />
                            <PBGToggleControl
                                label={__(
                                    "Subtitle",
                                    "premium-blocks-for-gutenberg"
                                )}
                                checked={showSubtitle}
                                onChange={(newValue) =>
                                    setAttributes({ showSubtitle: newValue })
                                }
                            />
                            <PBGToggleControl
                                label={__(
                                    "Icon",
                                    "premium-blocks-for-gutenberg"
                                )}
                                checked={showIcon}
                                onChange={(newValue) =>
                                    setAttributes({ showIcon: newValue })
                                }
                            />
                            {tabsTypes === "horizontal" && (
                                <Fragment>
                                    <PBGToggleControl
                                        label={__(
                                            "Stretch Tabs",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        checked={stretchTabs}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                stretchTabs: newValue,
                                            })
                                        }
                                    />
                                    {!stretchTabs && (
                                        <PBGToggleControl
                                            label={__(
                                                "Wrap Tabs",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                            checked={tabsLayout === "wrap"}
                                            onChange={(newValue) =>
                                                setAttributes({
                                                    tabsLayout: newValue
                                                        ? "wrap"
                                                        : "nowrap",
                                                })
                                            }
                                            help={__(
                                                "Allow tabs to wrap to multiple lines or keep them on a single line.",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                        />
                                    )}
                                </Fragment>
                            )}
                            {showIcon && (
                                <PBGSelectControl
                                    label={__(
                                        "Icon Position",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={iconPosition}
                                    options={[
                                        {
                                            label: __(
                                                "Before",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                            value: "row",
                                        },
                                        {
                                            label: __(
                                                "After",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                            value: "row-reverse",
                                        },
                                        {
                                            label: __(
                                                "Top",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                            value: "column",
                                        },
                                    ]}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            iconPosition: newValue,
                                        })
                                    }
                                />
                            )}
                            {tabsTypes === "horizontal" && (
                                <PBGResponsiveRadioControl
                                    label={__(
                                        "Tabs Alignment",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    choices={menuAlignOptions}
                                    value={menuAlign}
                                    onChange={(value) =>
                                        setAttributes({ menuAlign: value })
                                    }
                                    showIcons={true}
                                />
                            )}
                            <PBGResponsiveRadioControl
                                label={__(
                                    "Tabs Title Alignment",
                                    "premium-blocks-for-gutenberg"
                                )}
                                choices={
                                    iconPosition === "row-reverse"
                                        ? tabsAlignOptions.reverse()
                                        : tabsAlignOptions
                                }
                                value={tabsAlign}
                                onChange={(value) =>
                                    setAttributes({ tabsAlign: value })
                                }
                                showIcons={true}
                            />
                            {tabsTypes == "vertical" && (
                                <PBGResponsiveRadioControl
                                    label={__(
                                        "Content Vertical Alignment",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    choices={[
                                        {
                                            value: "flex-start",
                                            label: __(
                                                "Top",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                            icon: verticalAlignIcons.vertical_top,
                                        },
                                        {
                                            value: "center",
                                            label: __(
                                                "Center",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                            icon: verticalAlignIcons.vertical_middle,
                                        },
                                        {
                                            value: "flex-end",
                                            label: __(
                                                "Bottom",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                            icon: verticalAlignIcons.vertical_bottom,
                                        },
                                    ]}
                                    value={tabVerticalAlign}
                                    onChange={(value) =>
                                        setAttributes({
                                            tabVerticalAlign: value,
                                        })
                                    }
                                    showIcons={true}
                                />
                            )}
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Space Below Tabs",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={tabGap}
                                onChange={(newValue) =>
                                    setAttributes({
                                        tabGap: newValue,
                                    })
                                }
                                max={300}
                                showUnit={true}
                                defaultValue={
                                    metadata.attributes.tabGap.default
                                }
                            />
                            {tabsTypes == "vertical" && (
                                <PBGResponsiveRangeControl
                                    label={__(
                                        "Tabs Width (%)",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={tabsWidth}
                                    onChange={(value) =>
                                        setAttributes({ tabsWidth: value })
                                    }
                                    min={0}
                                    max={600}
                                    step={1}
                                    showUnit={true}
                                    units={["px", "%"]}
                                    defaultValue={
                                        metadata.attributes.tabsWidth.default
                                    }
                                />
                            )}
                            <PBGToggleControl
                                label={__(
                                    "Autoplay Tabs",
                                    "premium-blocks-for-gutenberg"
                                )}
                                checked={autoChange}
                                onChange={(newValue) =>
                                    setAttributes({ autoChange: newValue })
                                }
                                help={
                                    autoChange
                                        ? __(
                                              "This option works only in the 'Live Preview'.",
                                              "premium-blocks-for-gutenberg"
                                          )
                                        : ""
                                }
                            />
                            {autoChange && (
                                <PBGRangeControl
                                    label={__(
                                        "Auto Change Delay (sec)",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={delayTime}
                                    onChange={(newValue) =>
                                        setAttributes({ delayTime: newValue })
                                    }
                                    min={1}
                                    max={10}
                                    defaultValue={
                                        metadata.attributes.delayTime.default
                                    }
                                />
                            )}
                            <PBGToggleControl
                                label={__(
                                    "Accordion On Small Screens",
                                    "premium-blocks-for-gutenberg"
                                )}
                                checked={accordionTabs}
                                onChange={(newValue) =>
                                    setAttributes({ accordionTabs: newValue })
                                }
                                help={__(
                                    "Allows tabs to act as an accordion to improve responsive behavior. This option works only in the 'Live Preview'.",
                                    "premium-blocks-for-gutenberg"
                                )}
                            />
                            {accordionTabs && (
                                <Fragment>
                                    <PBGAdvancedSelectControl
                                        label={__(
                                            "Apply Accordion On",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={accordionTabsDevices}
                                        options={accordionDevices}
                                        isMulti={true}
                                        isResponsive={false}
                                        onChange={(option) =>
                                            setAttributes({
                                                accordionTabsDevices: option,
                                            })
                                        }
                                    />
                                    <PBGSelectControl
                                        label={__(
                                            "Animation Duration",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={animationTime}
                                        onChange={(value) =>
                                            setAttributes({
                                                animationTime: value,
                                            })
                                        }
                                        options={[
                                            {
                                                label: __(
                                                    "Slow",
                                                    "premium-blocks-for-gutenberg"
                                                ),
                                                value: "slow",
                                            },
                                            {
                                                label: __(
                                                    "Fast",
                                                    "premium-blocks-for-gutenberg"
                                                ),
                                                value: "fast",
                                            },
                                        ]}
                                    />
                                </Fragment>
                            )}
                        </AdvancedPanel>
                    </InspectorTab>
                    <InspectorTab key={"style"}>
                        {tabStyle === "style3" && (
                            <AdvancedPanel
                                title={__(
                                    "Tabs Wrap",
                                    "premium-blocks-for-gutenberg"
                                )}
                                className="premium-panel-body"
                                panelName={"pbg-tabs-wrapper"}
                            >
                                <PBGColorControl
                                    label={__(
                                        "Background Color",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    colorValue={wrapBackColor}
                                    colorDefault={
                                        metadata.attributes.wrapBackColor
                                            .default
                                    }
                                    onColorChange={(newValue) =>
                                        setAttributes({
                                            wrapBackColor: newValue,
                                        })
                                    }
                                />
                                <PBGBorderControl
                                    label={__(
                                        "Border",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={wrapBorder}
                                    onChange={(value) =>
                                        setAttributes({
                                            wrapBorder: value,
                                        })
                                    }
                                />
                                <PBGShadowControl
                                    boxShadow={true}
                                    label={__(
                                        "Box Shadow",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={wrapBoxShadow}
                                    onChange={(value) =>
                                        setAttributes({
                                            wrapBoxShadow: value,
                                        })
                                    }
                                />
                                <PBGSpacingControl
                                    label={__(
                                        "Margin",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={wrapMargin}
                                    onChange={(value) =>
                                        setAttributes({
                                            wrapMargin: value,
                                        })
                                    }
                                    showUnits={true}
                                    responsive={true}
                                />
                                <PBGSpacingControl
                                    label={__(
                                        "Padding",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={wrapPadding}
                                    onChange={(value) =>
                                        setAttributes({
                                            wrapPadding: value,
                                        })
                                    }
                                    showUnits={true}
                                    responsive={true}
                                />
                            </AdvancedPanel>
                        )}
                        <AdvancedPanel
                            title={__("Tab", "premium-blocks-for-gutenberg")}
                            className="premium-panel-body"
                            panelName={"pbg-tabs-style"}
                        >
                            {tabStyle === "style2" && (
                                <Fragment>
                                    <PBGColorControl
                                        label={__(
                                            "Active Indicator Color",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        colorValue={bottomColor}
                                        colorDefault={
                                            metadata.attributes.bottomColor
                                                .default
                                        }
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                bottomColor: newValue,
                                            })
                                        }
                                    />
                                    <PBGResponsiveRangeControl
                                        label={__(
                                            "Active Indicator Size",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={circleSize}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                circleSize: newValue,
                                            })
                                        }
                                        showUnit={true}
                                        min={1}
                                        max={50}
                                    />
                                </Fragment>
                            )}
                            <InsideTabs>
                                <InsideTab
                                    tabTitle={__(
                                        "Normal",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                >
                                    {tabStyle == "style3" && (
                                        <PBGColorControl
                                            label={__(
                                                "Separator Color",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                            colorValue={sepColor}
                                            colorDefault={
                                                metadata.attributes.sepColor
                                                    .default
                                            }
                                            onColorChange={(newValue) =>
                                                setAttributes({
                                                    sepColor: newValue,
                                                })
                                            }
                                        />
                                    )}
                                    <PBGBackgroundControl
                                        value={backColor}
                                        onChange={(value) =>
                                            setAttributes({
                                                backColor: value,
                                            })
                                        }
                                        defaultValue={
                                            metadata.attributes.backColor
                                                .default
                                        }
                                    />
                                    <PBGBorderControl
                                        label={__(
                                            "Border",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={tabBorder}
                                        onChange={(value) =>
                                            setAttributes({
                                                tabBorder: value,
                                            })
                                        }
                                    />
                                    <PBGShadowControl
                                        boxShadow={true}
                                        value={tabShadow}
                                        onChange={(value) =>
                                            setAttributes({
                                                tabShadow: value,
                                            })
                                        }
                                    />
                                    <PBGSpacingControl
                                        label={__(
                                            "Margin",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={tabMargin}
                                        onChange={(value) =>
                                            setAttributes({ tabMargin: value })
                                        }
                                        showUnits={true}
                                        responsive={true}
                                    />
                                    <PBGSpacingControl
                                        label={__(
                                            "Padding",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={tabPadding}
                                        onChange={(value) =>
                                            setAttributes({
                                                tabPadding: value,
                                            })
                                        }
                                        showUnits={true}
                                        responsive={true}
                                    />
                                </InsideTab>
                                <InsideTab
                                    tabTitle={__(
                                        "Hover",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                >
                                    <PBGBackgroundControl
                                        value={backHover}
                                        onChange={(value) =>
                                            setAttributes({
                                                backHover: value,
                                            })
                                        }
                                    />
                                    <PBGBorderControl
                                        label={__(
                                            "Border",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={tabBorderHover}
                                        onChange={(value) =>
                                            setAttributes({
                                                tabBorderHover: value,
                                            })
                                        }
                                    />
                                    <PBGShadowControl
                                        boxShadow={true}
                                        value={tabHoverShadow}
                                        onChange={(value) =>
                                            setAttributes({
                                                tabHoverShadow: value,
                                            })
                                        }
                                    />
                                    <PBGSpacingControl
                                        label={__(
                                            "Margin",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={tabHoverMargin}
                                        onChange={(value) =>
                                            setAttributes({
                                                tabHoverMargin: value,
                                            })
                                        }
                                        showUnits={true}
                                        responsive={true}
                                    />
                                    <PBGSpacingControl
                                        label={__(
                                            "Padding",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={tabHoverPadding}
                                        onChange={(value) =>
                                            setAttributes({
                                                tabHoverPadding: value,
                                            })
                                        }
                                        showUnits={true}
                                        responsive={true}
                                    />
                                </InsideTab>
                                <InsideTab
                                    tabTitle={__(
                                        "Active",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                >
                                    <PBGBackgroundControl
                                        value={BackActiveColor}
                                        onChange={(value) =>
                                            setAttributes({
                                                BackActiveColor: value,
                                            })
                                        }
                                    />
                                    <PBGBorderControl
                                        label={__(
                                            "Border",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={tabActiveBorder}
                                        onChange={(value) =>
                                            setAttributes({
                                                tabActiveBorder: value,
                                            })
                                        }
                                    />
                                    <PBGShadowControl
                                        boxShadow={true}
                                        value={tabActiveShadow}
                                        onChange={(value) =>
                                            setAttributes({
                                                tabActiveShadow: value,
                                            })
                                        }
                                    />
                                    <PBGSpacingControl
                                        label={__(
                                            "Margin",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={tabActiveMargin}
                                        onChange={(value) =>
                                            setAttributes({
                                                tabActiveMargin: value,
                                            })
                                        }
                                        showUnits={true}
                                        responsive={true}
                                    />
                                    <PBGSpacingControl
                                        label={__(
                                            "Padding",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={tabActivePadding}
                                        onChange={(value) =>
                                            setAttributes({
                                                tabActivePadding: value,
                                            })
                                        }
                                        showUnits={true}
                                        responsive={true}
                                    />
                                </InsideTab>
                            </InsideTabs>
                        </AdvancedPanel>
                        {showIcon && (
                            <AdvancedPanel
                                title={__(
                                    "Icon",
                                    "premium-blocks-for-gutenberg"
                                )}
                                className="premium-panel-body"
                                panelName={"pbg-tabs-icon-style"}
                            >
                                <InsideTabs>
                                    <InsideTab
                                        tabTitle={__(
                                            "Normal",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                    >
                                        <PBGColorControl
                                            label={__(
                                                "Color",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                            colorValue={iconColor}
                                            onColorChange={(newValue) =>
                                                setAttributes({
                                                    iconColor: newValue,
                                                })
                                            }
                                        />
                                        <PBGColorControl
                                            label={__(
                                                "Background Color",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                            colorValue={iconBackground}
                                            onColorChange={(value) =>
                                                setAttributes({
                                                    iconBackground: value,
                                                })
                                            }
                                        />
                                        <PBGBorderControl
                                            label={__(
                                                "Border",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                            value={iconBorder}
                                            onChange={(value) =>
                                                setAttributes({
                                                    iconBorder: value,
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
                                        <PBGColorControl
                                            label={__(
                                                "Hover Color",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                            colorValue={iconHoverColor}
                                            onColorChange={(newValue) =>
                                                setAttributes({
                                                    iconHoverColor: newValue,
                                                })
                                            }
                                        />
                                        <PBGColorControl
                                            label={__(
                                                "Background Color",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                            colorValue={iconHoverBackground}
                                            onColorChange={(value) =>
                                                setAttributes({
                                                    iconHoverBackground: value,
                                                })
                                            }
                                        />
                                        <PBGBorderControl
                                            label={__(
                                                "Border",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                            value={iconHoverBorder}
                                            onChange={(value) =>
                                                setAttributes({
                                                    iconHoverBorder: value,
                                                })
                                            }
                                        />
                                    </InsideTab>
                                    <InsideTab
                                        tabTitle={__(
                                            "Active",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                    >
                                        <PBGColorControl
                                            label={__(
                                                "Active Color",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                            colorValue={iconActiveColor}
                                            colorDefault={
                                                metadata.attributes
                                                    .iconActiveColor.default
                                            }
                                            onColorChange={(newValue) =>
                                                setAttributes({
                                                    iconActiveColor: newValue,
                                                })
                                            }
                                        />
                                        <PBGColorControl
                                            label={__(
                                                "Background Color",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                            colorValue={iconActiveBackground}
                                            onColorChange={(value) =>
                                                setAttributes({
                                                    iconActiveBackground: value,
                                                })
                                            }
                                        />
                                        <PBGBorderControl
                                            label={__(
                                                "Border",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                            value={iconActiveBorder}
                                            onChange={(value) =>
                                                setAttributes({
                                                    iconActiveBorder: value,
                                                })
                                            }
                                        />
                                    </InsideTab>
                                </InsideTabs>
                                <PBGShadowControl
                                    boxShadow={true}
                                    value={iconShadow}
                                    onChange={(value) =>
                                        setAttributes({
                                            iconShadow: value,
                                        })
                                    }
                                />
                                <PBGSpacingControl
                                    label={__(
                                        "Margin",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={iconMargin}
                                    onChange={(value) =>
                                        setAttributes({
                                            iconMargin: value,
                                        })
                                    }
                                    showUnits={true}
                                    responsive={true}
                                />
                                <PBGSpacingControl
                                    label={__(
                                        "Padding",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={iconPadding}
                                    onChange={(value) =>
                                        setAttributes({
                                            iconPadding: value,
                                        })
                                    }
                                    showUnits={true}
                                    responsive={true}
                                />
                            </AdvancedPanel>
                        )}
                        {showTitle && (
                            <AdvancedPanel
                                title={__(
                                    "Title",
                                    "premium-blocks-for-gutenberg"
                                )}
                                className="premium-panel-body"
                                panelName={"pbg-tabs-title-style"}
                            >
                                <PBGColorControl
                                    label={__(
                                        "Title Color",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    colorValue={titleColor}
                                    colorDefault={
                                        metadata.attributes.titleColor.default
                                    }
                                    onColorChange={(newValue) =>
                                        setAttributes({
                                            titleColor: newValue,
                                        })
                                    }
                                />
                                <PBGColorControl
                                    label={__(
                                        "Hover Color",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    colorValue={titleHoverColor}
                                    onColorChange={(newValue) =>
                                        setAttributes({
                                            titleHoverColor: newValue,
                                        })
                                    }
                                />
                                <PBGColorControl
                                    label={__(
                                        "Active Color",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    colorValue={titleActiveColor}
                                    colorDefault={
                                        metadata.attributes.titleActiveColor
                                            .default
                                    }
                                    onColorChange={(newValue) =>
                                        setAttributes({
                                            titleActiveColor: newValue,
                                        })
                                    }
                                />
                                <PBGTypoControl
                                    value={titleTypography}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            titleTypography: newValue,
                                        })
                                    }
                                />
                                <PBGBorderControl
                                    label={__(
                                        "Border",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={titleBorder}
                                    onChange={(value) =>
                                        setAttributes({
                                            titleBorder: value,
                                        })
                                    }
                                />
                                <PBGShadowControl
                                    label={__(
                                        "Shadow",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={titleShadow}
                                    onChange={(value) =>
                                        setAttributes({
                                            titleShadow: value,
                                        })
                                    }
                                />
                                <PBGSpacingControl
                                    label={__(
                                        "Margin",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={titleMargin}
                                    onChange={(value) =>
                                        setAttributes({
                                            titleMargin: value,
                                        })
                                    }
                                    showUnits={true}
                                    responsive={true}
                                />
                                <PBGSpacingControl
                                    label={__(
                                        "Padding",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={titlePadding}
                                    onChange={(value) =>
                                        setAttributes({
                                            titlePadding: value,
                                        })
                                    }
                                    showUnits={true}
                                    responsive={true}
                                />
                            </AdvancedPanel>
                        )}
                        {showSubtitle && (
                            <AdvancedPanel
                                title={__(
                                    "Subtitle",
                                    "premium-blocks-for-gutenberg"
                                )}
                                className="premium-panel-body"
                                panelName={"pbg-tabs-subtitle-style"}
                            >
                                <PBGColorControl
                                    label={__(
                                        "Color",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    colorValue={subColor}
                                    onColorChange={(newValue) =>
                                        setAttributes({
                                            subColor: newValue,
                                        })
                                    }
                                />
                                <PBGColorControl
                                    label={__(
                                        "Hover Color",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    colorValue={subHoverColor}
                                    onColorChange={(newValue) =>
                                        setAttributes({
                                            subHoverColor: newValue,
                                        })
                                    }
                                />
                                <PBGColorControl
                                    label={__(
                                        "Active Color",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    colorValue={subActiveColor}
                                    onColorChange={(newValue) =>
                                        setAttributes({
                                            subActiveColor: newValue,
                                        })
                                    }
                                />
                                <PBGTypoControl
                                    value={subTypography}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            subTypography: newValue,
                                        })
                                    }
                                />
                                <PBGBorderControl
                                    label={__(
                                        "Border",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={subBorder}
                                    onChange={(value) =>
                                        setAttributes({
                                            subBorder: value,
                                        })
                                    }
                                />
                                <PBGShadowControl
                                    label={__(
                                        "Shadow",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={subShadow}
                                    onChange={(value) =>
                                        setAttributes({
                                            subShadow: value,
                                        })
                                    }
                                />
                                <PBGSpacingControl
                                    label={__(
                                        "Margin",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={subMargin}
                                    onChange={(value) =>
                                        setAttributes({
                                            subMargin: value,
                                        })
                                    }
                                    showUnits={true}
                                    responsive={true}
                                />
                                <PBGSpacingControl
                                    label={__(
                                        "Padding",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={subPadding}
                                    onChange={(value) =>
                                        setAttributes({
                                            subPadding: value,
                                        })
                                    }
                                    showUnits={true}
                                    responsive={true}
                                />
                            </AdvancedPanel>
                        )}
                        <AdvancedPanel
                            title={__(
                                "Tab Content",
                                "premium-blocks-for-gutenberg"
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-tabs-content-style"}
                        >
                            <PBGBackgroundControl
                                value={tabContentBackground}
                                onChange={(value) => {
                                    setAttributes({
                                        tabContentBackground: value,
                                    });
                                }}
                                defaultValue={
                                    metadata.attributes.tabContentBackground
                                        .default
                                }
                            />
                            <PBGBorderControl
                                label={__(
                                    "Border",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={descBorder}
                                onChange={(value) =>
                                    setAttributes({
                                        descBorder: value,
                                    })
                                }
                            />
                            <PBGShadowControl
                                boxShadow={true}
                                label={__(
                                    "Box Shadow",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={descBoxShadow}
                                onChange={(value) =>
                                    setAttributes({
                                        descBoxShadow: value,
                                    })
                                }
                            />
                            <PBGSpacingControl
                                label={__(
                                    "Margin",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={descMargin}
                                onChange={(value) =>
                                    setAttributes({
                                        descMargin: value,
                                    })
                                }
                                showUnits={true}
                                responsive={true}
                            />
                            <PBGSpacingControl
                                label={__(
                                    "Padding",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={descPadding}
                                onChange={(value) =>
                                    setAttributes({
                                        descPadding: value,
                                    })
                                }
                                showUnits={true}
                                responsive={true}
                            />
                        </AdvancedPanel>
                        <AdvancedPanel
                            title={__(
                                "Container",
                                "premium-blocks-for-gutenberg"
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-tabs-container-style"}
                        >
                            <PBGColorControl
                                label={__(
                                    "Background Color",
                                    "premium-blocks-for-gutenberg"
                                )}
                                colorValue={containerBackColor}
                                onColorChange={(newValue) =>
                                    setAttributes({
                                        containerBackColor: newValue,
                                    })
                                }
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
                            <PBGShadowControl
                                boxShadow={true}
                                label={__(
                                    "Box Shadow",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={containerBoxShadow}
                                onChange={(value) =>
                                    setAttributes({
                                        containerBoxShadow: value,
                                    })
                                }
                            />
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
                                    setAttributes({
                                        containerPadding: value,
                                    })
                                }
                                showUnits={true}
                                responsive={true}
                            />
                        </AdvancedPanel>
                    </InspectorTab>
                    <InspectorTab key={"advance"} />
                </InspectorTabs>
            </InspectorControls>
        </Fragment>
    );
}

export default memo(Inspector);
