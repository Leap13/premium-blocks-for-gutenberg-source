/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { Fragment, memo, useCallback } from "@wordpress/element";
import { InspectorControls } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    AdvancedPanel,
    PBGBackgroundControl,
    PBGTypoControl,
    PBGSelectControl,
    PBGToggleControl,
    PBGIconPicker,
    PBGIconStyler,
    PBGResponsiveRadioControl,
    PBGLinkControl,
    PBGColorControl,
    PBGShadowControl,
    PBGBorderControl,
    PBGSpacingControl,
    PBGPresetsControl,
    InsideTabs,
    InsideTab,
} from "@pbg/components";
import { filterEmptyAttributes } from "@pbg/helpers";
import metadata from "../../../blocks-config/button/block.json";
import buttonsPresets from "./presets";

const SIZE = [
    {
        value: "sm",
        label: __("Small", "premium-blocks-for-gutenberg"),
    },
    {
        value: "md",
        label: __("Medium", "premium-blocks-for-gutenberg"),
    },
    {
        value: "lg",
        label: __("Large", "premium-blocks-for-gutenberg"),
    },
];

const DIRECTION = [
    {
        value: "top",
        label: __("Top to Bottom", "premium-blocks-for-gutenberg"),
    },
    {
        value: "bottom",
        label: __("Bottom to Top", "premium-blocks-for-gutenberg"),
    },
    {
        value: "left",
        label: __("Left to Right", "premium-blocks-for-gutenberg"),
    },
    {
        value: "right",
        label: __("Right to Left", "premium-blocks-for-gutenberg"),
    },
];

const SHUTTER = [
    {
        value: "shutouthor",
        label: __("Shutter out Horizontal", "premium-blocks-for-gutenberg"),
    },
    {
        value: "shutoutver",
        label: __("Shutter out Vertical", "premium-blocks-for-gutenberg"),
    },
    {
        value: "scshutoutver",
        label: __("Scaled Shutter Vertical", "premium-blocks-for-gutenberg"),
    },
    {
        value: "scshutouthor",
        label: __("Scaled Shutter Horizontal", "premium-blocks-for-gutenberg"),
    },
    {
        value: "dshutinver",
        label: __("Tilted Left", "premium-blocks-for-gutenberg"),
    },
    {
        value: "dshutinhor",
        label: __("Tilted Right", "premium-blocks-for-gutenberg"),
    },
];

const RADIAL = [
    {
        value: "radialin",
        label: __("Radial In", "premium-blocks-for-gutenberg"),
    },
    {
        value: "radialout",
        label: __("Radial Out", "premium-blocks-for-gutenberg"),
    },
    {
        value: "rectin",
        label: __("Rectangle In", "premium-blocks-for-gutenberg"),
    },
    {
        value: "rectout",
        label: __("Rectangle Out", "premium-blocks-for-gutenberg"),
    },
];

const EFFECTS = [
    {
        value: "none",
        label: __("None", "premium-blocks-for-gutenberg"),
    },
    {
        value: "slide",
        label: __("Slide", "premium-blocks-for-gutenberg"),
    },
    {
        value: "shutter",
        label: __("Shutter", "premium-blocks-for-gutenberg"),
    },
    {
        value: "radial",
        label: __("Radial", "premium-blocks-for-gutenberg"),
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
        btnSize,
        btnLink,
        btnTarget,
        effect,
        effectDir,
        border,
        btnStyles,
        typography,
        textShadow,
        boxShadow,
        boxShadowHover,
        padding,
        showIcon,
        iconPosition,
        iconSize,
        iconMargin,
        iconColor,
        iconHoverColor,
        backgroundOptions,
        backgroundPresets,
        margin,
        iconTypeSelect,
        lottieURl,
        loop,
        reversedir,
        imageURL,
        imageID,
        svgUrl,
        iconBG,
        iconBorder,
        iconHoverBG,
        iconPadding,
        borderHoverColor,
        imgWidth,
        selectedIcon,
        btnWidth,
        backgroundHoverOptions,
        btnFollow,
    } = attributes;

    const onChangeHover = useCallback(
        (newValue) => {
            let effectDir;

            switch (newValue) {
                case "slide":
                    effectDir = "top";
                    break;
                case "shutter":
                    effectDir = "shutouthor";
                    break;
                case "radial":
                    effectDir = "radialin";
                    break;
                default:
                    effectDir = "";
                    // Handle unknown values gracefully
                    console.warn(`Unknown effect: ${newValue}`);
            }

            // Single setAttributes call to avoid race conditions
            setAttributes({
                effect: newValue,
                effectDir: effectDir,
            });
        },
        [setAttributes] // Correct dependency array
    );
    const saveBtnStyles = (value) => {
        const newUpdate = [{ ...btnStyles?.[0], ...value }];

        setAttributes({
            btnStyles: filterEmptyAttributes(newUpdate),
        });
    };

    return (
        <InspectorControls key={"inspector"}>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-button-general-layout"}
                    >
                        <PBGPresetsControl
                            setAttributes={setAttributes}
                            presets={buttonsPresets}
                            presetInputType="radioImage"
                        />
                        <PBGSelectControl
                            options={EFFECTS}
                            label={__(
                                "Hover Effect",
                                "premium-blocks-for-gutenberg"
                            )}
                            value={effect}
                            onChange={onChangeHover}
                        />
                        {"slide" === effect && (
                            <PBGSelectControl
                                options={DIRECTION}
                                label={__(
                                    "Direction",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={effectDir}
                                onChange={(newValue) =>
                                    setAttributes({
                                        effectDir: newValue,
                                    })
                                }
                            />
                        )}
                        {"shutter" === effect && (
                            <PBGSelectControl
                                options={SHUTTER}
                                label={__(
                                    "Shutter Direction",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={effectDir}
                                onChange={(newValue) =>
                                    setAttributes({
                                        effectDir: newValue,
                                    })
                                }
                            />
                        )}
                        {"radial" === effect && (
                            <PBGSelectControl
                                options={RADIAL}
                                label={__(
                                    "Style",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={effectDir}
                                onChange={(newValue) =>
                                    setAttributes({
                                        effectDir: newValue,
                                    })
                                }
                            />
                        )}
                        <PBGSelectControl
                            options={SIZE}
                            label={__(
                                "Button Size",
                                "premium-blocks-for-gutenberg"
                            )}
                            value={btnSize}
                            onChange={(newSize) =>
                                setAttributes({ btnSize: newSize })
                            }
                        />
                        <PBGResponsiveRadioControl
                            label={__(
                                "Width Settings",
                                "premium-blocks-for-gutenberg"
                            )}
                            choices={[
                                {
                                    value: "25%",
                                    label: __(
                                        "25%",
                                        "premium-blocks-for-gutenberg"
                                    ),
                                },
                                {
                                    value: "33%",
                                    label: __(
                                        "33%",
                                        "premium-blocks-for-gutenberg"
                                    ),
                                },
                                {
                                    value: "50%",
                                    label: __(
                                        "50%",
                                        "premium-blocks-for-gutenberg"
                                    ),
                                },
                                {
                                    value: "75%",
                                    label: __(
                                        "75%",
                                        "premium-blocks-for-gutenberg"
                                    ),
                                },
                                {
                                    value: "100%",
                                    label: __(
                                        "100%",
                                        "premium-blocks-for-gutenberg"
                                    ),
                                },
                                {
                                    value: "auto",
                                    label: __(
                                        "Auto",
                                        "premium-blocks-for-gutenberg"
                                    ),
                                },
                            ]}
                            value={btnWidth}
                            onChange={(newValue) => {
                                setAttributes({ btnWidth: newValue });
                            }}
                        />
                        <PBGToggleControl
                            label={__("Icon", "premium-blocks-for-gutenberg")}
                            checked={showIcon}
                            onChange={(newValue) =>
                                setAttributes({ showIcon: newValue })
                            }
                        />
                        {showIcon && (
                            <Fragment>
                                <PBGIconPicker
                                    iconTypeSelect={iconTypeSelect}
                                    imageID={imageID}
                                    imageURL={imageURL}
                                    selectedIcon={selectedIcon}
                                    lottieURl={lottieURl}
                                    loop={loop}
                                    reversedir={reversedir}
                                    svgUrl={svgUrl}
                                    name="button"
                                    setAttributes={setAttributes}
                                    iconTypes={iconTypes}
                                    isDeselectable={false}
                                />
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
                                            value: "before",
                                        },
                                        {
                                            label: __(
                                                "After",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                            value: "after",
                                        },
                                    ]}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            iconPosition: newValue,
                                        })
                                    }
                                />
                            </Fragment>
                        )}
                        <PBGLinkControl
                            value={btnLink}
                            onChange={(newLink) =>
                                setAttributes({ btnLink: newLink })
                            }
                            target={btnTarget}
                            onChangeTarget={(newValue) =>
                                setAttributes({ btnTarget: newValue })
                            }
                            follow={btnFollow}
                            onChangeFollow={(newValue) =>
                                setAttributes({ btnFollow: newValue })
                            }
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"style"}>
                    <AdvancedPanel
                        title={
                            showIcon
                                ? __("Button", "premium-blocks-for-gutenberg")
                                : ""
                        }
                        className="premium-panel-body"
                        panelName={"pbg-button-general-style"}
                        initialOpen={showIcon ? false : true}
                    >
                        <PBGTypoControl
                            value={typography}
                            onChange={(newValue) =>
                                setAttributes({ typography: newValue })
                            }
                        />
                        <InsideTabs>
                            <InsideTab
                                tabTitle={__(
                                    "Normal",
                                    "premium-blocks-for-gutenberg"
                                )}
                            >
                                <Fragment>
                                    <PBGColorControl
                                        label={__(
                                            "Text Color",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        colorValue={btnStyles[0].textColor}
                                        onColorChange={(newValue) =>
                                            saveBtnStyles({
                                                textColor: newValue,
                                            })
                                        }
                                    />
                                    <PBGBackgroundControl
                                        value={backgroundOptions}
                                        onChange={(value) =>
                                            setAttributes({
                                                backgroundOptions: value,
                                            })
                                        }
                                        backgroundPresets={backgroundPresets}
                                        defaultValue={
                                            metadata.attributes
                                                .backgroundOptions.default
                                        }
                                    />
                                    <PBGShadowControl
                                        value={boxShadow}
                                        boxShadow={true}
                                        onChange={(value) =>
                                            setAttributes({
                                                boxShadow: value,
                                            })
                                        }
                                    />
                                </Fragment>
                            </InsideTab>
                            <InsideTab
                                tabTitle={__(
                                    "Hover",
                                    "premium-blocks-for-gutenberg"
                                )}
                            >
                                <Fragment>
                                    <PBGColorControl
                                        label={__(
                                            "Text Color",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        colorValue={btnStyles[0].textHoverColor}
                                        onColorChange={(newValue) =>
                                            saveBtnStyles({
                                                textHoverColor: newValue,
                                            })
                                        }
                                    />
                                    <PBGBackgroundControl
                                        value={backgroundHoverOptions}
                                        onChange={(value) =>
                                            setAttributes({
                                                backgroundHoverOptions: value,
                                            })
                                        }
                                        defaultValue={
                                            metadata.attributes
                                                .backgroundHoverOptions.default
                                        }
                                    />
                                    {border.borderType &&
                                        border.borderType != "none" && (
                                            <PBGColorControl
                                                label={__(
                                                    "Border Color",
                                                    "premium-blocks-for-gutenberg"
                                                )}
                                                colorValue={
                                                    btnStyles[0]
                                                        .borderHoverColor
                                                }
                                                onColorChange={(newValue) =>
                                                    saveBtnStyles({
                                                        borderHoverColor:
                                                            newValue,
                                                    })
                                                }
                                            />
                                        )}
                                    <PBGShadowControl
                                        value={boxShadowHover}
                                        boxShadow={true}
                                        onChange={(value) =>
                                            setAttributes({
                                                boxShadowHover: value,
                                            })
                                        }
                                    />
                                </Fragment>
                            </InsideTab>
                        </InsideTabs>
                        <PBGShadowControl
                            label={__(
                                "Text Shadow",
                                "premium-blocks-for-gutenberg"
                            )}
                            value={textShadow}
                            onChange={(value) =>
                                setAttributes({ textShadow: value })
                            }
                        />
                        <PBGBorderControl
                            label={__("Border", "premium-blocks-for-gutenberg")}
                            value={border}
                            onChange={(value) =>
                                setAttributes({ border: value })
                            }
                        />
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
                                "premium-blocks-for-gutenberg"
                            )}
                            onChange={(value) =>
                                setAttributes({ padding: value })
                            }
                        />
                    </AdvancedPanel>
                    {showIcon && (
                        <AdvancedPanel
                            title={__("Icon", "premium-blocks-for-gutenberg")}
                            className="premium-panel-body"
                            panelName={"pbg-button-icon-style"}
                        >
                            <PBGIconStyler
                                iconSize={iconSize}
                                iconPadding={iconPadding}
                                iconMargin={iconMargin}
                                iconBorder={iconBorder}
                                borderHoverColor={borderHoverColor}
                                imgWidth={imgWidth}
                                iconTypeSelect={iconTypeSelect}
                                iconBG={iconBG}
                                iconColor={iconColor}
                                iconHoverBG={iconHoverBG}
                                iconHoverColor={iconHoverColor}
                                setAttributes={setAttributes}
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
