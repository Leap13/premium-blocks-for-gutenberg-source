/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { ExternalLink } from "@wordpress/components";
import { Fragment, memo } from "@wordpress/element";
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
    PBGTextControl,
    PBGToggleControl,
    PBGAdvancedSelectControl,
    PBGBorderControl,
    PBGSpacingControl,
    PBGColorControl,
    PBGShadowControl,
    PBGBackgroundControl,
    PBGTypoControl,
    PBGResponsiveRadioControl,
    PBGRangeControl,
    PBGResponsiveRangeControl,
    PBGFiltersControl,
    PremiumMediaUpload,
    PBGIconPicker,
    PBGIconStyler,
} from "@pbg/components";
import { JsonUploadEnabled } from "@pbg/settings";
import { filterEmptyAttributes } from "@pbg/helpers";
import metadata from "../../../blocks-config/Modal/block.json";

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

const DURATION = [
    {
        label: __("Fast", "premium-blocks-for-gutenberg"),
        value: "fast",
    },
    {
        label: __("Normal", "premium-blocks-for-gutenberg"),
        value: "normal",
    },
    {
        label: __("Slow", "premium-blocks-for-gutenberg"),
        value: "slow",
    },
];

const ICON_TYPES = [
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

const Inspector = ({ attributes, setAttributes }) => {
    const {
        contentStyles,
        triggerSettings,
        triggerStyles,
        triggerBorder,
        triggerBorderH,
        triggerPadding,
        upperStyles,
        upperBorder,
        upperPadding,
        modalBackground,
        triggerShadow,
        modalBorder,
        modalPadding,
        modalShadow,
        triggerTextShadow,
        triggerTypography,
        imgWidth,
        modalWidth,
        modalHeight,
        iconSize,
        align,
        upperIconWidth,
        triggerFilter,
        triggerHoverFilter,
        containerBackground,
        iconTypeSelect,
        imageID,
        imageURL,
        svgUrl,
        lottieURl,
        loop,
        reversedir,
        iconBG,
        iconHoverBG,
        borderHoverColor,
        iconBorder,
        iconMargin,
        iconPadding,
        imageWidth,
        iconColor,
        iconHoverColor,
        selectedIcon,
        closePosition,
    } = attributes;

    const saveContentStyle = (value) => {
        const newUpdate = [{ ...contentStyles?.[0], ...value }];
        setAttributes({
            contentStyles: filterEmptyAttributes(newUpdate),
        });
    };

    const saveTriggerSettings = (value) => {
        const newUpdate = [{ ...triggerSettings?.[0], ...value }];
        setAttributes({
            triggerSettings: filterEmptyAttributes(newUpdate),
        });
    };

    const saveTriggerStyles = (value) => {
        const newUpdate = [{ ...triggerStyles?.[0], ...value }];
        setAttributes({
            triggerStyles: filterEmptyAttributes(newUpdate),
        });
    };

    const saveUpperStyles = (value) => {
        const newUpdate = [{ ...upperStyles?.[0], ...value }];
        setAttributes({
            upperStyles: filterEmptyAttributes(newUpdate),
        });
    };

    return (
        <InspectorControls key={"inspector"}>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        title={__("Trigger", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-modal-trigger-layout"}
                    >
                        <PBGSelectControl
                            label={__(
                                "Trigger",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={triggerSettings?.[0]?.triggerType}
                            options={[
                                {
                                    label: __(
                                        "Button",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    value: "button",
                                },
                                {
                                    label: __(
                                        "Image",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    value: "image",
                                },
                                {
                                    label: __(
                                        "Text",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    value: "text",
                                },
                                {
                                    label: __(
                                        "Lottie Animation",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    value: "lottie",
                                },
                                {
                                    label: __(
                                        "On Page Load",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    value: "load",
                                },
                            ]}
                            onChange={(value) =>
                                saveTriggerSettings({ triggerType: value })
                            }
                        />
                        {triggerSettings?.[0]?.triggerType === "button" && (
                            <Fragment>
                                <PBGTextControl
                                    label={__(
                                        "Button text",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={triggerSettings?.[0]?.btnText}
                                    onChange={(newValue) =>
                                        saveTriggerSettings({
                                            btnText: newValue,
                                        })
                                    }
                                />
                                <PBGToggleControl
                                    label={__(
                                        "Icon",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    checked={triggerSettings?.[0]?.showIcon}
                                    onChange={(newValue) =>
                                        saveTriggerSettings({
                                            showIcon: newValue,
                                        })
                                    }
                                />
                                {triggerSettings?.[0]?.showIcon && (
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
                                            name="modal"
                                            setAttributes={setAttributes}
                                            iconTypes={ICON_TYPES}
                                            isDeselectable={false}
                                        />
                                        <PBGSelectControl
                                            label={__(
                                                "Icon Position",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={
                                                triggerSettings?.[0]
                                                    ?.iconPosition
                                            }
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
                                                saveTriggerSettings({
                                                    iconPosition: newValue,
                                                })
                                            }
                                        />
                                    </Fragment>
                                )}
                                <PBGSelectControl
                                    label={__(
                                        "Button Size",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={triggerSettings?.[0]?.btnSize}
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
                            </Fragment>
                        )}
                        {triggerSettings?.[0]?.triggerType === "image" && (
                            <Fragment>
                                <PremiumMediaUpload
                                    type="image"
                                    imageID={triggerSettings?.[0]?.triggerImgID}
                                    imageURL={
                                        triggerSettings?.[0]?.triggerImgURL
                                    }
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
                        {triggerSettings?.[0]?.triggerType === "text" && (
                            <PBGTextControl
                                label={__(
                                    "Text",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={triggerSettings?.[0]?.triggerText}
                                onChange={(value) =>
                                    saveTriggerSettings({ triggerText: value })
                                }
                            />
                        )}
                        {triggerSettings?.[0]?.triggerType === "lottie" && (
                            <Fragment>
                                {JsonUploadEnabled == 1 ? (
                                    ""
                                ) : (
                                    <p className={"pbg-help-message"}>
                                        {__(
                                            "Make Sure that 'Allow JSON Uploads' option is enabled from ",
                                            "premium-blocks-for-gutenberg",
                                        )}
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
                                {triggerSettings?.[0]?.lottieTriggerURL && (
                                    <Fragment>
                                        <PBGTextControl
                                            value={
                                                triggerSettings?.[0]
                                                    ?.lottieTriggerURL
                                            }
                                            onChange={(value) =>
                                                saveTriggerSettings({
                                                    lottieTriggerURL: value,
                                                })
                                            }
                                            label={__(
                                                "Lottie Url",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                        />
                                        <PBGToggleControl
                                            label={__(
                                                "Loop",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            checked={
                                                triggerSettings?.[0]
                                                    ?.triggerLoopLottie
                                            }
                                            onChange={(value) =>
                                                saveTriggerSettings({
                                                    triggerLoopLottie: value,
                                                })
                                            }
                                        />
                                        <PBGToggleControl
                                            label={__(
                                                "Reverse",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            checked={
                                                triggerSettings?.[0]
                                                    ?.triggerReverseLottie
                                            }
                                            onChange={(value) =>
                                                saveTriggerSettings({
                                                    triggerReverseLottie: value,
                                                })
                                            }
                                        />
                                        <PBGToggleControl
                                            label={__(
                                                "Only Play on Hover",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            checked={
                                                triggerSettings?.[0]
                                                    ?.triggerPlayLottie
                                            }
                                            onChange={(value) =>
                                                saveTriggerSettings({
                                                    triggerPlayLottie: value,
                                                })
                                            }
                                        />
                                    </Fragment>
                                )}
                            </Fragment>
                        )}
                        {triggerSettings?.[0]?.triggerType === "load" && (
                            <Fragment>
                                <p className={"pbg-info-message"}>
                                    {__(
                                        "The Button will not be displayed in the 'Live Preview'",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                </p>
                                <PBGRangeControl
                                    label={__(
                                        "Delay in Popup Display (Sec)",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={triggerSettings?.[0]?.delayTime}
                                    min={0}
                                    max={20}
                                    onChange={(newValue) =>
                                        saveTriggerSettings({
                                            delayTime: newValue,
                                        })
                                    }
                                    defaultValue={
                                        metadata.attributes.triggerSettings
                                            .default?.[0]?.delayTime
                                    }
                                />
                            </Fragment>
                        )}
                        {triggerSettings?.[0]?.triggerType !== "load" && (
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
                        title={__("Modal", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-modal-content-layout"}
                    >
                        <PBGSelectControl
                            label={__(
                                "Close Button Position",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={closePosition}
                            options={[
                                {
                                    label: __(
                                        "Top Left",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    value: "top-left",
                                },
                                {
                                    label: __(
                                        "Top right",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    value: "top-right",
                                },
                            ]}
                            onChange={(value) =>
                                setAttributes({ closePosition: value })
                            }
                        />
                        <PBGAdvancedSelectControl
                            label={__(
                                "Entrance Animations",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={contentStyles?.[0]?.animationType}
                            options={ENTRANCE_ANIMATIONS}
                            onChange={(option) =>
                                saveContentStyle({
                                    animationType: option,
                                })
                            }
                            help={__(
                                "Control how the Modal animates when it opens.",
                                "premium-blocks-for-gutenberg",
                            )}
                            isResponsive={false}
                        />
                        {contentStyles?.[0]?.animationType && (
                            <PBGSelectControl
                                label={__(
                                    "Animation Duration",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={contentStyles?.[0]?.animationSpeed}
                                options={DURATION}
                                onChange={(value) =>
                                    saveContentStyle({ animationSpeed: value })
                                }
                            />
                        )}
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"style"}>
                    {triggerSettings?.[0]?.triggerType !== "load" && (
                        <AdvancedPanel
                            title={__(
                                "Trigger",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-modal-trigger-style"}
                        >
                            {(triggerSettings?.[0]?.triggerType === "button" ||
                                triggerSettings?.[0]?.triggerType ===
                                    "text") && (
                                <Fragment>
                                    <PBGTypoControl
                                        value={triggerTypography}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                triggerTypography: newValue,
                                            })
                                        }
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
                                                    colorValue={
                                                        triggerStyles?.[0]
                                                            ?.color
                                                    }
                                                    onColorChange={(newValue) =>
                                                        saveTriggerStyles({
                                                            color: newValue,
                                                        })
                                                    }
                                                />
                                                {triggerSettings?.[0]
                                                    ?.triggerType ===
                                                    "button" && (
                                                    <PBGColorControl
                                                        label={__(
                                                            "Background Color",
                                                            "premium-blocks-for-gutenberg",
                                                        )}
                                                        colorValue={
                                                            triggerStyles?.[0]
                                                                ?.triggerBack
                                                        }
                                                        onColorChange={(
                                                            newValue,
                                                        ) =>
                                                            saveTriggerStyles({
                                                                triggerBack:
                                                                    newValue,
                                                            })
                                                        }
                                                    />
                                                )}
                                                <PBGBorderControl
                                                    label={__(
                                                        "Border",
                                                        "premium-blocks-for-gutenberg",
                                                    )}
                                                    value={triggerBorder}
                                                    onChange={(value) =>
                                                        setAttributes({
                                                            triggerBorder:
                                                                value,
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
                                                    colorValue={
                                                        triggerStyles?.[0]
                                                            ?.hoverColor
                                                    }
                                                    onColorChange={(newValue) =>
                                                        saveTriggerStyles({
                                                            hoverColor:
                                                                newValue,
                                                        })
                                                    }
                                                />
                                                {triggerSettings?.[0]
                                                    ?.triggerType ===
                                                    "button" && (
                                                    <PBGColorControl
                                                        label={__(
                                                            "Background Hover Color",
                                                            "premium-blocks-for-gutenberg",
                                                        )}
                                                        colorValue={
                                                            triggerStyles?.[0]
                                                                ?.triggerHoverBack
                                                        }
                                                        onColorChange={(
                                                            newValue,
                                                        ) =>
                                                            saveTriggerStyles({
                                                                triggerHoverBack:
                                                                    newValue,
                                                            })
                                                        }
                                                    />
                                                )}
                                                <PBGBorderControl
                                                    label={__(
                                                        "Border",
                                                        "premium-blocks-for-gutenberg",
                                                    )}
                                                    value={triggerBorderH}
                                                    onChange={(value) =>
                                                        setAttributes({
                                                            triggerBorderH:
                                                                value,
                                                        })
                                                    }
                                                />
                                            </Fragment>
                                        </InsideTab>
                                    </InsideTabs>
                                </Fragment>
                            )}
                            {(triggerSettings?.[0]?.triggerType === "image" ||
                                triggerSettings?.[0]?.triggerType ===
                                    "lottie") && (
                                <PBGResponsiveRangeControl
                                    label={__(
                                        "Width",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={imageWidth}
                                    onChange={(newValue) =>
                                        setAttributes({ imageWidth: newValue })
                                    }
                                    showUnit={true}
                                    units={["px", "em", "%"]}
                                    min={1}
                                    max={800}
                                    defaultValue={
                                        metadata.attributes.imageWidth.default
                                    }
                                />
                            )}
                            {triggerSettings?.[0]?.triggerType === "image" && (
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
                                    </InsideTab>
                                    <InsideTab
                                        tabTitle={__(
                                            "Hover",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                    >
                                        <PBGBorderControl
                                            label={__(
                                                "Border",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={triggerBorderH}
                                            onChange={(value) =>
                                                setAttributes({
                                                    triggerBorderH: value,
                                                })
                                            }
                                        />
                                    </InsideTab>
                                </InsideTabs>
                            )}
                            {triggerSettings?.[0]?.triggerType === "lottie" && (
                                <InsideTabs>
                                    <InsideTab
                                        tabTitle={__(
                                            "Normal",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                    >
                                        <PBGFiltersControl
                                            value={triggerFilter}
                                            onChange={(value) =>
                                                setAttributes({
                                                    triggerFilter: value,
                                                })
                                            }
                                        />
                                    </InsideTab>
                                    <InsideTab
                                        tabTitle={__(
                                            "Hover",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                    >
                                        <PBGFiltersControl
                                            value={triggerHoverFilter}
                                            onChange={(value) =>
                                                setAttributes({
                                                    triggerHoverFilter: value,
                                                })
                                            }
                                        />
                                    </InsideTab>
                                </InsideTabs>
                            )}
                            {(triggerSettings?.[0]?.triggerType === "image" ||
                                triggerSettings?.[0]?.triggerType ===
                                    "button") && (
                                <PBGShadowControl
                                    value={triggerShadow}
                                    onChange={(value) =>
                                        setAttributes({ triggerShadow: value })
                                    }
                                    boxShadow={true}
                                />
                            )}
                            {triggerSettings?.[0]?.triggerType === "text" && (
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
                            )}
                            {["button", "text"].includes(
                                triggerSettings?.[0]?.triggerType,
                            ) && (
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
                            )}
                        </AdvancedPanel>
                    )}
                    {triggerSettings?.[0]?.triggerType === "button" &&
                        triggerSettings?.[0]?.showIcon && (
                            <AdvancedPanel
                                title={__(
                                    "Trigger Icon",
                                    "premium-blocks-for-gutenberg",
                                )}
                                className="premium-panel-body"
                                panelName={"pbg-modal-trigger-icon-style"}
                            >
                                <PBGRangeControl
                                    label={__(
                                        "Icon Spacing",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={triggerSettings?.[0]?.iconSpacing}
                                    onChange={(newValue) =>
                                        saveTriggerSettings({
                                            iconSpacing: newValue,
                                        })
                                    }
                                    defaultValue={
                                        metadata.attributes.triggerSettings
                                            .default?.[0].iconSpacing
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
                        title={__("Modal", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-modal-container-style"}
                    >
                        <PBGResponsiveRangeControl
                            label={__("Width", "premium-blocks-for-gutenberg")}
                            value={modalWidth}
                            onChange={(newValue) =>
                                setAttributes({ modalWidth: newValue })
                            }
                            showUnit={true}
                            units={["px", "vw", "%"]}
                            max={1440}
                            defaultValue={
                                metadata.attributes.modalWidth.default
                            }
                        />
                        <PBGResponsiveRangeControl
                            label={__(
                                "Max Height",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={modalHeight}
                            onChange={(newValue) =>
                                setAttributes({ modalHeight: newValue })
                            }
                            showUnit={true}
                            units={["px", "vh", "%"]}
                            max={960}
                            defaultValue={
                                metadata.attributes.modalHeight.default
                            }
                        />
                        <PBGBackgroundControl
                            label={__(
                                "Modal Background",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={containerBackground}
                            onChange={(value) =>
                                setAttributes({ containerBackground: value })
                            }
                        />
                        <PBGBackgroundControl
                            label={__(
                                "Overlay Background",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={modalBackground}
                            onChange={(value) =>
                                setAttributes({ modalBackground: value })
                            }
                        />
                        <PBGShadowControl
                            value={modalShadow}
                            onChange={(value) =>
                                setAttributes({ modalShadow: value })
                            }
                            boxShadow={true}
                        />
                        <PBGBorderControl
                            label={__("Border", "premium-blocks-for-gutenberg")}
                            value={modalBorder}
                            onChange={(value) =>
                                setAttributes({ modalBorder: value })
                            }
                        />
                        <PBGSpacingControl
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={modalPadding}
                            onChange={(value) =>
                                setAttributes({ modalPadding: value })
                            }
                            showUnits={true}
                            responsive={true}
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__(
                            "Close Button",
                            "premium-blocks-for-gutenberg",
                        )}
                        className="premium-panel-body"
                        panelName={"pbg-modal-upperclose-button-style"}
                    >
                        <PBGResponsiveRangeControl
                            label={__("Size", "premium-blocks-for-gutenberg")}
                            value={upperIconWidth}
                            onChange={(value) =>
                                setAttributes({ upperIconWidth: value })
                            }
                            min={1}
                            max={50}
                            showUnit={true}
                            units={["px", "em", "%"]}
                            defaultValue={
                                metadata.attributes.upperIconWidth.default
                            }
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
                                        colorValue={upperStyles?.[0]?.color}
                                        onColorChange={(newValue) =>
                                            saveUpperStyles({
                                                color: newValue,
                                            })
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            `Background Color`,
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={upperStyles?.[0]?.backColor}
                                        onColorChange={(newvalue) =>
                                            saveUpperStyles({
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
                                        colorValue={
                                            upperStyles?.[0]?.hoverColor
                                        }
                                        onColorChange={(newValue) =>
                                            saveUpperStyles({
                                                hoverColor: newValue,
                                            })
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            "Background Hover Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={
                                            upperStyles?.[0]?.hoverBackColor
                                        }
                                        onColorChange={(newvalue) =>
                                            saveUpperStyles({
                                                hoverBackColor: newvalue,
                                            })
                                        }
                                    />
                                </Fragment>
                            </InsideTab>
                        </InsideTabs>
                        <PBGBorderControl
                            value={upperBorder}
                            onChange={(value) =>
                                setAttributes({ upperBorder: value })
                            }
                        />
                        <PBGSpacingControl
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={upperPadding}
                            onChange={(value) =>
                                setAttributes({ upperPadding: value })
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
};

export default memo(Inspector);
