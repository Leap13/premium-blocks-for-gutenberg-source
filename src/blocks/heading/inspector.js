/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { Fragment, memo } from "@wordpress/element";
import { InspectorControls } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    Icons,
    AdvancedPanel,
    PBGTypoControl,
    PBGSelectControl,
    PBGToggleControl,
    PBGIconPicker,
    PBGIconStyler,
    PBGRadioControl,
    PBGResponsiveRadioControl,
    PBGRangeControl,
    PBGResponsiveRangeControl,
    PBGLinkControl,
    PBGTextControl,
    PBGColorControl,
    PBGShadowControl,
    PBGBorderControl,
    PBGSpacingControl,
    PBGPresetsControl,
    PBGBackgroundControl,
} from "@pbg/components";
import { filterEmptyAttributes } from "@pbg/helpers";
import metadata from "../../../blocks-config/heading/block.json";
import headingPresets from "./presets";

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

const ALIGNMENTS = [
    {
        value: "left",
        label: __("Left", "premium-blocks-for-gutenberg"),
        icon: Icons.alignLeft,
    },
    {
        value: "center",
        label: __("Center", "premium-blocks-for-gutenberg"),
        icon: Icons.alignCenter,
    },
    {
        value: "right",
        label: __("Right", "premium-blocks-for-gutenberg"),
        icon: Icons.alignRight,
    },
];

const HEADING_TAGS = [
    {
        value: "h1",
        label: __("H1", "premium-blocks-for-gutenberg"),
    },
    {
        value: "h2",
        label: __("H2", "premium-blocks-for-gutenberg"),
    },
    {
        value: "h3",
        label: __("H3", "premium-blocks-for-gutenberg"),
    },
    {
        value: "h4",
        label: __("H4", "premium-blocks-for-gutenberg"),
    },
    {
        value: "h5",
        label: __("H5", "premium-blocks-for-gutenberg"),
    },
    {
        value: "h6",
        label: __("H6", "premium-blocks-for-gutenberg"),
    },
    {
        value: "div",
        label: __("Div", "premium-blocks-for-gutenberg"),
    },
];

const POSITION = [
    {
        value: "before",
        label: __("Before", "premium-blocks-for-gutenberg"),
    },
    {
        value: "after",
        label: __("After", "premium-blocks-for-gutenberg"),
    },
    {
        value: "top",
        label: __("Top", "premium-blocks-for-gutenberg"),
    },
];

const STRIPEPOSITION = [
    {
        value: "top",
        label: __("Top", "premium-blocks-for-gutenberg"),
    },
    {
        value: "bottom",
        label: __("Bottom", "premium-blocks-for-gutenberg"),
    },
];

const BLEND = [
    {
        label: __("Normal", "premium-blocks-for-gutenberg"),
        value: "normal",
    },
    {
        label: __("Multiply", "premium-blocks-for-gutenberg"),
        value: "multiply",
    },
    {
        label: __("Screen", "premium-blocks-for-gutenberg"),
        value: "screen",
    },
    {
        label: __("Overlay", "premium-blocks-for-gutenberg"),
        value: "overlay",
    },
    {
        label: __("Darken", "premium-blocks-for-gutenberg"),
        value: "darken",
    },
    {
        label: __("Lighten", "premium-blocks-for-gutenberg"),
        value: "lighten",
    },
    {
        label: __("Color Dodge", "premium-blocks-for-gutenberg"),
        value: "color-dodge",
    },
    {
        label: __("Saturation", "premium-blocks-for-gutenberg"),
        value: "saturation",
    },
    {
        label: __("Color", "premium-blocks-for-gutenberg"),
        value: "color",
    },
    {
        label: __("Luminosity", "premium-blocks-for-gutenberg"),
        value: "luminosity",
    },
];

const TextColorTypes = [
    {
        label: __("Solid Color", "premium-blocks-for-gutenberg"),
        value: "solid",
    },
    {
        label: __("Noise Effect", "premium-blocks-for-gutenberg"),
        value: "noise-effect",
    },
    {
        label: __("Animated Colors", "premium-blocks-for-gutenberg"),
        value: "animated",
    }
];

function Inspector({ attributes, setAttributes }) {
    const {
        align,
        titleTag,
        style,
        iconValue,
        iconTypeSelect,
        lottieURl,
        loop,
        reversedir,
        iconPosition,
        imageURL,
        imageID,
        link,
        url,
        target,
        iconAlign,
        stripePosition,
        strokeStyles,
        titleStyles,
        titleBorder,
        iconBG,
        iconBorder,
        textStyles,
        stripeAlign,
        titleMargin,
        titlePadding,
        iconPadding,
        iconMargin,
        backgroundText,
        BackText,
        textWidth,
        blend,
        zIndex,
        strokeFull,
        iconSize,
        rotateText,
        verticalText,
        horizontalText,
        textBackshadow,
        textTypography,
        stripeBottomSpacing,
        stripeTopSpacing,
        stripeHeight,
        stripeWidth,
        titleTypography,
        titleShadow,
        svgUrl,
        iconHoverColor,
        borderHoverColor,
        iconColor,
        iconHoverBG,
        selectedIcon,
        imgWidth,
        follow,
        clipBackground,
        rotateHeading,
        noiseColor2,
        noiseColor1,
        textColorType
    } = attributes;

    const saveTitleStyles = (value) => {
        const newUpdate = [{ ...titleStyles?.[0], ...value }];

        setAttributes({
            titleStyles: filterEmptyAttributes(newUpdate),
        });
    };

    const saveStrokeStyles = (value) => {
        const newUpdate = [{ ...strokeStyles?.[0], ...value }];

        setAttributes({
            strokeStyles: filterEmptyAttributes(newUpdate),
        });
    };

    return (
        <InspectorControls key={"inspector"}>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-heading-title-layout"}
                    >
                        <PBGPresetsControl
                            label={__("Style", "premium-blocks-for-gutenberg")}
                            setAttributes={setAttributes}
                            presets={headingPresets}
                            presetInputType="dropdown"
                            presetValue={style}
                            onChangePreset={(newPreset) =>
                                setAttributes({ style: newPreset })
                            }
                        />
                        <PBGToggleControl
                            label={__("Icon", "premium-blocks-for-gutenberg")}
                            checked={iconValue}
                            onChange={(value) =>
                                setAttributes({ iconValue: value })
                            }
                        />
                        {iconValue && (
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
                                    name="title"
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
                                    onChange={(newSelect) =>
                                        setAttributes({
                                            iconPosition: newSelect,
                                        })
                                    }
                                    options={POSITION}
                                />
                                {iconPosition === "top" &&
                                    style != "style3" &&
                                    style != "style4" && (
                                        <Fragment>
                                            <PBGResponsiveRadioControl
                                                choices={ALIGNMENTS}
                                                value={iconAlign}
                                                onChange={(aligns) =>
                                                    setAttributes({
                                                        iconAlign: aligns,
                                                    })
                                                }
                                                label={__(
                                                    "Icon Alignment",
                                                    "premium-blocks-for-gutenberg"
                                                )}
                                                showIcons={true}
                                            />
                                        </Fragment>
                                    )}
                            </Fragment>
                        )}
                        {style === "style7" && (
                            <Fragment>
                                <PBGSelectControl
                                    label={__(
                                        "Stripe Position",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={stripePosition}
                                    onChange={(newSelect) =>
                                        setAttributes({
                                            stripePosition: newSelect,
                                        })
                                    }
                                    options={STRIPEPOSITION}
                                />
                                <PBGResponsiveRangeControl
                                    label={__(
                                        "Stripe Width",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={stripeWidth}
                                    units={["px", "em", "%"]}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            stripeWidth: newValue,
                                        })
                                    }
                                    showUnit={true}
                                    min={1}
                                    max={1000}
                                    defaultValue={
                                        metadata.attributes.stripeWidth.default
                                    }
                                />
                                <PBGResponsiveRangeControl
                                    label={__(
                                        "Stripe Height",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={stripeHeight}
                                    units={["px", "em", "%"]}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            stripeHeight: newValue,
                                        })
                                    }
                                    showUnit={true}
                                    min={1}
                                    max={1000}
                                    defaultValue={
                                        metadata.attributes.stripeHeight.default
                                    }
                                />
                                <PBGResponsiveRangeControl
                                    label={__(
                                        "Stripe Top Spacing",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={stripeTopSpacing}
                                    units={["px", "em", "%"]}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            stripeTopSpacing: newValue,
                                        })
                                    }
                                    showUnit={true}
                                    min={1}
                                    max={1000}
                                    defaultValue={
                                        metadata.attributes.stripeTopSpacing
                                            .default
                                    }
                                />
                                <PBGResponsiveRangeControl
                                    label={__(
                                        "Stripe Bottom Spacing",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={stripeBottomSpacing}
                                    units={["px", "em", "%"]}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            stripeBottomSpacing: newValue,
                                        })
                                    }
                                    showUnit={true}
                                    min={1}
                                    max={1000}
                                    defaultValue={
                                        metadata.attributes.stripeBottomSpacing
                                            .default
                                    }
                                />
                                <PBGResponsiveRadioControl
                                    choices={ALIGNMENTS}
                                    value={stripeAlign}
                                    onChange={(alignStripe) =>
                                        setAttributes({
                                            stripeAlign: alignStripe,
                                        })
                                    }
                                    label={__(
                                        "Stripe Alignment",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    showIcons={true}
                                />
                            </Fragment>
                        )}
                        <PBGRadioControl
                            choices={HEADING_TAGS}
                            value={titleTag}
                            onChange={(newValue) =>
                                setAttributes({ titleTag: newValue })
                            }
                            label={__(
                                "Title Tag",
                                "premium-blocks-for-gutenberg"
                            )}
                            isDeselectable={false}
                            isMedium={true}
                        />
                        <PBGResponsiveRadioControl
                            choices={ALIGNMENTS}
                            value={align}
                            onChange={(alignn) =>
                                setAttributes({ align: alignn })
                            }
                            label={__(
                                "Alignment",
                                "premium-blocks-for-gutenberg"
                            )}
                            showIcons={true}
                        />
                        <PBGToggleControl
                            label={__("Link", "premium-blocks-for-gutenberg")}
                            checked={link}
                            onChange={(value) => setAttributes({ link: value })}
                        />
                        <PBGResponsiveRangeControl
                            label={__(
                                "Rotate (degrees)",
                                "premium-blocks-for-gutenberg"
                            )}
                            value={rotateHeading}
                            onChange={(newValue) =>
                                setAttributes({
                                    rotateHeading: newValue,
                                })
                            }
                            min={-180}
                            max={180}
                            step={1}
                            defaultValue={
                                metadata.attributes.rotateHeading.default
                            }
                        />
                        {link && (
                            <PBGLinkControl
                                value={url}
                                onChange={(value) =>
                                    setAttributes({ url: value })
                                }
                                target={target}
                                onChangeTarget={(value) =>
                                    setAttributes({ target: value })
                                }
                                follow={follow}
                                onChangeFollow={(newValue) =>
                                    setAttributes({ follow: newValue })
                                }
                            />
                        )}
                        <PBGToggleControl
                            label={__(
                                "background Text",
                                "premium-blocks-for-gutenberg"
                            )}
                            checked={backgroundText}
                            onChange={(value) =>
                                setAttributes({ backgroundText: value })
                            }
                        />
                        {backgroundText && (
                            <Fragment>
                                <PBGTextControl
                                    label={__(
                                        "Text",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={BackText}
                                    onChange={(value) =>
                                        setAttributes({
                                            BackText: value,
                                        })
                                    }
                                />
                                <PBGSelectControl
                                    label={__(
                                        "Width",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={textWidth}
                                    onChange={(newSelect) =>
                                        setAttributes({
                                            textWidth: newSelect,
                                        })
                                    }
                                    options={[
                                        {
                                            label: __(
                                                "Auto",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                            value: "auto",
                                        },
                                        {
                                            label: __(
                                                "Full Width",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                            value: "100%",
                                        },
                                    ]}
                                />
                            </Fragment>
                        )}
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"style"}>
                    <AdvancedPanel
                        title={
                            iconValue || backgroundText
                                ? __("Title", "premium-blocks-for-gutenberg")
                                : ""
                        }
                        className="premium-panel-body"
                        panelName={"pbg-heading-title-style"}
                        initialOpen={iconValue || backgroundText ? false : true}
                    >
                        {(style === "style8" || style === "style9") && (
                            <Fragment>
                                <PBGRangeControl
                                    label={__(
                                        "Animation Delay",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={titleStyles[0].animateDelay}
                                    onChange={(value) =>
                                        saveTitleStyles({
                                            animateDelay: value,
                                        })
                                    }
                                    defaultValue={2}
                                    min={1}
                                    max={30}
                                    step={0.5}
                                />
                            </Fragment>
                        )}
                        {style === "style8" && (
                            <Fragment>
                                <PBGRangeControl
                                    label={__(
                                        "Animation Duration",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={titleStyles[0].animateduration}
                                    onChange={(value) =>
                                        saveTitleStyles({
                                            animateduration: value,
                                        })
                                    }
                                    defaultValue={1}
                                    step={0.5}
                                />
                            </Fragment>
                        )}
                        <PBGTypoControl
                            value={titleTypography}
                            onChange={(newValue) =>
                                setAttributes({ titleTypography: newValue })
                            }
                        />
                        {style !== "style8" && style !== "style9" && (
                            <>
                                <PBGSelectControl
                                    label={__(
                                        "Text Color Type",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={textColorType}
                                    onChange={(newSelect) =>
                                        setAttributes({
                                            textColorType: newSelect,
                                        })
                                    }
                                    options={TextColorTypes}
                                />
                                {(textColorType == 'solid') && (
                                    <PBGColorControl
                                        label={__(
                                            "Color",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        colorValue={titleStyles[0].titleColor}
                                        onColorChange={(newValue) =>
                                            saveTitleStyles({
                                                titleColor: newValue,
                                            })
                                        }
                                    />
                                )}
                                {textColorType == 'noise-effect' && (
                                    <>
                                        <PBGColorControl
                                            label={__(
                                                "Noise Color #1",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                            colorValue={noiseColor1}
                                            onColorChange={(newValue) =>
                                                setAttributes({
                                                    noiseColor1: newValue,
                                                })
                                            }
                                        />
                                        <PBGColorControl
                                            label={__(
                                                "Noise Color #2",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                            colorValue={noiseColor2}
                                            onColorChange={(newValue) =>
                                                setAttributes({
                                                    noiseColor2: newValue,
                                                })
                                            }
                                        />
                                    </>
                                )}
                                {textColorType !== 'animated' && <PBGBackgroundControl
                                    value={clipBackground}
                                    onChange={(value) => {
                                        setAttributes({
                                            clipBackground:
                                                value,
                                        });
                                    }}
                                    defaultValue={
                                        metadata.attributes
                                            .clipBackground
                                            .default
                                    }
                                />}
                                {textColorType == 'solid' && <>
                                    <PBGToggleControl
                                        label={__(
                                            "Clipped",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        checked={titleStyles?.[0]?.clip}
                                        onChange={(newValue) =>
                                            saveTitleStyles({ clip: newValue })
                                        }
                                    />
                                    {titleStyles?.[0]?.clip && (
                                        <Fragment>
                                            <PBGToggleControl
                                                label={__(
                                                    "Animated",
                                                    "premium-blocks-for-gutenberg"
                                                )}
                                                checked={titleStyles?.[0]?.anim}
                                                onChange={(newValue) => {
                                                    saveTitleStyles({
                                                        anim: newValue
                                                    });
                                                }}
                                            />
                                            <PBGToggleControl
                                                label={__(
                                                    "Stroke",
                                                    "premium-blocks-for-gutenberg"
                                                )}
                                                checked={titleStyles?.[0]?.stroke}
                                                onChange={(newValue) =>
                                                    saveTitleStyles({
                                                        stroke: newValue
                                                    })
                                                }
                                            />
                                        </Fragment>
                                    )}
                                    {titleStyles?.[0]?.stroke && (
                                        <Fragment>
                                            <PBGColorControl
                                                label={__(
                                                    "Stroke Text Color",
                                                    "premium-blocks-for-gutenberg"
                                                )}
                                                colorValue={
                                                    titleStyles?.[0]?.strokeColor
                                                }
                                                onColorChange={(newValue) =>
                                                    saveTitleStyles({
                                                        strokeColor: newValue,
                                                    })
                                                }
                                            />
                                            <PBGColorControl
                                                label={__(
                                                    "Stroke Fill Color",
                                                    "premium-blocks-for-gutenberg"
                                                )}
                                                colorValue={
                                                    titleStyles?.[0]?.strokeFill
                                                }
                                                onColorChange={(newValue) =>
                                                    saveTitleStyles({
                                                        strokeFill: newValue,
                                                    })
                                                }
                                            />
                                        </Fragment>
                                    )}
                                </>
                                }
                            </>
                        )}
                        {(style === "style8" ||
                            style === "style9") && (
                                <PBGColorControl
                                    label={__(
                                        "Color",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    colorValue={titleStyles[0].titleColor}
                                    onColorChange={(newValue) =>
                                        saveTitleStyles({
                                            titleColor: newValue,
                                        })
                                    }
                                />
                            )}
                        {style === "style8" && (
                            <PBGColorControl
                                label={__(
                                    "Shiny Color",
                                    "premium-blocks-for-gutenberg"
                                )}
                                colorValue={titleStyles[0].shinyColor}
                                colorDefault={
                                    metadata.attributes.titleStyles.default[0]
                                        .shinyColor
                                }
                                onColorChange={(newValue) =>
                                    saveTitleStyles({
                                        shinyColor: newValue,
                                    })
                                }
                            />
                        )}
                        {style === "style9" && (
                            <PBGColorControl
                                label={__(
                                    "Blur Color",
                                    "premium-blocks-for-gutenberg"
                                )}
                                colorValue={titleStyles[0].blurColor}
                                colorDefault={
                                    metadata.attributes.titleStyles.default[0]
                                        .blurColor
                                }
                                onColorChange={(newValue) =>
                                    saveTitleStyles({ blurColor: newValue })
                                }
                            />
                        )}
                        {(style === "style2" || style === "style3") && (
                            <PBGColorControl
                                label={__(
                                    "Background Color",
                                    "premium-blocks-for-gutenberg"
                                )}
                                colorValue={titleStyles[0].BGColor}
                                colorDefault={
                                    metadata.attributes.titleStyles.default[0]
                                        .BGColor
                                }
                                onColorChange={(newValue) =>
                                    saveTitleStyles({ BGColor: newValue })
                                }
                            />
                        )}
                        {(style === "style5" || style === "style6") && (
                            <PBGColorControl
                                label={__(
                                    "Line Color",
                                    "premium-blocks-for-gutenberg"
                                )}
                                colorValue={titleStyles[0].lineColor}
                                colorDefault={
                                    metadata.attributes.titleStyles.default[0]
                                        .lineColor
                                }
                                onColorChange={(newValue) =>
                                    saveTitleStyles({ lineColor: newValue })
                                }
                            />
                        )}
                        {style === "style6" && (
                            <PBGColorControl
                                label={__(
                                    "Triangle Color",
                                    "premium-blocks-for-gutenberg"
                                )}
                                colorValue={titleStyles[0].triangleColor}
                                colorDefault={
                                    metadata.attributes.titleStyles.default[0]
                                        .triangleColor
                                }
                                onColorChange={(newValue) =>
                                    saveTitleStyles({
                                        triangleColor: newValue,
                                    })
                                }
                            />
                        )}
                        {style === "style7" && (
                            <PBGColorControl
                                label={__(
                                    "Stripe Color",
                                    "premium-blocks-for-gutenberg"
                                )}
                                colorValue={titleStyles[0].stripeColor}
                                colorDefault={
                                    metadata.attributes.titleStyles.default[0]
                                        .stripeColor
                                }
                                onColorChange={(newValue) =>
                                    saveTitleStyles({
                                        stripeColor: newValue,
                                    })
                                }
                            />
                        )}
                        <PBGShadowControl
                            label={__("Shadow", "premium-blocks-for-gutenberg")}
                            value={titleShadow}
                            onChange={(value) =>
                                setAttributes({ titleShadow: value })
                            }
                        />
                        {style === "style9" && (
                            <PBGRangeControl
                                label={__(
                                    "Blur Shadow Value (PX)",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={titleStyles[0].blurShadow}
                                onChange={(value) =>
                                    saveTitleStyles({ blurShadow: value })
                                }
                                defaultValue={120}
                                min={10}
                                max={500}
                                step={10}
                            />
                        )}
                        {style !== "style7" &&
                            style !== "style8" &&
                            style !== "style9" && (
                                <Fragment>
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
                                </Fragment>
                            )}
                        <PBGSpacingControl
                            value={titleMargin}
                            responsive={true}
                            showUnits={true}
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            onChange={(value) =>
                                setAttributes({ titleMargin: value })
                            }
                        />
                        <PBGSpacingControl
                            value={titlePadding}
                            responsive={true}
                            showUnits={true}
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg"
                            )}
                            onChange={(value) =>
                                setAttributes({ titlePadding: value })
                            }
                        />
                    </AdvancedPanel>
                    {iconValue && (
                        <AdvancedPanel
                            title={__("Icon", "premium-blocks-for-gutenberg")}
                            className="premium-panel-body"
                            panelName={"pbg-heading-icon-style"}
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
                    {backgroundText && (
                        <AdvancedPanel
                            title={__(
                                "Background Text",
                                "premium-blocks-for-gutenberg"
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-heading-background-text-style"}
                        >
                            <PBGTypoControl
                                value={textTypography}
                                onChange={(newValue) =>
                                    setAttributes({
                                        textTypography: newValue,
                                    })
                                }
                            />
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Horizontal Offset",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={horizontalText}
                                onChange={(newValue) =>
                                    setAttributes({
                                        horizontalText: newValue,
                                    })
                                }
                                units={["px", "em", "%"]}
                                showUnit={true}
                                min={-500}
                                max={500}
                                defaultValue={
                                    metadata.attributes.horizontalText.default
                                }
                            />
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Vertical Offset",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={verticalText}
                                onChange={(newValue) =>
                                    setAttributes({
                                        verticalText: newValue,
                                    })
                                }
                                units={["px", "em", "%"]}
                                showUnit={true}
                                min={-500}
                                max={500}
                                step={1}
                                defaultValue={
                                    metadata.attributes.verticalText.default
                                }
                            />
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Rotate (degrees)",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={rotateText}
                                onChange={(newValue) =>
                                    setAttributes({
                                        rotateText: newValue,
                                    })
                                }
                                min={-180}
                                max={180}
                                step={1}
                                defaultValue={
                                    metadata.attributes.rotateText.default
                                }
                            />
                            <PBGColorControl
                                label={__(
                                    "Color",
                                    "premium-blocks-for-gutenberg"
                                )}
                                colorValue={textStyles[0].textBackColor}
                                onColorChange={(newValue) =>
                                    setAttributes({
                                        textStyles: [
                                            {
                                                textBackColor: newValue,
                                            },
                                        ],
                                    })
                                }
                            />
                            <PBGShadowControl
                                label={__(
                                    "Text Shadow",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={textBackshadow}
                                onChange={(value) =>
                                    setAttributes({ textBackshadow: value })
                                }
                            />
                            <PBGToggleControl
                                label={__(
                                    "Stroke",
                                    "premium-blocks-for-gutenberg"
                                )}
                                checked={strokeStyles[0].stroke}
                                onChange={(newValue) =>
                                    saveStrokeStyles({ stroke: newValue })
                                }
                            />
                            {strokeStyles[0].stroke && (
                                <Fragment>
                                    <PBGColorControl
                                        label={__(
                                            "Stroke Color",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        colorValue={strokeStyles[0].strokeColor}
                                        onColorChange={(newValue) =>
                                            saveStrokeStyles({
                                                strokeColor: newValue,
                                            })
                                        }
                                    />
                                    <PBGResponsiveRangeControl
                                        label={__(
                                            "Stroke Full Width (PX)",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={strokeFull}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                strokeFull: newValue,
                                            })
                                        }
                                        min={0}
                                        max={100}
                                        step={1}
                                        defaultValue={
                                            metadata.attributes.strokeFull
                                                .default
                                        }
                                    />
                                </Fragment>
                            )}
                            <PBGSelectControl
                                label={__(
                                    "Blend Mode",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={blend}
                                onChange={(newSelect) =>
                                    setAttributes({ blend: newSelect })
                                }
                                options={BLEND}
                            />
                            <PBGRangeControl
                                label={__(
                                    "Z-index",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={zIndex}
                                onChange={(value) =>
                                    setAttributes({ zIndex: value })
                                }
                                min={-100}
                                max={100}
                            />
                        </AdvancedPanel>
                    )}
                </InspectorTab>
                <InspectorTab key={"advance"} />
            </InspectorTabs>
        </InspectorControls>
    );
}

export default memo(Inspector);
