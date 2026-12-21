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
    alignIcons as icons,
    InsideTabs,
    InsideTab,
    AdvancedPanel,
    PBGTypoControl,
    PBGBorderControl,
    PBGSelectControl,
    PBGToggleControl,
    PBGResponsiveRadioControl,
    PBGColorControl,
    PBGShadowControl,
    PBGSpacingControl,
    PBGResponsiveRangeControl,
    PBGIconPicker,
    PBGIconStyler,
} from "@pbg/components";
import { filterEmptyAttributes } from "@pbg/helpers";
import metadata from "../../../blocks-config/bullet-list/block.json";

const LAYOUT = [
    {
        label: __("Block", "premium-blocks-for-gutenberg"),
        value: "block",
    },
    {
        label: __("Inline", "premium-blocks-for-gutenberg"),
        value: "inline",
    },
];

const POSITION = [
    {
        label: __("After", "premium-blocks-for-gutenberg"),
        value: "after",
    },
    {
        label: __("Before", "premium-blocks-for-gutenberg"),
        value: "before",
    },
    {
        label: __("Top", "premium-blocks-for-gutenberg"),
        value: "top",
    },
];

const DIVIDER_STYLES = [
    {
        label: __("Solid", "premium-blocks-for-gutenberg"),
        value: "solid",
    },
    {
        label: __("Double", "premium-blocks-for-gutenberg"),
        value: "double",
    },
    {
        label: __("Dotted", "premium-blocks-for-gutenberg"),
        value: "dotted",
    },
    {
        label: __("Dashed", "premium-blocks-for-gutenberg"),
        value: "dashed",
    },
    {
        label: __("Groove", "premium-blocks-for-gutenberg"),
        value: "groove",
    },
];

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

function Inspector({ attributes, setAttributes }) {
    const {
        layoutPos,
        iconPosition,
        align,
        bulletAlign,
        iconBorder,
        generalmargin,
        itemBorder,
        itemHoverBorderColor,
        itempadding,
        itemmargin,
        iconMargin,
        titlemargin,
        generalpadding,
        iconPadding,
        titleStyles,
        generalStyles,
        generalBorder,
        divider,
        dividerStyle,
        dividerStyles,
        titlesTextShadow,
        boxShadow,
        hoverBoxShadow,
        iconSize,
        dividerWidth,
        dividerHeight,
        titleTypography,
        borderHoverColor,
        iconTypeSelect,
        iconBG,
        iconColor,
        iconHoverBG,
        iconHoverColor,
        descriptionStyles,
        descriptionTypography,
        descriptionMargin,
        selectedIcon,
        imageID,
        imageURL,
        lottieURl,
        loop,
        reversedir,
        svgUrl,
    } = attributes;

    const saveTitleStyles = (value) => {
        const newUpdate = [{ ...titleStyles?.[0], ...value }];

        setAttributes({
            titleStyles: filterEmptyAttributes(newUpdate),
        });
    };

    const saveGeneralStyles = (value) => {
        const newUpdate = [{ ...generalStyles?.[0], ...value }];

        setAttributes({
            generalStyles: filterEmptyAttributes(newUpdate),
        });
    };

    const saveDividerStyles = (value) => {
        const newUpdate = [{ ...dividerStyles?.[0], ...value }];

        setAttributes({
            dividerStyles: filterEmptyAttributes(newUpdate),
        });
    };

    const saveDescriptionStyles = (value) => {
        const newUpdate = { ...descriptionStyles, ...value };
        setAttributes({
            descriptionStyles: newUpdate,
        });
    };
    return (
        <InspectorControls>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        title={__(
                            "Display Options",
                            "premium-blocks-for-gutenberg",
                        )}
                        className="premium-panel-body"
                        panelName={"pbg-bullet-list-display-options "}
                    >
                        <PBGSelectControl
                            label={__(
                                "Layout Type",
                                "premium-blocks-for-gutenberg",
                            )}
                            options={LAYOUT}
                            value={layoutPos}
                            onChange={(newValue) =>
                                setAttributes({ layoutPos: newValue })
                            }
                        />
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
                            onChange={(aligns) =>
                                setAttributes({ align: aligns })
                            }
                            label={__("Align", "premium-blocks-for-gutenberg")}
                            showIcons={true}
                        />
                        <PBGSelectControl
                            label={__(
                                "Bullet Position",
                                "premium-blocks-for-gutenberg",
                            )}
                            options={POSITION}
                            value={iconPosition}
                            onChange={(newValue) =>
                                setAttributes({ iconPosition: newValue })
                            }
                        />
                        <PBGResponsiveRadioControl
                            choices={[
                                {
                                    value: "flex-start",
                                    label: __(
                                        "Top",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon:
                                        iconPosition !== "top"
                                            ? icons.vertical_top
                                            : Icons.alignLeft,
                                },
                                {
                                    value: "center",
                                    label: __(
                                        "Center",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon:
                                        iconPosition !== "top"
                                            ? icons.vertical_middle
                                            : Icons.alignCenter,
                                },
                                {
                                    value: "flex-end",
                                    label: __(
                                        "Bottom",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon:
                                        iconPosition !== "top"
                                            ? icons.vertical_bottom
                                            : Icons.alignRight,
                                },
                            ]}
                            value={bulletAlign}
                            onChange={(alignBullet) =>
                                setAttributes({
                                    bulletAlign: alignBullet,
                                })
                            }
                            label={__(
                                "Bullet Alignment",
                                "premium-blocks-for-gutenberg",
                            )}
                            showIcons={true}
                        />
                        <PBGToggleControl
                            label={__(
                                "Divider",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={divider}
                            onChange={(value) =>
                                setAttributes({ divider: value })
                            }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Bullet", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-bullet-list-layout "}
                    >
                        <PBGIconPicker
                            iconTypeSelect={iconTypeSelect}
                            imageID={imageID}
                            imageURL={imageURL}
                            selectedIcon={selectedIcon}
                            lottieURl={lottieURl}
                            loop={loop}
                            reversedir={reversedir}
                            svgUrl={svgUrl}
                            name="bullet-list"
                            setAttributes={setAttributes}
                            iconTypes={iconTypes}
                            isDeselectable={false}
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"style"}>
                    <AdvancedPanel
                        title={__(
                            "General Style",
                            "premium-blocks-for-gutenberg",
                        )}
                        className="premium-panel-body"
                        panelName={"pbg-bullet-list-General-style "}
                    >
                        <PBGBorderControl
                            label={__("Border", "premium-blocks-for-gutenberg")}
                            value={generalBorder}
                            onChange={(value) =>
                                setAttributes({ generalBorder: value })
                            }
                        />
                        <PBGSpacingControl
                            value={generalmargin}
                            responsive={true}
                            showUnits={true}
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            onChange={(value) =>
                                setAttributes({ generalmargin: value })
                            }
                        />
                        <PBGSpacingControl
                            value={generalpadding}
                            responsive={true}
                            showUnits={true}
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            onChange={(value) =>
                                setAttributes({ generalpadding: value })
                            }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Item Style", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-bullet-list-item-style "}
                    >
                        <InsideTabs>
                            <InsideTab
                                tabTitle={__(
                                    "Normal",
                                    "premium-blocks-for-gutenberg",
                                )}
                            >
                                <PBGColorControl
                                    label={__(
                                        "Background Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={
                                        generalStyles?.[0]
                                            .generalBackgroundColor
                                    }
                                    onColorChange={(newValue) =>
                                        saveGeneralStyles({
                                            generalBackgroundColor: newValue,
                                        })
                                    }
                                />
                                <PBGShadowControl
                                    boxShadow={true}
                                    value={boxShadow}
                                    onChange={(value) =>
                                        setAttributes({ boxShadow: value })
                                    }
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
                                        "Background Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={
                                        generalStyles?.[0]
                                            .generalHoverBackgroundColor
                                    }
                                    onColorChange={(newValue) =>
                                        saveGeneralStyles({
                                            generalHoverBackgroundColor:
                                                newValue,
                                        })
                                    }
                                />
                                <PBGShadowControl
                                    label={__(
                                        "Hover Box Shadow",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={hoverBoxShadow}
                                    onChange={(value) =>
                                        setAttributes({
                                            hoverBoxShadow: value,
                                        })
                                    }
                                    boxShadow={true}
                                />
                                {itemBorder?.borderType &&
                                    itemBorder?.borderType !== "none" && (
                                        <PBGColorControl
                                            label={__(
                                                "Border Color",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            colorValue={itemHoverBorderColor}
                                            onColorChange={(newValue) =>
                                                setAttributes({
                                                    itemHoverBorderColor:
                                                        newValue,
                                                })
                                            }
                                        />
                                    )}
                            </InsideTab>
                        </InsideTabs>
                        <PBGBorderControl
                            label={__("Border", "premium-blocks-for-gutenberg")}
                            value={itemBorder}
                            onChange={(value) =>
                                setAttributes({ itemBorder: value })
                            }
                        />
                        <PBGSpacingControl
                            value={itemmargin}
                            responsive={true}
                            showUnits={true}
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            onChange={(value) =>
                                setAttributes({ itemmargin: value })
                            }
                        />
                        <PBGSpacingControl
                            value={itempadding}
                            responsive={true}
                            showUnits={true}
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            onChange={(value) =>
                                setAttributes({ itempadding: value })
                            }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__(
                            "Bullet Style",
                            "premium-blocks-for-gutenberg",
                        )}
                        className="premium-panel-body"
                        panelName={"pbg-bullet-list-bullet-style "}
                    >
                        <PBGIconStyler
                            iconSize={iconSize}
                            iconPadding={iconPadding}
                            iconMargin={iconMargin}
                            iconBorder={iconBorder}
                            borderHoverColor={borderHoverColor}
                            imgWidth={iconSize}
                            imgSetter={"iconSize"}
                            iconTypeSelect={iconTypeSelect}
                            iconBG={iconBG}
                            iconColor={iconColor}
                            iconHoverBG={iconHoverBG}
                            iconHoverColor={iconHoverColor}
                            setAttributes={setAttributes}
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__(
                            "Title Style",
                            "premium-blocks-for-gutenberg",
                        )}
                        className="premium-panel-body"
                        panelName={"pbg-bullet-list-title-style"}
                    >
                        <PBGTypoControl
                            value={titleTypography}
                            onChange={(newValue) =>
                                setAttributes({ titleTypography: newValue })
                            }
                        />
                        <PBGColorControl
                            label={__("Color", "premium-blocks-for-gutenberg")}
                            colorValue={titleStyles?.[0].titleColor}
                            onColorChange={(newValue) =>
                                saveTitleStyles({
                                    titleColor: newValue,
                                })
                            }
                        />
                        <PBGColorControl
                            label={__(
                                "Hover Color",
                                "premium-blocks-for-gutenberg",
                            )}
                            colorValue={titleStyles?.[0].titleHoverColor}
                            onColorChange={(newValue) =>
                                saveTitleStyles({
                                    titleHoverColor: newValue,
                                })
                            }
                        />
                        <PBGShadowControl
                            label={__(
                                "Text Shadow",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={titlesTextShadow}
                            onChange={(value) =>
                                setAttributes({ titlesTextShadow: value })
                            }
                        />
                        <PBGSpacingControl
                            value={titlemargin}
                            responsive={true}
                            showUnits={true}
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            onChange={(value) =>
                                setAttributes({ titlemargin: value })
                            }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__(
                            "Description Style",
                            "premium-blocks-for-gutenberg",
                        )}
                        className="premium-panel-body"
                        panelName={"pbg-bullet-list-description-style "}
                    >
                        <PBGTypoControl
                            value={descriptionTypography}
                            onChange={(newValue) =>
                                setAttributes({
                                    descriptionTypography: newValue,
                                })
                            }
                        />
                        <PBGColorControl
                            label={__("Color", "premium-blocks-for-gutenberg")}
                            colorValue={descriptionStyles.color}
                            onColorChange={(newValue) =>
                                saveDescriptionStyles({
                                    color: newValue,
                                })
                            }
                        />
                        <PBGColorControl
                            label={__(
                                "Hover Color",
                                "premium-blocks-for-gutenberg",
                            )}
                            colorValue={descriptionStyles.hoverColor}
                            onColorChange={(newValue) =>
                                saveDescriptionStyles({
                                    hoverColor: newValue,
                                })
                            }
                        />
                        <PBGSpacingControl
                            value={descriptionMargin}
                            responsive={true}
                            showUnits={true}
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            onChange={(value) =>
                                setAttributes({ descriptionMargin: value })
                            }
                        />
                    </AdvancedPanel>
                    {divider && (
                        <AdvancedPanel
                            title={__(
                                "Divider",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-bullet-list-divider-style "}
                        >
                            <PBGSelectControl
                                label={__(
                                    "Divider Style",
                                    "premium-blocks-for-gutenberg",
                                )}
                                options={DIVIDER_STYLES}
                                value={dividerStyle}
                                onChange={(newValue) =>
                                    setAttributes({
                                        dividerStyle: newValue,
                                    })
                                }
                            />
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Width",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={dividerWidth}
                                onChange={(newValue) =>
                                    setAttributes({
                                        dividerWidth: newValue,
                                    })
                                }
                                showUnit={true}
                                units={["px", "em", "%"]}
                                min={1}
                                max={600}
                            />
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Height",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={dividerHeight}
                                onChange={(newValue) =>
                                    setAttributes({
                                        dividerHeight: newValue,
                                    })
                                }
                                showUnit={true}
                                units={["px", "em", "%"]}
                                min={1}
                                max={600}
                            />
                            <PBGColorControl
                                label={__(
                                    "Color",
                                    "premium-blocks-for-gutenberg",
                                )}
                                colorValue={dividerStyles?.[0].dividerColor}
                                colorDefault={
                                    metadata.attributes.dividerStyles.default[0]
                                        .dividerColor
                                }
                                onColorChange={(newValue) =>
                                    saveDividerStyles({
                                        dividerColor: newValue,
                                    })
                                }
                            />
                        </AdvancedPanel>
                    )}
                </InspectorTab>
                <InspectorTab key={"advance"}></InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
}

export default memo(Inspector);
