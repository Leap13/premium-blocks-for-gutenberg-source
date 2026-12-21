/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { ExternalLink } from "@wordpress/components";
import { useEffect, Fragment, memo } from "@wordpress/element";
import { InspectorControls } from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import {
    alignIcons as icons,
    InspectorTabs,
    InspectorTab,
    Icons,
    InsideTabs,
    InsideTab,
    PremiumMediaUpload,
    AdvancedPanel,
    PBGSelectControl,
    PBGTextControl,
    PBGToggleControl,
    PBGRadioControl,
    PBGResponsiveRadioControl,
    PBGAdvancedSelectControl,
    PBGRangeControl,
    PBGResponsiveRangeControl,
    PBGSpacingControl,
    PBGBorderControl,
    PBGColorControl,
    PBGBackgroundControl,
    PBGTypoControl,
    PBGShadowControl,
    PBGPresetsControl,
    PBGIconPicker,
    PBGIconStyler,
} from "@pbg/components";
import { JsonUploadEnabled } from "@pbg/settings";
import { filterEmptyAttributes } from "@pbg/helpers";
import { buttonsPresets } from "./presets";
import metadata from "../../../blocks-config/off-canvas/block.json";

const TRIGGERS = [
    {
        label: __("Button", "premium-blocks-for-gutenberg"),
        value: "button",
    },
    { label: __("Icon", "premium-blocks-for-gutenberg"), value: "icon" },
    { label: __("Image", "premium-blocks-for-gutenberg"), value: "image" },
    { label: __("SVG", "premium-blocks-for-gutenberg"), value: "svg" },
    {
        label: __("Lottie", "premium-blocks-for-gutenberg"),
        value: "lottie",
    },
];

const OFFCANVASTYPES = [
    { label: __("Slide", "premium-blocks-for-gutenberg"), value: "slide" },
    {
        label: __("Corner-Box", "premium-blocks-for-gutenberg"),
        value: "corner",
    },
];

const POSITIONS = [
    {
        label: __("Top", "premium-blocks-for-gutenberg"),
        value: "top",
        icon: Icons.positionTop,
    },
    {
        label: __("Right", "premium-blocks-for-gutenberg"),
        value: "right",
        icon: Icons.positionRight,
    },

    {
        label: __("Bottom", "premium-blocks-for-gutenberg"),
        value: "bottom",
        icon: Icons.positionBottom,
    },
    {
        label: __("Left", "premium-blocks-for-gutenberg"),
        value: "left",
        icon: Icons.positionLeft,
    },
];

const CORNER_POSITIONS = [
    {
        label: __("Top Left", "premium-blocks-for-gutenberg"),
        value: "topleft",
    },
    {
        label: __("Top Right", "premium-blocks-for-gutenberg"),
        value: "topright",
    },
    {
        label: __("Bottom Left", "premium-blocks-for-gutenberg"),
        value: "bottomleft",
    },
    {
        label: __("Bottom Right", "premium-blocks-for-gutenberg"),
        value: "bottomright",
    },
];

const ICON_TYPES = [
    { label: __("Icon", "premium-blocks-for-gutenberg"), value: "icon" },
    { label: __("Image", "premium-blocks-for-gutenberg"), value: "img" },
    { label: __("SVG", "premium-blocks-for-gutenberg"), value: "svg" },
    {
        label: __("Lottie", "premium-blocks-for-gutenberg"),
        value: "lottie",
    },
];

const VERTICAL_ALIGNMENT = [
    {
        label: __("Top", "premium-blocks-for-gutenberg"),
        value: "flex-start",
        icon: icons.vertical_top,
    },
    {
        label: __("Middle", "premium-blocks-for-gutenberg"),
        value: "center",
        icon: icons.vertical_middle,
    },
    {
        label: __("Bottom", "premium-blocks-for-gutenberg"),
        value: "flex-end",
        icon: icons.vertical_bottom,
    },
];

const ENTRANCE_ANIMATIONS = [
    { label: "None", value: "" },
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

const HOVER_EFFECTS = [
    { value: "none", label: __("None", "premium-blocks-for-gutenberg") },
    { value: "slide", label: __("Slide", "premium-blocks-for-gutenberg") },
    {
        value: "shutter",
        label: __("Shutter", "premium-blocks-for-gutenberg"),
    },
    {
        value: "radial",
        label: __("Radial", "premium-blocks-for-gutenberg"),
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

const TRANSITIONS = [
    {
        label: __("Default", "premium-blocks-for-gutenberg"),
        value: "overlay",
    },

    { label: __("Push", "premium-blocks-for-gutenberg"), value: "push" },
];

const CORNERTRANSITIONS = [
    {
        label: __("Slide-In", "premium-blocks-for-gutenberg"),
        value: "slide",
    },
    {
        label: __("Bounce-In", "premium-blocks-for-gutenberg"),
        value: "bounce-in",
    },
];

const Inspector = ({
    attributes,
    setAttributes,
    setIsOffCanvasOpen,
    offCanvasContentRef,
}) => {
    const {
        triggerSettings,
        showIcon,
        iconPosition,
        triggerTypography,
        triggerStyles,
        backgroundPresets,
        triggerBorder,
        triggerBorderH,
        triggerShadow,
        triggerShadowHover,
        triggerTextShadow,
        triggerMargin,
        triggerPadding,
        contentStyles,
        contentBackground,
        contentShadow,
        contentBorder,
        contentPadding,
        contentWidth,
        contentHeight,
        contentVerticalAlign,
        contentEntranceAnimation,
        closeIcon,
        closePosition,
        closeStyles,
        closeSize,
        closeBorder,
        closeMargin,
        closePadding,
        closeBorderHC,
        closeOnESC,
        closeOnClickOutside,
        align,
        loop,
        imageID,
        imageURL,
        imgWidth,
        iconTypeSelect,
        selectedIcon,
        iconSize,
        iconBorder,
        borderHoverColor,
        iconMargin,
        iconPadding,
        iconBG,
        iconHoverBG,
        iconColor,
        iconHoverColor,
        lottieURl,
        reversedir,
        svgUrl,
        effect,
        effectDir,
    } = attributes;

    const {
        contentAnimation,
        animationDuration,
        animationDelay,
        animationCurve,
    } = contentEntranceAnimation;

    const onChangeHover = (newValue) => {
        setAttributes({ effect: newValue });
        switch (newValue) {
            case "slide":
                setAttributes({ effectDir: "top" });
                break;
            case "shutter":
                setAttributes({ effectDir: "shutouthor" });
                break;
            case "radial":
                setAttributes({ effectDir: "radialin" });
                break;
        }
    };

    const handleAnimationChange = (newVal) => {
        const newValue = { ...contentEntranceAnimation, ...newVal };
        let filteredValue = filterEmptyAttributes(newValue);
        if (!filteredValue.hasOwnProperty("contentAnimation"))
            filteredValue =
                metadata.attributes.contentEntranceAnimation.default;
        setAttributes({
            contentEntranceAnimation: filteredValue,
        });
    };

    const saveTriggerSettings = (value) => {
        const newValue = { ...triggerSettings, ...value };

        setAttributes({ triggerSettings: filterEmptyAttributes(newValue) });
    };

    const saveTriggerStyles = (value) => {
        const newValue = { ...triggerStyles, ...value };

        let filteredValue = filterEmptyAttributes(newValue);

        if (!filteredValue?.triggerBack?.hasOwnProperty("backgroundType"))
            delete filteredValue?.triggerBack;

        if (!filteredValue?.triggerHoverBack?.hasOwnProperty("backgroundType"))
            delete filteredValue?.triggerHoverBack;

        if (!filteredValue || Object.entries(filteredValue).length === 0)
            filteredValue = metadata.attributes.triggerStyles.default;

        setAttributes({ triggerStyles: filteredValue });
    };

    const saveContentStyle = (value) => {
        const newValue = { ...contentStyles, ...value };

        const isOffCanvasOpen = offCanvasContentRef.current
            ? offCanvasContentRef.current.classList.contains("panel-active")
            : false;

        const targetKeys = [
            "offCanvasType",
            "position",
            "cornerPosition",
            "transition",
            "cornerTransition",
        ];

        const hasMatchingKey = Object.keys(value).some((key) =>
            targetKeys.includes(key),
        );

        if (isOffCanvasOpen && hasMatchingKey) {
            setIsOffCanvasOpen(false);
            setTimeout(() => {
                setAttributes({
                    contentStyles: filterEmptyAttributes(newValue),
                });
            }, 500);
        } else {
            setAttributes({
                contentStyles: filterEmptyAttributes(newValue),
            });
        }
    };

    const saveCloseStyles = (value) => {
        const newValue = { ...closeStyles, ...value };

        setAttributes({ closeStyles: filterEmptyAttributes(newValue) });
    };

    useEffect(() => {
        !TRANSITIONS.some(
            (transition) => transition.value === contentStyles.transition,
        )
            ? saveContentStyle({ transition: "overlay" })
            : "";
    }, [contentStyles.position]);

    return (
        <InspectorControls key={"inspector"}>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        title={__(
                            "Trigger Settings",
                            "premium-blocks-for-gutenberg",
                        )}
                        className="premium-panel-body"
                        panelName="pbg-off-canvas-trigger-layout"
                    >
                        <PBGSelectControl
                            label={__(
                                "Trigger Type",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={triggerSettings.trigger}
                            options={TRIGGERS}
                            onChange={(value) =>
                                saveTriggerSettings({ trigger: value })
                            }
                        />
                        {triggerSettings.trigger === "button" && (
                            <Fragment>
                                <PBGPresetsControl
                                    setAttributes={setAttributes}
                                    presets={buttonsPresets}
                                    presetInputType="radioImage"
                                />
                                <PBGTextControl
                                    label={__(
                                        "Button Text",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={triggerSettings.btnText}
                                    onChange={(newValue) =>
                                        saveTriggerSettings({
                                            btnText: newValue,
                                        })
                                    }
                                />
                                <PBGSelectControl
                                    label={__(
                                        "Button Size",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={triggerSettings.btnSize}
                                    options={[
                                        {
                                            label: __(
                                                "Small",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "sm",
                                        },
                                        {
                                            label: __(
                                                "Medium",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "md",
                                        },
                                        {
                                            label: __(
                                                "Large",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "lg",
                                        },
                                        {
                                            label: __(
                                                "Block",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "block",
                                        },
                                    ]}
                                    onChange={(newValue) =>
                                        saveTriggerSettings({
                                            btnSize: newValue,
                                        })
                                    }
                                />
                                <PBGSelectControl
                                    options={HOVER_EFFECTS}
                                    label={__(
                                        "Hover Effect",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={effect}
                                    onChange={onChangeHover}
                                />
                                {"slide" === effect && (
                                    <PBGSelectControl
                                        options={DIRECTION}
                                        label={__(
                                            "Direction",
                                            "premium-blocks-for-gutenberg",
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
                                            "premium-blocks-for-gutenberg",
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
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={effectDir}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                effectDir: newValue,
                                            })
                                        }
                                    />
                                )}
                                <PBGToggleControl
                                    label={__(
                                        "Icon",
                                        "premium-blocks-for-gutenberg",
                                    )}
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
                                            name="off-canvas"
                                            setAttributes={setAttributes}
                                            iconTypes={ICON_TYPES}
                                            isDeselectable={false}
                                        />
                                        <PBGSelectControl
                                            label={__(
                                                "Icon Position",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={iconPosition}
                                            options={[
                                                {
                                                    label: __(
                                                        "Before",
                                                        "premium-blocks-for-gutenberg",
                                                    ),
                                                    value: "before",
                                                },
                                                {
                                                    label: __(
                                                        "After",
                                                        "premium-blocks-for-gutenberg",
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
                            </Fragment>
                        )}
                        {triggerSettings.trigger === "icon" && (
                            <PBGIconPicker
                                iconTypeSelect={"icon"}
                                selectedIcon={selectedIcon}
                                name="off-canvas-trigger"
                                setAttributes={setAttributes}
                            />
                        )}
                        {triggerSettings.trigger === "image" && (
                            <Fragment>
                                <PremiumMediaUpload
                                    type="image"
                                    imageID={triggerSettings.triggerImgID}
                                    imageURL={triggerSettings.triggerImgURL}
                                    onSelectMedia={(media) => {
                                        saveTriggerSettings({
                                            triggerImgID: media.id,
                                            triggerImgAlt: media.alt,
                                            triggerImgURL: media.url,
                                            imgTagHeight: media.height,
                                            imgTagWidth: media.width,
                                        });
                                    }}
                                    onRemoveImage={() =>
                                        saveTriggerSettings({
                                            triggerImgID: undefined,
                                            triggerImgAlt: undefined,
                                            triggerImgURL: undefined,
                                            imgTagHeight: undefined,
                                            imgTagWidth: undefined,
                                        })
                                    }
                                />
                            </Fragment>
                        )}
                        {triggerSettings.trigger === "svg" && (
                            <PBGIconPicker
                                iconTypeSelect={"svg"}
                                svgUrl={svgUrl}
                                name="off-canvas-trigger"
                                setAttributes={setAttributes}
                            />
                        )}
                        {triggerSettings.trigger === "lottie" && (
                            <Fragment>
                                {JsonUploadEnabled == 1 ? (
                                    ""
                                ) : (
                                    <p>
                                        {__(
                                            'Make Sure that allow "JSON file Upload " from ',
                                            "premium-blocks-for-gutenberg",
                                        )}{" "}
                                        <ExternalLink
                                            href={
                                                window.PremiumBlocksSettings
                                                    .settingPath
                                            }
                                        >
                                            plugin Settings
                                        </ExternalLink>
                                    </p>
                                )}
                                {lottieURl ? (
                                    <PBGIconPicker
                                        iconTypeSelect={"lottie"}
                                        lottieURl={lottieURl}
                                        loop={loop}
                                        reversedir={reversedir}
                                        name="off-canvas-trigger"
                                        setAttributes={setAttributes}
                                    />
                                ) : (
                                    ""
                                )}
                            </Fragment>
                        )}
                        {(triggerSettings.trigger !== "button" ||
                            triggerSettings.btnSize !== "block") && (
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
                                onChange={(newValue) =>
                                    setAttributes({ align: newValue })
                                }
                                showIcons={true}
                            />
                        )}
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__(
                            "Panel Settings",
                            "premium-blocks-for-gutenberg",
                        )}
                        className="premium-panel-body"
                        panelName="pbg-off-canvas-panel-layout"
                    >
                        <PBGSelectControl
                            label={__(
                                "Panel Type",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={contentStyles.offCanvasType}
                            onChange={(value) => {
                                saveContentStyle(
                                    value === "slide"
                                        ? {
                                              offCanvasType: value,
                                              position: "right",
                                          }
                                        : { offCanvasType: value },
                                );
                            }}
                            options={OFFCANVASTYPES}
                            help={__(
                                "Set how the Off-Canvas panel will visually appear.",
                                "premium-blocks-for-gutenberg",
                            )}
                        />
                        {contentStyles.offCanvasType === "slide" && (
                            <PBGRadioControl
                                choices={POSITIONS}
                                value={contentStyles.position}
                                onChange={(newValue) => {
                                    saveContentStyle({
                                        position: newValue,
                                    });
                                }}
                                label={__(
                                    "Slide From",
                                    "premium-blocks-for-gutenberg",
                                )}
                                showIcons={true}
                                isDeselectable={false}
                            />
                        )}

                        {contentStyles.offCanvasType === "corner" && (
                            <PBGSelectControl
                                options={CORNER_POSITIONS}
                                value={contentStyles.cornerPosition}
                                onChange={(newValue) => {
                                    saveContentStyle({
                                        cornerPosition: newValue,
                                    });
                                }}
                                label={__(
                                    "Appear From",
                                    "premium-blocks-for-gutenberg",
                                )}
                            />
                        )}

                        {contentStyles.position &&
                            contentStyles.offCanvasType === "slide" && (
                                <PBGSelectControl
                                    label={__(
                                        "Slide Effect",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={contentStyles.transition}
                                    onChange={(value) => {
                                        saveContentStyle({
                                            transition: value,
                                        });
                                    }}
                                    help={__(
                                        "Select how you want the Off-Canvas panel to open.",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    options={TRANSITIONS}
                                />
                            )}
                        {contentStyles.cornerPosition &&
                            contentStyles.offCanvasType === "corner" && (
                                <PBGSelectControl
                                    label={__(
                                        "Corner-Box Effect",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={contentStyles.cornerTransition}
                                    onChange={(value) => {
                                        saveContentStyle({
                                            cornerTransition: value,
                                        });
                                    }}
                                    help={__(
                                        "Select how you want the Off-Canvas panel to open.",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    options={CORNERTRANSITIONS}
                                />
                            )}

                        {(contentStyles.position === "top" ||
                            contentStyles.position === "bottom") &&
                            contentStyles.offCanvasType === "slide" && (
                                <PBGResponsiveRangeControl
                                    label={__(
                                        "Panel Height",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={contentHeight}
                                    onChange={(newValue) => {
                                        setAttributes({
                                            contentHeight: newValue,
                                        });
                                    }}
                                    units={["px", "em", "%"]}
                                    showUnit={true}
                                    min={0}
                                    max={window.innerHeight}
                                    defaultValue={
                                        metadata.attributes.contentHeight
                                            .default
                                    }
                                />
                            )}
                        {(contentStyles.position === "right" ||
                            contentStyles.position === "left") &&
                            contentStyles.offCanvasType === "slide" && (
                                <PBGResponsiveRangeControl
                                    label={__(
                                        `Panel Width`,
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={contentWidth}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            contentWidth: newValue,
                                        })
                                    }
                                    showUnit={true}
                                    units={["px", "em", "%"]}
                                    min={0}
                                    max={window.innerWidth}
                                    defaultValue={
                                        metadata.attributes.contentWidth.default
                                    }
                                />
                            )}
                        {contentStyles.offCanvasType === "corner" && (
                            <Fragment>
                                <PBGResponsiveRangeControl
                                    label={__(
                                        `Box Width`,
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={contentWidth}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            contentWidth: newValue,
                                        })
                                    }
                                    showUnit={true}
                                    units={["px", "em", "%"]}
                                    min={0}
                                    max={window.innerWidth}
                                    defaultValue={
                                        metadata.attributes.contentWidth.default
                                    }
                                />
                                <PBGResponsiveRangeControl
                                    label={__(
                                        "Box Height",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={contentHeight}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            contentHeight: newValue,
                                        })
                                    }
                                    showUnit={true}
                                    units={["px", "em", "%"]}
                                    min={0}
                                    max={window.innerHeight}
                                    defaultValue={
                                        metadata.attributes.contentHeight
                                            .default
                                    }
                                />
                            </Fragment>
                        )}

                        <PBGToggleControl
                            label={__(
                                "Show Overlay",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={contentStyles.hasOverlay}
                            onChange={(newValue) =>
                                saveContentStyle({ hasOverlay: newValue })
                            }
                            help={__(
                                "Displays an overlay behind the Off-Canvas Panel when it's open.",
                                "premium-blocks-for-gutenberg",
                            )}
                        />
                        {contentStyles.hasOverlay && (
                            <Fragment>
                                <PBGColorControl
                                    label={__(
                                        "Overlay Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={contentStyles.overlayColor}
                                    onColorChange={(newValue) =>
                                        saveContentStyle({
                                            overlayColor: newValue,
                                        })
                                    }
                                    colorDefault={
                                        metadata.attributes.contentStyles
                                            .default.overlayColor
                                    }
                                />
                                <PBGToggleControl
                                    label={__(
                                        "Change Cursor on Overlay",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    checked={contentStyles.changeOverlayCursor}
                                    onChange={(newValue) =>
                                        saveContentStyle({
                                            changeOverlayCursor: newValue,
                                        })
                                    }
                                    help={__(
                                        "Changes the cursor style when hovering over the overlay.",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                />
                            </Fragment>
                        )}
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__(
                            "Close Settings",
                            "premium-blocks-for-gutenberg",
                        )}
                        className="premium-panel-body"
                        panelName="pbg-off-canvas-close-layout"
                    >
                        <PBGRadioControl
                            label={__(
                                "Select Icon",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={closeIcon}
                            onChange={(newValue) =>
                                setAttributes({ closeIcon: newValue })
                            }
                            choices={[
                                {
                                    label: "Close",
                                    icon: Icons.close,
                                    value: "close",
                                },
                                {
                                    label: "Close Circle",
                                    icon: Icons.closeCircle,
                                    value: "closeCircle",
                                },
                                {
                                    label: "Close Square",
                                    icon: Icons.closeSquare,
                                    value: "closeSquare",
                                },
                                {
                                    label: "None",
                                    icon: Icons.none,
                                    value: "none",
                                },
                            ]}
                            showIcons={true}
                            isDeselectable={false}
                        />
                        {closeIcon !== "none" && (
                            <PBGRadioControl
                                choices={[
                                    {
                                        label: __(
                                            "Left",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                        value: "left",
                                        icon: Icons.arrowLeft2,
                                    },
                                    {
                                        label: __(
                                            "Right",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                        value: "right",
                                        icon: Icons.arrowRight2,
                                    },
                                ]}
                                value={closePosition}
                                onChange={(newValue) =>
                                    setAttributes({
                                        closePosition: newValue,
                                    })
                                }
                                label={__(
                                    "Icon Position",
                                    "premium-blocks-for-gutenberg",
                                )}
                                showIcons={true}
                                isDeselectable={false}
                            />
                        )}

                        <PBGToggleControl
                            label={__(
                                "ESC to Close",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={closeOnESC}
                            onChange={(newValue) =>
                                setAttributes({ closeOnESC: newValue })
                            }
                        />
                        <PBGToggleControl
                            label={__(
                                "Close with a Click",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={closeOnClickOutside}
                            onChange={(newValue) =>
                                setAttributes({ closeOnClickOutside: newValue })
                            }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Content", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName="pbg-off-canvas-content-layout"
                    >
                        <PBGResponsiveRadioControl
                            choices={VERTICAL_ALIGNMENT}
                            value={contentVerticalAlign}
                            onChange={(newValue) =>
                                setAttributes({
                                    contentVerticalAlign: newValue,
                                })
                            }
                            label={__(
                                "Alignment",
                                "premium-blocks-for-gutenberg",
                            )}
                            showIcons={true}
                        />
                        <PBGAdvancedSelectControl
                            label={__(
                                "Entrance Animations",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={contentAnimation}
                            options={ENTRANCE_ANIMATIONS}
                            onChange={(option) =>
                                handleAnimationChange({
                                    contentAnimation: option,
                                })
                            }
                            help={__(
                                "Control how the Off-Canvas Panel's content animates when it opens.",
                                "premium-blocks-for-gutenberg",
                            )}
                            isResponsive={false}
                        />
                        {contentAnimation && (
                            <>
                                <PBGSelectControl
                                    label={__(
                                        "Easing",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={animationCurve}
                                    onChange={(newValue) =>
                                        handleAnimationChange({
                                            animationCurve: newValue,
                                        })
                                    }
                                    options={[
                                        {
                                            value: "ease-in-out",
                                            label: "ease-in-out",
                                        },
                                        { value: "ease", label: "ease" },
                                        { value: "ease-in", label: "ease-in" },
                                        {
                                            value: "ease-out",
                                            label: "ease-out",
                                        },
                                        { value: "linear", label: "linear" },
                                    ]}
                                />
                                <PBGRangeControl
                                    label={__(
                                        "Duration",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={animationDuration}
                                    onChange={(newValue) =>
                                        handleAnimationChange({
                                            animationDuration: newValue,
                                        })
                                    }
                                    defaultValue={1000}
                                    max={10000}
                                    step={1}
                                />
                                <PBGRangeControl
                                    label={__(
                                        "Delay",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={animationDelay}
                                    onChange={(newValue) =>
                                        handleAnimationChange({
                                            animationDelay: newValue,
                                        })
                                    }
                                    max={10000}
                                    step={1}
                                />
                            </>
                        )}
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"style"}>
                    <AdvancedPanel
                        title={__("Trigger", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName="pbg-off-canvas-trigger-style"
                    >
                        {triggerSettings.trigger === "button" && (
                            <PBGTypoControl
                                value={triggerTypography}
                                onChange={(newValue) =>
                                    setAttributes({
                                        triggerTypography: newValue,
                                    })
                                }
                            />
                        )}
                        {triggerSettings.trigger === "button" && (
                            <InsideTabs>
                                <InsideTab
                                    tabTitle={__(
                                        "Normal",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <Fragment>
                                        <PBGColorControl
                                            label={__(
                                                "Color",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            colorValue={triggerStyles.color}
                                            onColorChange={(newValue) =>
                                                saveTriggerStyles({
                                                    color: newValue,
                                                })
                                            }
                                        />
                                        <PBGBackgroundControl
                                            value={triggerStyles.triggerBack}
                                            onChange={(value) =>
                                                saveTriggerStyles({
                                                    triggerBack: value,
                                                })
                                            }
                                            backgroundPresets={
                                                backgroundPresets
                                            }
                                            defaultValue={
                                                metadata.attributes
                                                    .triggerStyles.default
                                                    .triggerBack
                                            }
                                        />
                                        <PBGShadowControl
                                            value={triggerShadow}
                                            onChange={(value) =>
                                                setAttributes({
                                                    triggerShadow: value,
                                                })
                                            }
                                            boxShadow={true}
                                        />
                                    </Fragment>
                                </InsideTab>
                                <InsideTab
                                    tabTitle={__(
                                        "Hover",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <Fragment>
                                        <PBGColorControl
                                            label={__(
                                                "Hover Color",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            colorValue={
                                                triggerStyles.hoverColor
                                            }
                                            onColorChange={(newValue) =>
                                                saveTriggerStyles({
                                                    hoverColor: newValue,
                                                })
                                            }
                                        />
                                        <PBGBackgroundControl
                                            value={
                                                triggerStyles.triggerHoverBack
                                            }
                                            onChange={(value) =>
                                                saveTriggerStyles({
                                                    triggerHoverBack: value,
                                                })
                                            }
                                            defaultValue={
                                                metadata.attributes
                                                    .triggerStyles.default
                                                    .triggerHoverBack
                                            }
                                        />
                                        {triggerBorder?.borderType &&
                                            triggerBorder?.borderType !==
                                                "none" && (
                                                <PBGColorControl
                                                    label={__(
                                                        "Border Color",
                                                        "premium-blocks-for-gutenberg",
                                                    )}
                                                    colorValue={triggerBorderH}
                                                    onColorChange={(newValue) =>
                                                        setAttributes({
                                                            triggerBorderH:
                                                                newValue,
                                                        })
                                                    }
                                                />
                                            )}
                                        <PBGShadowControl
                                            value={triggerShadowHover}
                                            onChange={(value) =>
                                                setAttributes({
                                                    triggerShadowHover: value,
                                                })
                                            }
                                            boxShadow={true}
                                        />
                                    </Fragment>
                                </InsideTab>
                            </InsideTabs>
                        )}
                        {triggerSettings.trigger === "button" && (
                            <Fragment>
                                <PBGShadowControl
                                    label={__(
                                        "Text Shadow",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={triggerTextShadow}
                                    onChange={(value) =>
                                        setAttributes({
                                            triggerTextShadow: value,
                                        })
                                    }
                                />
                                <PBGBorderControl
                                    label={__(
                                        "Border",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={triggerBorder}
                                    onChange={(value) =>
                                        setAttributes({ triggerBorder: value })
                                    }
                                />

                                <PBGSpacingControl
                                    label={__(
                                        "Margin",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={triggerMargin}
                                    onChange={(value) =>
                                        setAttributes({ triggerMargin: value })
                                    }
                                    showUnits={true}
                                    responsive={true}
                                />
                                <PBGSpacingControl
                                    label={__(
                                        "Padding",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={triggerPadding}
                                    onChange={(value) =>
                                        setAttributes({ triggerPadding: value })
                                    }
                                    showUnits={true}
                                    responsive={true}
                                />
                            </Fragment>
                        )}

                        {triggerSettings.trigger === "icon" && (
                            <PBGIconStyler
                                iconSize={iconSize}
                                iconPadding={iconPadding}
                                iconMargin={iconMargin}
                                iconBorder={iconBorder}
                                borderHoverColor={borderHoverColor}
                                iconTypeSelect={"icon"}
                                iconBG={iconBG}
                                iconColor={iconColor}
                                iconHoverBG={iconHoverBG}
                                iconHoverColor={iconHoverColor}
                                setAttributes={setAttributes}
                            />
                        )}

                        {triggerSettings.trigger === "image" && (
                            <Fragment>
                                <PBGResponsiveRangeControl
                                    label={__(
                                        "Width",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={imgWidth}
                                    onChange={(newValue) =>
                                        setAttributes({ imgWidth: newValue })
                                    }
                                    showUnit={true}
                                    units={["px", "em", "%"]}
                                    min={1}
                                    max={800}
                                    defaultValue={
                                        metadata.attributes.imgWidth.default
                                    }
                                />
                                <InsideTabs>
                                    <InsideTab
                                        tabTitle={__(
                                            "Normal",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                    >
                                        <PBGBorderControl
                                            label={__(
                                                "Border",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={triggerBorder}
                                            onChange={(value) =>
                                                setAttributes({
                                                    triggerBorder: value,
                                                })
                                            }
                                        />
                                        <PBGShadowControl
                                            value={triggerShadow}
                                            onChange={(value) =>
                                                setAttributes({
                                                    triggerShadow: value,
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
                                        {triggerBorder?.borderType &&
                                            triggerBorder?.borderType !==
                                                "none" && (
                                                <PBGColorControl
                                                    label={__(
                                                        "Border Color",
                                                        "premium-blocks-for-gutenberg",
                                                    )}
                                                    colorValue={triggerBorderH}
                                                    onColorChange={(newValue) =>
                                                        setAttributes({
                                                            triggerBorderH:
                                                                newValue,
                                                        })
                                                    }
                                                />
                                            )}
                                        <PBGShadowControl
                                            value={triggerShadowHover}
                                            onChange={(value) =>
                                                setAttributes({
                                                    triggerShadowHover: value,
                                                })
                                            }
                                            boxShadow={true}
                                        />
                                    </InsideTab>
                                </InsideTabs>
                                <PBGSpacingControl
                                    label={__(
                                        "Margin",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={triggerMargin}
                                    onChange={(value) =>
                                        setAttributes({ triggerMargin: value })
                                    }
                                    showUnits={true}
                                    responsive={true}
                                />
                                <PBGSpacingControl
                                    label={__(
                                        "Padding",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={triggerPadding}
                                    onChange={(value) =>
                                        setAttributes({ triggerPadding: value })
                                    }
                                    showUnits={true}
                                    responsive={true}
                                />
                            </Fragment>
                        )}

                        {triggerSettings.trigger === "svg" && (
                            <PBGIconStyler
                                iconSize={iconSize}
                                iconPadding={iconPadding}
                                iconMargin={iconMargin}
                                iconBorder={iconBorder}
                                borderHoverColor={borderHoverColor}
                                iconTypeSelect={"svg"}
                                iconBG={iconBG}
                                iconColor={iconColor}
                                iconHoverBG={iconHoverBG}
                                iconHoverColor={iconHoverColor}
                                setAttributes={setAttributes}
                            />
                        )}

                        {triggerSettings.trigger === "lottie" && (
                            <PBGIconStyler
                                iconPadding={iconPadding}
                                iconMargin={iconMargin}
                                iconBorder={iconBorder}
                                borderHoverColor={borderHoverColor}
                                imgWidth={imgWidth}
                                iconTypeSelect={"lottie"}
                                iconBG={iconBG}
                                iconHoverBG={iconHoverBG}
                                setAttributes={setAttributes}
                            />
                        )}
                    </AdvancedPanel>
                    {triggerSettings.trigger === "button" && showIcon && (
                        <AdvancedPanel
                            title={__(
                                "Trigger Icon",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName="pbg-off-canvas-trigger-icon-style"
                        >
                            <PBGRangeControl
                                label={__(
                                    "Icon Spacing",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={triggerSettings.iconSpacing}
                                min={1}
                                max={100}
                                onChange={(newValue) =>
                                    saveTriggerSettings({
                                        iconSpacing: newValue,
                                    })
                                }
                            />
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
                    <AdvancedPanel
                        title={__("Content", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName="pbg-off-canvas-content-style"
                    >
                        <PBGBackgroundControl
                            label={__(
                                "Background Type",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={contentBackground}
                            onChange={(value) =>
                                setAttributes({ contentBackground: value })
                            }
                            defaultValue={
                                metadata.attributes.contentBackground.default
                            }
                        />
                        <PBGShadowControl
                            value={contentShadow}
                            onChange={(value) =>
                                setAttributes({ contentShadow: value })
                            }
                            boxShadow={true}
                        />
                        <PBGBorderControl
                            label={__("Border", "premium-blocks-for-gutenberg")}
                            value={contentBorder}
                            onChange={(value) =>
                                setAttributes({ contentBorder: value })
                            }
                        />
                        <PBGSpacingControl
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={contentPadding}
                            onChange={(value) =>
                                setAttributes({ contentPadding: value })
                            }
                            showUnits={true}
                            responsive={true}
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Close Icon", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName="pbg-off-canvas-close-icon-style"
                    >
                        <PBGResponsiveRangeControl
                            label={__("Size", "premium-blocks-for-gutenberg")}
                            value={closeSize}
                            onChange={(value) =>
                                setAttributes({ closeSize: value })
                            }
                            showUnit={true}
                            units={["px", "em", "%"]}
                            min={1}
                            max={100}
                            defaultValue={metadata.attributes.closeSize.default}
                        />
                        <InsideTabs>
                            <InsideTab
                                tabTitle={__(
                                    "Normal",
                                    "premium-blocks-for-gutenberg",
                                )}
                            >
                                <Fragment>
                                    <PBGColorControl
                                        label={__(
                                            "Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={closeStyles.color}
                                        onColorChange={(newValue) =>
                                            saveCloseStyles({ color: newValue })
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            `Background Color`,
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={closeStyles.backColor}
                                        onColorChange={(newvalue) =>
                                            saveCloseStyles({
                                                backColor: newvalue,
                                            })
                                        }
                                    />
                                </Fragment>
                            </InsideTab>
                            <InsideTab
                                tabTitle={__(
                                    "Hover",
                                    "premium-blocks-for-gutenberg",
                                )}
                            >
                                <Fragment>
                                    <PBGColorControl
                                        label={__(
                                            "Hover Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={closeStyles.hoverColor}
                                        onColorChange={(newValue) =>
                                            saveCloseStyles({
                                                hoverColor: newValue,
                                            })
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            "Background Hover Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={closeStyles.hoverBackColor}
                                        onColorChange={(newvalue) =>
                                            saveCloseStyles({
                                                hoverBackColor: newvalue,
                                            })
                                        }
                                    />
                                    {closeBorder?.borderType &&
                                        closeBorder.borderType !== "none" && (
                                            <PBGColorControl
                                                label={__(
                                                    "Border Color",
                                                    "premium-blocks-for-gutenberg",
                                                )}
                                                colorValue={closeBorderHC}
                                                onColorChange={(newValue) =>
                                                    setAttributes({
                                                        closeBorderHC: newValue,
                                                    })
                                                }
                                            />
                                        )}
                                </Fragment>
                            </InsideTab>
                        </InsideTabs>
                        <PBGBorderControl
                            label={__("Border", "premium-blocks-for-gutenberg")}
                            value={closeBorder}
                            onChange={(value) =>
                                setAttributes({ closeBorder: value })
                            }
                        />
                        <PBGSpacingControl
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            value={closeMargin}
                            onChange={(value) =>
                                setAttributes({ closeMargin: value })
                            }
                            showUnits={true}
                            responsive={true}
                        />
                        <PBGSpacingControl
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={closePadding}
                            onChange={(value) =>
                                setAttributes({ closePadding: value })
                            }
                            showUnits={true}
                            responsive={true}
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"advance"} />
            </InspectorTabs>
        </InspectorControls>
    );
};
export default memo(Inspector);
