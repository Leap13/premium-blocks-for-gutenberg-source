/**
 * External Dependencies
 */
import clsx from "clsx";

/**
 * Wordpress Dependencies
 */
import { __ } from "@wordpress/i18n";
import { addFilter } from "@wordpress/hooks";
import { Fragment, useEffect } from "@wordpress/element";
import { createHigherOrderComponent } from "@wordpress/compose";
import { hasBlockSupport } from "@wordpress/blocks";

/**
 * Internal Dependencies
 */
import {
    PBGAdvancedInspectorControls,
    getPreviewDeviceType,
    AdvancedPanel,
    PBGNumberControl,
    PBGResponsiveRangeControl,
    PBGSpacingControl,
    PBGResponsiveRadioControl,
    PBGAdvancedSelectControl,
    PremiumResponsiveTabs,
} from "@pbg/components";
import {
    isPremiumBlock,
    handleResponsiveMultiValue,
    handleResponsiveSingleValue,
} from "@pbg/helpers";

const PBG_ATTRIBUTES = {
    hideDesktop: {
        type: "boolean",
        default: false,
    },
    hideTablet: {
        type: "boolean",
        default: false,
    },
    hideMobile: {
        type: "boolean",
        default: false,
    },
    pbgzIndex: {
        type: "string",
        default: "",
    },
    pbgWidthType: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
    },
    pbgWidthMigrated: {
        type: "boolean",
        default: false,
    },
    pbgWidth: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },
    pbgPosition: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
    },
    pbgHorizontalOrientation: {
        type: "object",
        default: {
            Desktop: "left",
            Tablet: "",
            Mobile: "",
        },
    },
    pbgHorizontalOffset: {
        type: "object",
        default: {
            Desktop: 0,
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },
    pbgVerticalOrientation: {
        type: "object",
        default: {
            Desktop: "top",
            Tablet: "",
            Mobile: "",
        },
    },
    pbgVerticalOffset: {
        type: "object",
        default: {
            Desktop: 0,
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },
    blockMargin: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
    },
    blockPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
    },
};

function BlockHasSpacing(props) {
    let blockNames = [
        "premium/container",
        "premium/button",
        "premium/countup",
        "premium/dheading-block",
        "premium/icon-box",
        "premium/instagram-feed-header",
        "premium/person",
        "premium/section",
        "premium/testimonial",
        "premium/price",
        "premium/switcher-child",
        "premium/counter",
        "premium/list-item",
    ];

    return !blockNames.includes(props.name);
}

const ResponsiveOptions = createHigherOrderComponent((BlockAdvancedTab) => {
    return (props) => {
        const { attributes, setAttributes } = props;
        const {
            hideDesktop,
            hideTablet,
            hideMobile,
            pbgWidthType,
            pbgWidth,
            pbgWidthMigrated,
            pbgPosition,
            pbgHorizontalOrientation,
            pbgHorizontalOffset,
            pbgVerticalOrientation,
            pbgVerticalOffset,
            pbgzIndex,
            blockMargin,
            blockPadding,
        } = attributes;

        /**
         * Backward compatibility: Migrate old width values to new structure (one-time migration)
         * After few releases this can be removed or handled differently
         */
        useEffect(() => {
            if (!pbgWidthMigrated) {
                const hasAnyCustomWidth =
                    pbgWidth?.Desktop || pbgWidth?.Tablet || pbgWidth?.Mobile;

                if (hasAnyCustomWidth) {
                    const newWidthType = { ...pbgWidthType };

                    if (pbgWidth?.Desktop) newWidthType.Desktop = "custom";
                    if (pbgWidth?.Tablet) newWidthType.Tablet = "custom";
                    if (pbgWidth?.Mobile) newWidthType.Mobile = "custom";

                    setAttributes({
                        pbgWidthType: newWidthType,
                        pbgWidthMigrated: true,
                    });
                } else {
                    // Mark as migrated even if no migration was needed
                    setAttributes({ pbgWidthMigrated: true });
                }
            }
        }, []);

        const deviceType = getPreviewDeviceType();

        const shouldShowCustomWidth = () => {
            const widthType = handleResponsiveSingleValue(
                deviceType,
                pbgWidthType,
            );

            // Only show custom width control if explicitly set to "custom"
            return widthType === "custom";
        };

        return (
            <Fragment>
                <BlockAdvancedTab {...props} />
                <PBGAdvancedInspectorControls>
                    <AdvancedPanel
                        title={__("Layout", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-layout-general"}
                    >
                        {BlockHasSpacing(props) && (
                            <Fragment>
                                <PBGSpacingControl
                                    label={__(
                                        "Margin",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={blockMargin}
                                    onChange={(value) =>
                                        setAttributes({ blockMargin: value })
                                    }
                                    showUnits={true}
                                    responsive={true}
                                />
                                <PBGSpacingControl
                                    label={__(
                                        "Padding",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={blockPadding}
                                    onChange={(value) =>
                                        setAttributes({ blockPadding: value })
                                    }
                                    showUnits={true}
                                    responsive={true}
                                />
                            </Fragment>
                        )}
                        <PBGAdvancedSelectControl
                            label={__("Width", "premium-blocks-for-gutenberg")}
                            value={pbgWidthType}
                            options={[
                                { label: "Auto", value: "auto" },
                                { label: "Full Width", value: "100%" },
                                { label: "Custom", value: "custom" },
                            ]}
                            onChange={(option) =>
                                setAttributes({ pbgWidthType: option })
                            }
                        />
                        {shouldShowCustomWidth() && (
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Custom Width",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={pbgWidth}
                                units={["px", "em", "%"]}
                                onChange={(newValue) =>
                                    setAttributes({
                                        pbgWidth: newValue,
                                    })
                                }
                                showUnit={true}
                                min={0}
                                max={2000}
                                defaultValue={PBG_ATTRIBUTES.pbgWidth.default}
                            />
                        )}
                        <PBGAdvancedSelectControl
                            label={__(
                                "Position",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={pbgPosition}
                            onChange={(value) =>
                                setAttributes({ pbgPosition: value })
                            }
                            options={[
                                { label: "Normal", value: "initial" },
                                { label: "Absolute", value: "absolute" },
                                { label: "Fixed", value: "fixed" },
                            ]}
                        />
                        {["absolute", "fixed"].includes(
                            handleResponsiveSingleValue(
                                deviceType,
                                pbgPosition,
                            ),
                        ) && (
                                <Fragment>
                                    <PBGResponsiveRadioControl
                                        label={__(
                                            "Horizontal Orientation",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={pbgHorizontalOrientation}
                                        onChange={(value) =>
                                            setAttributes({
                                                pbgHorizontalOrientation: value,
                                            })
                                        }
                                        choices={[
                                            {
                                                label: __(
                                                    "Left",
                                                    "premium-blocks-for-gutenberg",
                                                ),
                                                value: "left",
                                            },
                                            {
                                                label: __(
                                                    "Right",
                                                    "premium-blocks-for-gutenberg",
                                                ),
                                                value: "right",
                                            },
                                        ]}
                                        isMedium={true}
                                        isDeselectable={false}
                                    />
                                    <PBGResponsiveRangeControl
                                        label={__(
                                            "Offset",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={pbgHorizontalOffset}
                                        units={["px", "em", "%"]}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                pbgHorizontalOffset: newValue,
                                            })
                                        }
                                        showUnit={true}
                                        min={-1000}
                                        max={1000}
                                        defaultValue={
                                            PBG_ATTRIBUTES.pbgHorizontalOffset
                                                .default
                                        }
                                    />
                                    <PBGResponsiveRadioControl
                                        label={__(
                                            "Vertical Orientation",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={pbgVerticalOrientation}
                                        onChange={(value) =>
                                            setAttributes({
                                                pbgVerticalOrientation: value,
                                            })
                                        }
                                        choices={[
                                            {
                                                label: __(
                                                    "Top",
                                                    "premium-blocks-for-gutenberg",
                                                ),
                                                value: "top",
                                            },
                                            {
                                                label: __(
                                                    "Bottom",
                                                    "premium-blocks-for-gutenberg",
                                                ),
                                                value: "bottom",
                                            },
                                        ]}
                                        isMedium={true}
                                        isDeselectable={false}
                                    />
                                    <PBGResponsiveRangeControl
                                        label={__(
                                            "Offset",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={pbgVerticalOffset}
                                        units={["px", "em", "%"]}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                pbgVerticalOffset: newValue,
                                            })
                                        }
                                        showUnit={true}
                                        min={-1000}
                                        max={1000}
                                        defaultValue={
                                            PBG_ATTRIBUTES.pbgVerticalOffset.default
                                        }
                                    />
                                </Fragment>
                            )}
                        <PBGNumberControl
                            label={__(
                                "z-index",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={pbgzIndex ? parseInt(pbgzIndex) : ""}
                            onChange={(value) =>
                                setAttributes({ pbgzIndex: value.toString() })
                            }
                            max={Infinity}
                        />
                    </AdvancedPanel>

                    <PremiumResponsiveTabs
                        Desktop={hideDesktop}
                        Tablet={hideTablet}
                        Mobile={hideMobile}
                        onChangeDesktop={(value) =>
                            setAttributes({
                                hideDesktop: value,
                            })
                        }
                        onChangeTablet={(value) =>
                            setAttributes({
                                hideTablet: value,
                            })
                        }
                        onChangeMobile={(value) =>
                            setAttributes({
                                hideMobile: value,
                            })
                        }
                    />
                </PBGAdvancedInspectorControls>
            </Fragment>
        );
    };
});

addFilter(
    "Pbg.AdvancedTab",
    "pbg/blocks-responsive-options",
    ResponsiveOptions,
    5,
);

// Add responsive options to block attributes.
const responsiveOptionsAttributes = (settings, name) => {
    if (typeof settings.attributes !== "undefined" && isPremiumBlock(name)) {
        settings.attributes = Object.assign(
            settings.attributes,
            PBG_ATTRIBUTES,
        );
    }
    return settings;
};

addFilter(
    "blocks.registerBlockType",
    "pbg/blocks-responsive-options",
    responsiveOptionsAttributes,
);

// Add responsive classes to block save template.
const AddResponsiveClasses = (extraProps, blockType, attributes) => {
    if (isPremiumBlock(blockType.name)) {
        const { hideDesktop, hideTablet, hideMobile } = attributes;

        extraProps.className = clsx(extraProps.className, {
            "premium-desktop-hidden": hideDesktop,
            "premium-tablet-hidden": hideTablet,
            "premium-mobile-hidden": hideMobile,
        });
        // extraProps.style = {};
    }

    return extraProps;
};

addFilter(
    "blocks.getSaveContent.extraProps",
    "pbg/blocks-responsive-options",
    AddResponsiveClasses,
);

const AddResponsiveClassesToBlockEdit = createHigherOrderComponent(
    (BlockEdit) => {
        return (props) => {
            const { attributes } = props;
            const hasCustomClassName = hasBlockSupport(
                props.name,
                "customClassName",
                true,
            );

            const deviceType = getPreviewDeviceType();

            if (isPremiumBlock(props.name) && hasCustomClassName) {
                /**
                 * Helper function to determine if we should use custom width with handling backward compatibility for old users
                 * After few releases this can be simplified by removing backward compatibility part and keep only the custom widthType check
                 */
                const shouldUseCustomWidth = () => {
                    const widthType = handleResponsiveSingleValue(
                        deviceType,
                        attributes.pbgWidthType,
                    );
                    const customWidth = handleResponsiveSingleValue(
                        deviceType,
                        attributes.pbgWidth,
                    );
                    const widthMigrated = attributes.pbgWidthMigrated;

                    return (
                        widthType === "custom" ||
                        (!widthMigrated && !widthType && customWidth)
                    );
                };

                props = Object.assign(
                    { ...props },
                    {
                        className: clsx({
                            "premium-desktop-hidden": attributes?.hideDesktop,
                            "premium-tablet-hidden": attributes?.hideTablet,
                            "premium-mobile-hidden": attributes?.hideMobile,
                        }),
                    },
                    {
                        style: {
                            ...(["100%", "auto"].includes(
                                handleResponsiveSingleValue(
                                    deviceType,
                                    attributes.pbgWidthType,
                                ),
                            )
                                ? {
                                    width: handleResponsiveSingleValue(
                                        deviceType,
                                        attributes.pbgWidthType,
                                    ),
                                }
                                : {}),
                            ...(shouldUseCustomWidth()
                                ? {
                                    width: handleResponsiveSingleValue(
                                        deviceType,
                                        attributes.pbgWidth,
                                    ),
                                }
                                : {}),
                            position: handleResponsiveSingleValue(
                                deviceType,
                                attributes.pbgPosition,
                            ),
                            ...(["absolute", "fixed"].includes(
                                handleResponsiveSingleValue(
                                    deviceType,
                                    attributes.pbgPosition,
                                ),
                            )
                                ? {
                                    [handleResponsiveSingleValue(
                                        deviceType,
                                        attributes.pbgHorizontalOrientation,
                                    )]: handleResponsiveSingleValue(
                                        deviceType,
                                        attributes.pbgHorizontalOffset,
                                    ),
                                    [handleResponsiveSingleValue(
                                        deviceType,
                                        attributes.pbgVerticalOrientation,
                                    )]: handleResponsiveSingleValue(
                                        deviceType,
                                        attributes.pbgVerticalOffset,
                                    ),
                                }
                                : {}),
                            margin: handleResponsiveMultiValue(
                                deviceType,
                                attributes.blockMargin,
                            ),
                            padding: handleResponsiveMultiValue(
                                deviceType,
                                attributes.blockPadding,
                            ),
                            zIndex: attributes.pbgzIndex
                                ? attributes.pbgzIndex
                                : "",
                            ...(shouldUseCustomWidth()
                                ? (handleResponsiveSingleValue(
                                    deviceType,
                                    attributes.align,
                                ) === "center"
                                    ? {
                                        marginLeft: "auto",
                                        marginRight: "auto",
                                    }
                                    : handleResponsiveSingleValue(
                                        deviceType,
                                        attributes.align,
                                    ) === "right"
                                        ? { marginLeft: "auto", marginRight: "0" }
                                        : handleResponsiveSingleValue(
                                            deviceType,
                                            attributes.align,
                                        ) === "left"
                                            ? { marginLeft: "0", marginRight: "auto" }
                                            : {})
                                : {}),
                        },
                    },
                );
            }

            return <BlockEdit {...props} />;
        };
    },
    "AddResponsiveClassesToBlockEdit",
);

addFilter(
    "editor.BlockEdit",
    "pbg/blocks-responsive-options",
    AddResponsiveClassesToBlockEdit,
);
