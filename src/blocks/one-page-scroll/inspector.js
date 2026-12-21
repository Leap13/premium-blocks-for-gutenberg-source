/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { InspectorControls } from "@wordpress/block-editor";
import { Fragment, useEffect, memo } from "@wordpress/element";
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
    PBGToggleControl,
    PBGSelectControl,
    PBGTextControl,
    PBGRadioControl,
    PBGTypoControl,
    PBGRangeControl,
    PBGResponsiveRangeControl,
    PBGColorControl,
    PBGBorderControl,
    PBGShadowControl,
    PBGSpacingControl,
    PBGSortControl,
} from "@pbg/components";
import metadata from "../../../blocks-config/one-page-scroll/block.json";

const entranceAnimationOptions = [
    {
        label: "Default",
        value: "",
    },
    {
        label: "Fading",
        options: [
            { label: "Fade In", value: "pbg-fade-in" },
            { label: "Fade In Down", value: "pbg-fade-in-down" },
            { label: "Fade In Left", value: "pbg-fade-in-left" },
            { label: "Fade In Right", value: "pbg-fade-in-right" },
            { label: "Fade In Up", value: "pbg-fade-in-up" },
        ],
    },
    {
        label: "Zooming",
        options: [
            { label: "Zoom In", value: "pbg-zoom-in" },
            { label: "Zoom In Down", value: "pbg-zoom-in-down" },
            { label: "Zoom In Left", value: "pbg-zoom-in-left" },
            { label: "Zoom In Right", value: "pbg-zoom-in-right" },
            { label: "Zoom In Up", value: "pbg-zoom-in-up" },
        ],
    },
    {
        label: "Bouncing",
        options: [
            { label: "Bounce In", value: "pbg-bounce-in" },
            { label: "Bounce In Down", value: "pbg-bounce-in-down" },
            { label: "Bounce In Left", value: "pbg-bounce-in-left" },
            { label: "Bounce In Right", value: "pbg-bounce-in-right" },
            { label: "Bounce In Up", value: "pbg-bounce-in-up" },
        ],
    },
    {
        label: "Sliding",
        options: [
            { label: "Slide In Down", value: "pbg-slide-in-down" },
            { label: "Slide In Left", value: "pbg-slide-in-left" },
            { label: "Slide In Right", value: "pbg-slide-in-right" },
            { label: "Slide In Up", value: "pbg-slide-in-up" },
        ],
    },
    {
        label: "Rotating",
        options: [
            { label: "Rotate In", value: "pbg-rotate-in" },
            {
                label: "Rotate In Down Left",
                value: "pbg-rotate-in-down-left",
            },
            {
                label: "Rotate In Down Right",
                value: "pbg-rotate-in-down-right",
            },
            { label: "Rotate In Up Left", value: "pbg-rotate-in-up-left" },
            {
                label: "Rotate In Up Right",
                value: "pbg-rotate-in-up-right",
            },
        ],
    },
    {
        label: "Attention Seekers",
        options: [
            { label: "Bounce", value: "pbg-bounce" },
            { label: "Flash", value: "pbg-flash" },
            { label: "Pulse", value: "pbg-pulse" },
            { label: "Rubber Band", value: "pbg-rubber-band" },
            { label: "Shake", value: "pbg-shake" },
            { label: "Head Shake", value: "pbg-head-shake" },
            { label: "Swing", value: "pbg-swing" },
            { label: "Tada", value: "pbg-tada" },
            { label: "Wobble", value: "pbg-wobble" },
            { label: "Jello", value: "pbg-jello" },
        ],
    },
    {
        label: "Light Speed",
        options: [{ label: "Light Speed In", value: "pbg-light-speed-in" }],
    },
    {
        label: "Specials",
        options: [{ label: "Roll In", value: "pbg-roll-in" }],
    },
];

const Inspector = ({ attributes, setAttributes }) => {
    const {
        enableFitToScreen,
        enableFullScreenWidth,
        enableMenu,
        menuPosition,
        menuVerticalOffset,
        menuHorizontalOffset,
        menuTypography,
        menuTextColor,
        menuTextHoverColor,
        menuTextActiveColor,
        menuBackgroundColor,
        menuBackgroundHoverColor,
        menuBackgroundActiveColor,
        menuBoxShadow,
        menuHoverBoxShadow,
        menuActiveBoxShadow,
        menuBorder,
        menuBorderHoverColor,
        menuBorderActiveColor,
        menuMargin,
        menuPadding,
        menuItems,
        enableDots,
        navDots,
        dotsHorizontalPosition,
        dotsVerticalPosition,
        dotsStyle,
        dotsSize,
        dotsSpacing,
        dotsColor,
        dotsActiveColor,
        dotsBorder,
        dotsBorderActiveColor,
        linesWidth,
        linesHeight,
        enableDotsTooltip,
        showTooltipOnScroll,
        navigationEntranceAnimation,
        navigationEntranceAnimationDuration,
        enableArrows,
        arrowsIcon,
        arrowsPosition,
        arrowsVerticalOffset,
        arrowsHorizontalOffset,
        arrowsSize,
        arrowsColor,
        arrowsHoverColor,
        scrollEffect,
        scrollSpeed,
        scrollOffset,
        fullSectionScroll,
        saveToBrowser,
        tooltipColor,
        tooltipBackgroundColor,
        tooltipTypography,
        tooltipBorder,
        tooltipShadow,
        tooltipMargin,
        tooltipPadding,
        navigationBackgroundColor,
        navigationBoxShadow,
        navigationBorder,
        navigationMargin,
        navigationPadding,
        hideDotsOn,
        hideMenuOn,
        hideArrowsOn,
    } = attributes;

    const renderItemsTitle = (itemsArrayName, attr, fallbackName) => {
        return attributes[itemsArrayName].map(
            (item) =>
                item[attr] || __(fallbackName, "premium-blocks-for-gutenberg"),
        );
    };

    const renderItemsSettings = (itemsArrayName, labelText, attr) => {
        return attributes[itemsArrayName].map((item, index) => (
            <PBGTextControl
                label={__(labelText, "premium-blocks-for-gutenberg")}
                value={item[attr]}
                onChange={(value) =>
                    onItemChange(itemsArrayName, attr, value, index)
                }
            />
        ));
    };

    const onItemChange = (itemsArrayName, attr, value, index) => {
        const items = attributes[itemsArrayName];
        const updatedItems = [...items];
        updatedItems[index] = { ...updatedItems[index], [attr]: value };

        setAttributes({
            [itemsArrayName]: updatedItems,
        });
    };

    useEffect(() => {
        if (
            dotsHorizontalPosition === "center" &&
            dotsVerticalPosition === "middle"
        ) {
            setAttributes({ dotsVerticalPosition: "bottom" });
        }

        if (
            (dotsHorizontalPosition === "left" ||
                dotsHorizontalPosition === "right") &&
            dotsVerticalPosition !== "middle"
        ) {
            setAttributes({ dotsVerticalPosition: "middle" });
        }
    }, [dotsHorizontalPosition]);

    return (
        <InspectorControls key={"inspector"}>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        title={__(
                            "General Settings",
                            "premium-blocks-for-gutenberg",
                        )}
                        className="premium-panel-body"
                        panelName="pbg-one-page-scroll-general-layout"
                    >
                        {scrollEffect === "default" && (
                            <Fragment>
                                <PBGToggleControl
                                    label={__(
                                        "Fit To Screen",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    checked={enableFitToScreen}
                                    onChange={(value) =>
                                        setAttributes({
                                            enableFitToScreen: value,
                                        })
                                    }
                                />
                                {!enableFitToScreen && (
                                    <PBGToggleControl
                                        label={__(
                                            "Full Screen Width",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        checked={enableFullScreenWidth}
                                        onChange={(value) =>
                                            setAttributes({
                                                enableFullScreenWidth: value,
                                            })
                                        }
                                    />
                                )}
                            </Fragment>
                        )}
                        <PBGToggleControl
                            label={__(
                                "Enable Dots",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={enableDots}
                            onChange={(value) =>
                                setAttributes({ enableDots: value })
                            }
                        />
                        <PBGToggleControl
                            label={__(
                                "Enable Menu",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={enableMenu}
                            onChange={(value) =>
                                setAttributes({ enableMenu: value })
                            }
                        />
                        <PBGToggleControl
                            label={__(
                                "Enable Arrows",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={enableArrows}
                            onChange={(value) =>
                                setAttributes({ enableArrows: value })
                            }
                        />
                    </AdvancedPanel>
                    {enableDots && (
                        <AdvancedPanel
                            title={__(
                                "Navigation Dots",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName="pbg-one-page-scroll-dots-layout"
                        >
                            <Fragment>
                                <PBGSelectControl
                                    label={__(
                                        "Dots Style",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={dotsStyle}
                                    options={[
                                        {
                                            label: __(
                                                "Circles",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "circle",
                                        },
                                        {
                                            label: __(
                                                "Lines",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "lines",
                                        },
                                    ]}
                                    onChange={(value) => {
                                        setAttributes({
                                            dotsStyle: value,
                                        });
                                    }}
                                />
                                <PBGSelectControl
                                    label={__(
                                        "Horizontal Position",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={dotsHorizontalPosition}
                                    options={[
                                        {
                                            label: __(
                                                "Left",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "left",
                                        },
                                        {
                                            label: __(
                                                "Center",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "center",
                                        },
                                        {
                                            label: __(
                                                "Right",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "right",
                                        },
                                    ]}
                                    onChange={(value) =>
                                        setAttributes({
                                            dotsHorizontalPosition: value,
                                        })
                                    }
                                />
                                <PBGSelectControl
                                    label={__(
                                        "Vertical Position",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={dotsVerticalPosition}
                                    options={[
                                        {
                                            label: __(
                                                "Top",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "top",
                                        },
                                        ...(dotsHorizontalPosition !== "center"
                                            ? [
                                                  {
                                                      label: __(
                                                          "Middle",
                                                          "premium-blocks-for-gutenberg",
                                                      ),
                                                      value: "middle",
                                                  },
                                              ]
                                            : []),
                                        {
                                            label: __(
                                                "Bottom",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "bottom",
                                        },
                                    ]}
                                    onChange={(value) =>
                                        setAttributes({
                                            dotsVerticalPosition: value,
                                        })
                                    }
                                />
                                <PBGToggleControl
                                    label={__(
                                        "Enable Dots Tooltip",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    checked={enableDotsTooltip}
                                    onChange={(value) =>
                                        setAttributes({
                                            enableDotsTooltip: value,
                                        })
                                    }
                                />
                                <PBGToggleControl
                                    label={__(
                                        "Show Tooltip on Scroll",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    checked={showTooltipOnScroll}
                                    onChange={(value) =>
                                        setAttributes({
                                            showTooltipOnScroll: value,
                                        })
                                    }
                                    help={__(
                                        "Enabling this option will show the tooltip automatically on scroll in the 'Live Preview'.",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                />
                                {enableDotsTooltip && navDots.length > 0 && (
                                    <PBGSortControl
                                        label={__(
                                            "Dots Content",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        items={navDots}
                                        itemTitle={renderItemsTitle(
                                            "navDots",
                                            "tooltip",
                                            "Tooltip",
                                        )}
                                        itemSettings={renderItemsSettings(
                                            "navDots",
                                            "Tooltip Text",
                                            "tooltip",
                                        )}
                                        showDrag={false}
                                        showDelete={false}
                                        showDuplicate={false}
                                        hasAddButton={false}
                                    />
                                )}
                                <PBGSelectControl
                                    label={__(
                                        "Navigation Entrance Animation",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={
                                        entranceAnimationOptions
                                            .find((option) =>
                                                option?.options?.find(
                                                    (opt) =>
                                                        opt.value ===
                                                        navigationEntranceAnimation,
                                                ),
                                            )
                                            ?.options.find(
                                                (opt) =>
                                                    opt.value ===
                                                    navigationEntranceAnimation,
                                            )?.value
                                    }
                                    onChange={(value) =>
                                        setAttributes({
                                            navigationEntranceAnimation: value,
                                        })
                                    }
                                >
                                    {entranceAnimationOptions.map(
                                        (option, index) => (
                                            <optgroup
                                                key={index}
                                                label={option.label}
                                            >
                                                {option.options ? (
                                                    option?.options?.map(
                                                        (opt, index) => (
                                                            <option
                                                                key={index}
                                                                value={
                                                                    opt.value
                                                                }
                                                            >
                                                                {opt.label}
                                                            </option>
                                                        ),
                                                    )
                                                ) : (
                                                    <option
                                                        value={option.value}
                                                    >
                                                        {option.label}
                                                    </option>
                                                )}
                                            </optgroup>
                                        ),
                                    )}
                                </PBGSelectControl>
                                <PBGSelectControl
                                    label={__(
                                        "Animation Duration",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={navigationEntranceAnimationDuration}
                                    options={[
                                        {
                                            label: __(
                                                "Slow",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "slow",
                                        },
                                        {
                                            label: __(
                                                "Normal",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "normal",
                                        },
                                        {
                                            label: __(
                                                "Fast",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "fast",
                                        },
                                    ]}
                                    onChange={(value) =>
                                        setAttributes({
                                            navigationEntranceAnimationDuration:
                                                value,
                                        })
                                    }
                                />
                            </Fragment>
                        </AdvancedPanel>
                    )}
                    {enableMenu && (
                        <AdvancedPanel
                            title={__(
                                "Navigation Menu",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName="pbg-one-page-scroll-menu-layout"
                        >
                            <Fragment>
                                <PBGSelectControl
                                    label={__(
                                        "Menu Position",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={menuPosition}
                                    options={[
                                        {
                                            label: __(
                                                "Left",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "left",
                                        },
                                        {
                                            label: __(
                                                "Center",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "center",
                                        },
                                        {
                                            label: __(
                                                "Right",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "right",
                                        },
                                    ]}
                                    onChange={(value) =>
                                        setAttributes({
                                            menuPosition: value,
                                        })
                                    }
                                />
                                <PBGResponsiveRangeControl
                                    label={__(
                                        "Vertical Offset",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={menuVerticalOffset}
                                    onChange={(value) =>
                                        setAttributes({
                                            menuVerticalOffset: value,
                                        })
                                    }
                                    min={0}
                                    max={window.innerHeight}
                                    step={1}
                                    showUnit={true}
                                    units={["px", "%", "em"]}
                                    defaultValue={
                                        metadata.attributes.menuVerticalOffset
                                            .default
                                    }
                                />
                                {menuPosition !== "center" && (
                                    <PBGResponsiveRangeControl
                                        label={__(
                                            "Horizontal Offset",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={menuHorizontalOffset}
                                        onChange={(value) =>
                                            setAttributes({
                                                menuHorizontalOffset: value,
                                            })
                                        }
                                        min={0}
                                        max={window.innerWidth}
                                        step={1}
                                        showUnit={true}
                                        units={["px", "%", "em"]}
                                        defaultValue={
                                            metadata.attributes
                                                .menuHorizontalOffset.default
                                        }
                                    />
                                )}
                                {menuItems?.length > 0 && (
                                    <PBGSortControl
                                        label={__(
                                            "Menu Items",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        items={menuItems}
                                        itemTitle={renderItemsTitle(
                                            "menuItems",
                                            "label",
                                            "Menu Item",
                                        )}
                                        itemSettings={renderItemsSettings(
                                            "menuItems",
                                            "Label",
                                            "label",
                                        )}
                                        showDrag={false}
                                        showDelete={false}
                                        showDuplicate={false}
                                        hasAddButton={false}
                                    />
                                )}
                            </Fragment>
                        </AdvancedPanel>
                    )}
                    {enableArrows && (
                        <AdvancedPanel
                            title={__(
                                "Navigation Arrows",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName="pbg-one-page-scroll-arrows-layout"
                        >
                            <Fragment>
                                <PBGRadioControl
                                    label={__(
                                        "Arrows Icon",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={arrowsIcon}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            arrowsIcon: newValue,
                                        })
                                    }
                                    choices={[
                                        {
                                            icon: Icons.arrowTop1,
                                            value: "arrowTop1",
                                        },
                                        {
                                            icon: Icons.arrowTop2,
                                            value: "arrowTop2",
                                        },
                                        {
                                            icon: Icons.arrowTop3,
                                            value: "arrowTop3",
                                        },
                                        {
                                            icon: Icons.arrowTop4,
                                            value: "arrowTop4",
                                        },
                                        {
                                            icon: Icons.arrowTop5,
                                            value: "arrowTop5",
                                        },
                                        {
                                            icon: Icons.arrowTop6,
                                            value: "arrowTop6",
                                        },
                                    ]}
                                    columns={3}
                                    showIcons={true}
                                    isDeselectable={false}
                                />
                                <PBGSelectControl
                                    label={__(
                                        "Position",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={arrowsPosition}
                                    options={[
                                        {
                                            label: __(
                                                "Left",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "left",
                                        },
                                        {
                                            label: __(
                                                "Center",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "center",
                                        },
                                        {
                                            label: __(
                                                "Right",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "right",
                                        },
                                    ]}
                                    onChange={(value) =>
                                        setAttributes({
                                            arrowsPosition: value,
                                        })
                                    }
                                />
                                <PBGResponsiveRangeControl
                                    label={__(
                                        "Arrows Vertical Offset (%)",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={arrowsVerticalOffset}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            arrowsVerticalOffset: newValue,
                                        })
                                    }
                                    min={0}
                                    max={45}
                                    defaultValue={
                                        metadata.attributes.arrowsVerticalOffset
                                            .default
                                    }
                                />
                                <PBGResponsiveRangeControl
                                    label={__(
                                        "Arrows Horizontal Offset",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={arrowsHorizontalOffset}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            arrowsHorizontalOffset: newValue,
                                        })
                                    }
                                    min={0}
                                    max={window.innerWidth / 2}
                                    showUnit={true}
                                    units={["px", "em", "%"]}
                                    defaultValue={
                                        metadata.attributes
                                            .arrowsHorizontalOffset.default
                                    }
                                />
                            </Fragment>
                        </AdvancedPanel>
                    )}
                    <AdvancedPanel
                        title={__(
                            "Scroll Settings",
                            "premium-blocks-for-gutenberg",
                        )}
                        className="premium-panel-body"
                        panelName="pbg-one-page-scroll-scroll-settings-layout"
                    >
                        <PBGSelectControl
                            label={__(
                                "Transition Effect",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={scrollEffect}
                            options={[
                                {
                                    label: __(
                                        "Default",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    value: "default",
                                },
                                {
                                    label: __(
                                        "Parallax",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    value: "parallax",
                                },
                                {
                                    label: __(
                                        "Flip Cover",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    value: "flipcover",
                                },
                            ]}
                            onChange={(value) =>
                                setAttributes({ scrollEffect: value })
                            }
                        />
                        {scrollEffect !== "default" && (
                            <Fragment>
                                <p className="pbg-help-message">
                                    {__(
                                        "Please note that the animation will automatically be changed to default on touch devices for better performance.",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                </p>
                                <p className="pbg-help-message">
                                    {__(
                                        `"Full Section Scroll" and "Fit to Screen" Options are enabled by default for ${scrollEffect} effect for better UX.`,
                                        "premium-blocks-for-gutenberg",
                                    )}
                                </p>
                            </Fragment>
                        )}
                        <PBGRangeControl
                            label={__(
                                "Scroll Speed (Seconds)",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={scrollSpeed}
                            onChange={(value) =>
                                setAttributes({ scrollSpeed: value })
                            }
                            min={0}
                            max={10}
                            step={0.1}
                            defaultValue={
                                metadata.attributes.scrollSpeed.default
                            }
                        />
                        {scrollEffect === "default" && (
                            <PBGRangeControl
                                label={__(
                                    "Scroll Offset (px)",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={scrollOffset}
                                onChange={(value) =>
                                    setAttributes({
                                        scrollOffset: value,
                                    })
                                }
                                min={0}
                                max={window.innerHeight}
                                step={1}
                                defaultValue={
                                    metadata.attributes.scrollOffset.default
                                }
                            />
                        )}
                        {scrollEffect === "default" && (
                            <PBGToggleControl
                                label={__(
                                    "Full Section Scroll",
                                    "premium-blocks-for-gutenberg",
                                )}
                                checked={fullSectionScroll}
                                onChange={(value) =>
                                    setAttributes({
                                        fullSectionScroll: value,
                                    })
                                }
                                help={[
                                    __(
                                        "This option won't work on touch devices",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                ]}
                            />
                        )}
                        <PBGToggleControl
                            label={__(
                                "Save to Browser History",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={saveToBrowser}
                            onChange={(value) =>
                                setAttributes({ saveToBrowser: value })
                            }
                            help={__(
                                "Enabling this option will save the current section ID to the browser history",
                                "premium-blocks-for-gutenberg",
                            )}
                        />
                    </AdvancedPanel>
                    {(enableDots || enableMenu || enableArrows) && (
                        <AdvancedPanel
                            title={__(
                                "Responsive Mode",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName="pbg-one-page-scroll-responsive-mode-layout"
                        >
                            {enableDots && (
                                <Fragment>
                                    <PBGToggleControl
                                        label={__(
                                            "Hide Dots on Desktop",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        checked={hideDotsOn.Desktop}
                                        onChange={(value) =>
                                            setAttributes({
                                                hideDotsOn: {
                                                    ...hideDotsOn,
                                                    Desktop: value,
                                                },
                                            })
                                        }
                                    />
                                    <PBGToggleControl
                                        label={__(
                                            "Hide Dots on Tablet",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        checked={hideDotsOn.Tablet}
                                        onChange={(value) =>
                                            setAttributes({
                                                hideDotsOn: {
                                                    ...hideDotsOn,
                                                    Tablet: value,
                                                },
                                            })
                                        }
                                    />
                                    <PBGToggleControl
                                        label={__(
                                            "Hide Dots on Mobile",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        checked={hideDotsOn.Mobile}
                                        onChange={(value) =>
                                            setAttributes({
                                                hideDotsOn: {
                                                    ...hideDotsOn,
                                                    Mobile: value,
                                                },
                                            })
                                        }
                                    />
                                </Fragment>
                            )}
                            {enableMenu && (
                                <Fragment>
                                    <PBGToggleControl
                                        label={__(
                                            "Hide Menu on Desktop",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        checked={hideMenuOn.Desktop}
                                        onChange={(value) =>
                                            setAttributes({
                                                hideMenuOn: {
                                                    ...hideMenuOn,
                                                    Desktop: value,
                                                },
                                            })
                                        }
                                    />
                                    <PBGToggleControl
                                        label={__(
                                            "Hide Menu on Tablet",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        checked={hideMenuOn.Tablet}
                                        onChange={(value) =>
                                            setAttributes({
                                                hideMenuOn: {
                                                    ...hideMenuOn,
                                                    Tablet: value,
                                                },
                                            })
                                        }
                                    />
                                    <PBGToggleControl
                                        label={__(
                                            "Hide Menu on Mobile",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        checked={hideMenuOn.Mobile}
                                        onChange={(value) =>
                                            setAttributes({
                                                hideMenuOn: {
                                                    ...hideMenuOn,
                                                    Mobile: value,
                                                },
                                            })
                                        }
                                    />
                                </Fragment>
                            )}
                            {enableArrows && (
                                <Fragment>
                                    <PBGToggleControl
                                        label={__(
                                            "Hide Arrows on Desktop",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        checked={hideArrowsOn.Desktop}
                                        onChange={(value) =>
                                            setAttributes({
                                                hideArrowsOn: {
                                                    ...hideArrowsOn,
                                                    Desktop: value,
                                                },
                                            })
                                        }
                                    />
                                    <PBGToggleControl
                                        label={__(
                                            "Hide Arrows on Tablet",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        checked={hideArrowsOn.Tablet}
                                        onChange={(value) =>
                                            setAttributes({
                                                hideArrowsOn: {
                                                    ...hideArrowsOn,
                                                    Tablet: value,
                                                },
                                            })
                                        }
                                    />
                                    <PBGToggleControl
                                        label={__(
                                            "Hide Arrows on Mobile",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        checked={hideArrowsOn.Mobile}
                                        onChange={(value) =>
                                            setAttributes({
                                                hideArrowsOn: {
                                                    ...hideArrowsOn,
                                                    Mobile: value,
                                                },
                                            })
                                        }
                                    />
                                </Fragment>
                            )}
                        </AdvancedPanel>
                    )}
                </InspectorTab>
                <InspectorTab key={"style"}>
                    {enableDots && (
                        <AdvancedPanel
                            title={__(
                                "Navigation Dots",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName="pbg-one-page-scroll-dots-style"
                        >
                            <InsideTabs>
                                <InsideTab
                                    tabTitle={__(
                                        "Tooltips",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <PBGTypoControl
                                        value={tooltipTypography}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                tooltipTypography: newValue,
                                            })
                                        }
                                    />
                                    <PBGShadowControl
                                        label={__(
                                            "Shadow",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={tooltipShadow}
                                        onChange={(value) =>
                                            setAttributes({
                                                tooltipShadow: value,
                                            })
                                        }
                                        boxShadow={true}
                                    />
                                    <PBGColorControl
                                        label={__(
                                            "Tooltip Text Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={tooltipColor}
                                        colorDefault={
                                            metadata.attributes.tooltipColor
                                                .default
                                        }
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                tooltipColor: newValue,
                                            })
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            "Tooltip Background Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={tooltipBackgroundColor}
                                        colorDefault={
                                            metadata.attributes
                                                .tooltipBackgroundColor.default
                                        }
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                tooltipBackgroundColor:
                                                    newValue,
                                            })
                                        }
                                    />
                                    <PBGBorderControl
                                        label={__(
                                            "Border",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={tooltipBorder}
                                        onChange={(value) =>
                                            setAttributes({
                                                tooltipBorder: value,
                                            })
                                        }
                                    />
                                    <PBGSpacingControl
                                        value={tooltipMargin}
                                        responsive={true}
                                        showUnits={true}
                                        label={__(
                                            "Margin",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        onChange={(value) =>
                                            setAttributes({
                                                tooltipMargin: value,
                                            })
                                        }
                                    />
                                    <PBGSpacingControl
                                        value={tooltipPadding}
                                        responsive={true}
                                        showUnits={true}
                                        label={__(
                                            "Padding",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        onChange={(value) =>
                                            setAttributes({
                                                tooltipPadding: value,
                                            })
                                        }
                                    />
                                </InsideTab>
                                <InsideTab
                                    tabTitle={__(
                                        "Dots",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    {dotsStyle !== "lines" ? (
                                        <PBGResponsiveRangeControl
                                            label={__(
                                                "Dots Size (px)",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={dotsSize}
                                            onChange={(newValue) =>
                                                setAttributes({
                                                    dotsSize: newValue,
                                                })
                                            }
                                            min={1}
                                            max={100}
                                            defaultValue={
                                                metadata.attributes.dotsSize
                                                    .default
                                            }
                                        />
                                    ) : (
                                        <Fragment>
                                            <PBGResponsiveRangeControl
                                                label={__(
                                                    "Lines Width (px)",
                                                    "premium-blocks-for-gutenberg",
                                                )}
                                                value={linesWidth}
                                                onChange={(newValue) =>
                                                    setAttributes({
                                                        linesWidth: newValue,
                                                    })
                                                }
                                                min={1}
                                                max={200}
                                                defaultValue={
                                                    metadata.attributes
                                                        .linesWidth.default
                                                }
                                            />
                                            <PBGResponsiveRangeControl
                                                label={__(
                                                    "Lines Height (px)",
                                                    "premium-blocks-for-gutenberg",
                                                )}
                                                value={linesHeight}
                                                onChange={(newValue) =>
                                                    setAttributes({
                                                        linesHeight: newValue,
                                                    })
                                                }
                                                min={1}
                                                max={200}
                                                defaultValue={
                                                    metadata.attributes
                                                        .linesHeight.default
                                                }
                                            />
                                        </Fragment>
                                    )}
                                    <PBGResponsiveRangeControl
                                        label={__(
                                            "Dots Spacing (px)",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={dotsSpacing}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                dotsSpacing: newValue,
                                            })
                                        }
                                        min={1}
                                        max={
                                            dotsHorizontalPosition === "center"
                                                ? window.innerWidth /
                                                  navDots.length
                                                : window.innerHeight /
                                                  navDots.length
                                        }
                                        defaultValue={
                                            metadata.attributes.dotsSpacing
                                                .default
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            "Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={dotsColor}
                                        colorDefault={
                                            metadata.attributes.dotsColor
                                                .default
                                        }
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                dotsColor: newValue,
                                            })
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            "Active Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={dotsActiveColor}
                                        colorDefault={
                                            metadata.attributes.dotsActiveColor
                                                .default
                                        }
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                dotsActiveColor: newValue,
                                            })
                                        }
                                    />
                                    <PBGBorderControl
                                        label={__(
                                            "Border",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={dotsBorder}
                                        onChange={(value) =>
                                            setAttributes({
                                                dotsBorder: value,
                                            })
                                        }
                                    />
                                    {dotsBorder?.borderType &&
                                        dotsBorder.borderType !== "none" && (
                                            <Fragment>
                                                <PBGColorControl
                                                    label={__(
                                                        "Border Active Color",
                                                        "premium-blocks-for-gutenberg",
                                                    )}
                                                    colorValue={
                                                        dotsBorderActiveColor
                                                    }
                                                    onColorChange={(newValue) =>
                                                        setAttributes({
                                                            dotsBorderActiveColor:
                                                                newValue,
                                                        })
                                                    }
                                                />
                                            </Fragment>
                                        )}
                                </InsideTab>
                                <InsideTab
                                    tabTitle={__(
                                        "Container",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <PBGColorControl
                                        label={__(
                                            "Background",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={navigationBackgroundColor}
                                        onColorChange={(value) =>
                                            setAttributes({
                                                navigationBackgroundColor:
                                                    value,
                                            })
                                        }
                                    />
                                    <PBGShadowControl
                                        label={__(
                                            "Shadow",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={navigationBoxShadow}
                                        onChange={(value) =>
                                            setAttributes({
                                                navigationBoxShadow: value,
                                            })
                                        }
                                        boxShadow={true}
                                    />
                                    <PBGBorderControl
                                        label={__(
                                            "Border",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={navigationBorder}
                                        onChange={(value) =>
                                            setAttributes({
                                                navigationBorder: value,
                                            })
                                        }
                                    />
                                    <PBGSpacingControl
                                        value={navigationMargin}
                                        responsive={true}
                                        showUnits={true}
                                        label={__(
                                            "Margin",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        onChange={(value) =>
                                            setAttributes({
                                                navigationMargin: value,
                                            })
                                        }
                                    />
                                    <PBGSpacingControl
                                        value={navigationPadding}
                                        responsive={true}
                                        showUnits={true}
                                        label={__(
                                            "Padding",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        onChange={(value) =>
                                            setAttributes({
                                                navigationPadding: value,
                                            })
                                        }
                                    />
                                </InsideTab>
                            </InsideTabs>
                        </AdvancedPanel>
                    )}
                    {enableMenu && (
                        <AdvancedPanel
                            title={__(
                                "Navigation Menu",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName="pbg-one-page-scroll-menu-style"
                        >
                            <PBGTypoControl
                                value={menuTypography}
                                onChange={(newValue) =>
                                    setAttributes({ menuTypography: newValue })
                                }
                            />
                            <InsideTabs>
                                <InsideTab
                                    tabTitle={__(
                                        "Normal",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <PBGColorControl
                                        label={__(
                                            "Text Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={menuTextColor}
                                        colorDefault={
                                            metadata.attributes.menuTextColor
                                                .default
                                        }
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                menuTextColor: newValue,
                                            })
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            "Background Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={menuBackgroundColor}
                                        colorDefault={
                                            metadata.attributes
                                                .menuBackgroundColor.default
                                        }
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                menuBackgroundColor: newValue,
                                            })
                                        }
                                    />
                                    <PBGShadowControl
                                        label={__(
                                            "Shadow",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={menuBoxShadow}
                                        onChange={(value) =>
                                            setAttributes({
                                                menuBoxShadow: value,
                                            })
                                        }
                                        boxShadow={true}
                                    />
                                </InsideTab>
                                <InsideTab
                                    tabTitle={__(
                                        "Hover",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <PBGColorControl
                                        label={__(
                                            "Text Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={menuTextHoverColor}
                                        colorDefault={
                                            metadata.attributes
                                                .menuTextHoverColor.default
                                        }
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                menuTextHoverColor: newValue,
                                            })
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            "Background Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={menuBackgroundHoverColor}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                menuBackgroundHoverColor:
                                                    newValue,
                                            })
                                        }
                                    />
                                    {menuBorder?.borderType &&
                                        menuBorder.borderType !== "none" && (
                                            <PBGColorControl
                                                label={__(
                                                    "Border Color",
                                                    "premium-blocks-for-gutenberg",
                                                )}
                                                colorValue={
                                                    menuBorderHoverColor
                                                }
                                                onColorChange={(newValue) =>
                                                    setAttributes({
                                                        menuBorderHoverColor:
                                                            newValue,
                                                    })
                                                }
                                            />
                                        )}
                                    <PBGShadowControl
                                        label={__(
                                            "Shadow",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={menuHoverBoxShadow}
                                        onChange={(value) =>
                                            setAttributes({
                                                menuHoverBoxShadow: value,
                                            })
                                        }
                                        boxShadow={true}
                                    />
                                </InsideTab>
                                <InsideTab
                                    tabTitle={__(
                                        "Active",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <PBGColorControl
                                        label={__(
                                            "Text Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={menuTextActiveColor}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                menuTextActiveColor: newValue,
                                            })
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            "Background Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={menuBackgroundActiveColor}
                                        colorDefault={menuBackgroundActiveColor}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                menuBackgroundActiveColor:
                                                    newValue,
                                            })
                                        }
                                    />
                                    {menuBorder.borderType &&
                                        menuBorder.borderType !== "none" && (
                                            <PBGColorControl
                                                label={__(
                                                    "Border Color",
                                                    "premium-blocks-for-gutenberg",
                                                )}
                                                colorValue={
                                                    menuBorderActiveColor
                                                }
                                                onColorChange={(newValue) =>
                                                    setAttributes({
                                                        menuBorderActiveColor:
                                                            newValue,
                                                    })
                                                }
                                            />
                                        )}
                                    <PBGShadowControl
                                        label={__(
                                            "Shadow",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={menuActiveBoxShadow}
                                        onChange={(value) =>
                                            setAttributes({
                                                menuActiveBoxShadow: value,
                                            })
                                        }
                                        boxShadow={true}
                                    />
                                </InsideTab>
                            </InsideTabs>
                            <PBGBorderControl
                                label={__(
                                    "Border",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={menuBorder}
                                onChange={(value) =>
                                    setAttributes({ menuBorder: value })
                                }
                            />
                            <PBGSpacingControl
                                value={menuMargin}
                                responsive={true}
                                showUnits={true}
                                label={__(
                                    "Margin",
                                    "premium-blocks-for-gutenberg",
                                )}
                                onChange={(value) =>
                                    setAttributes({ menuMargin: value })
                                }
                            />
                            <PBGSpacingControl
                                value={menuPadding}
                                responsive={true}
                                showUnits={true}
                                label={__(
                                    "Padding",
                                    "premium-blocks-for-gutenberg",
                                )}
                                onChange={(value) =>
                                    setAttributes({ menuPadding: value })
                                }
                            />
                        </AdvancedPanel>
                    )}
                    {enableArrows && (
                        <AdvancedPanel
                            title={__(
                                "Navigation Arrows",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName="pbg-one-page-scroll-arrows-style"
                        >
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Arrows Size (px)",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={arrowsSize}
                                onChange={(newValue) =>
                                    setAttributes({
                                        arrowsSize: newValue,
                                    })
                                }
                                min={1}
                                max={100}
                                defaultValue={
                                    metadata.attributes.arrowsSize.default
                                }
                            />
                            <PBGColorControl
                                label={__(
                                    "Arrows Color",
                                    "premium-blocks-for-gutenberg",
                                )}
                                colorValue={arrowsColor}
                                colorDefault={
                                    metadata.attributes.arrowsColor.default
                                }
                                onColorChange={(newValue) =>
                                    setAttributes({
                                        arrowsColor: newValue,
                                    })
                                }
                            />
                            <PBGColorControl
                                label={__(
                                    "Arrows Hover Color",
                                    "premium-blocks-for-gutenberg",
                                )}
                                colorValue={arrowsHoverColor}
                                colorDefault={
                                    metadata.attributes.arrowsHoverColor.default
                                }
                                onColorChange={(newValue) =>
                                    setAttributes({
                                        arrowsHoverColor: newValue,
                                    })
                                }
                            />
                        </AdvancedPanel>
                    )}
                </InspectorTab>
                <InspectorTab key={"advance"} />
            </InspectorTabs>
        </InspectorControls>
    );
};

export default memo(Inspector);
