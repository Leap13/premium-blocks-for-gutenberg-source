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
    PBGRadioControl,
    PBGResponsiveRadioControl,
    PBGSelectControl,
    PBGToggleControl,
    PBGLinkControl,
    PBGRangeControl,
    PBGColorControl,
    PBGBackgroundControl,
    PBGSpacingControl,
    PBGShadowControl,
    PBGBorderControl,
    PBGResponsiveRangeControl,
} from "@pbg/components";
import { filterEmptyAttributes } from "@pbg/helpers";
import metadata from "../../../blocks-config/dual-heading/block.json";

const DISPLAY = [
    {
        value: "inline",
        label: __("Inline", "premium-blocks-for-gutenberg"),
    },
    {
        value: "block",
        label: __("Block", "premium-blocks-for-gutenberg"),
    },
];

const DUAL_HEADING_TAGS = [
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

function Inspector({ attributes, setAttributes, deviceType }) {
    const {
        align,
        display,
        firstStyles,
        secondStyles,
        link,
        target,
        headingURL,
        firstBorder,
        secondBorder,
        containerBorder,
        firstTypography,
        secondTypography,
        background,
        firstShadow,
        secondShadow,
        firstPadding,
        firstMargin,
        secondPadding,
        secondMargin,
        headingTag,
        margin,
        padding,
        firstBackgroundOptions,
        secondBackgroundOptions,
        firstStrokeColor,
        firstStrokeFill,
        secondStrokeColor,
        secondStrokeFill,
        rotate,
        transform_origin_x,
        transform_origin_y,
        mask_switcher,
        mask_color,
        premium_mask_dir,
        mask_padding,
        follow,
        swapHeadings,
        secondNoiseColor1,
        secondNoiseColor2,
        firstNoiseColor1,
        firstNoiseColor2,
        textColorType,
        textColorTypeSecond
    } = attributes;

    const saveFirstStyle = (value) => {
        const newUpdate = [{ ...firstStyles?.[0], ...value }];

        setAttributes({
            firstStyles: filterEmptyAttributes(newUpdate),
        });
    };

    const saveSecondStyle = (value) => {
        const newUpdate = [{ ...secondStyles?.[0], ...value }];

        setAttributes({
            secondStyles: filterEmptyAttributes(newUpdate),
        });
    };

    const headingPanels = [
        <AdvancedPanel
            title={__(
                `${swapHeadings ? "Second" : "First"} Heading`,
                "premium-blocks-for-gutenberg"
            )}
            className="premium-panel-body"
            panelName={"pbg-first-heading-style"}
            key={"pbg-first-heading-style"}
        >
            <PBGTypoControl
                value={firstTypography}
                onChange={(newValue) =>
                    setAttributes({
                        firstTypography: newValue,
                    })
                }
            />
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
                    label={__("Text Color", "premium-blocks-for-gutenberg")}
                    colorValue={firstStyles?.[0]?.firstColor}
                    onColorChange={(newValue) =>
                        saveFirstStyle({
                            firstColor: newValue,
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
                        colorValue={firstNoiseColor1}
                        onColorChange={(newValue) =>
                            setAttributes({
                                firstNoiseColor1: newValue,
                            })
                        }
                    />
                    <PBGColorControl
                        label={__(
                            "Noise Color #2",
                            "premium-blocks-for-gutenberg"
                        )}
                        colorValue={firstNoiseColor2}
                        onColorChange={(newValue) =>
                            setAttributes({
                                firstNoiseColor2: newValue,
                            })
                        }
                    />
                </>
            )}
            {textColorType !== 'animated' && <PBGBackgroundControl
                value={firstBackgroundOptions}
                onChange={(value) =>
                    setAttributes({
                        firstBackgroundOptions: value,
                    })
                }
                defaultValue={
                    metadata.attributes.firstBackgroundOptions.default
                }
            />}
            {textColorType == 'solid' && <> <PBGToggleControl
                label={__("Clipped", "premium-blocks-for-gutenberg")}
                checked={firstStyles?.[0]?.firstClip}
                onChange={(newValue) => saveFirstStyle({ firstClip: newValue })}
            />
                {firstStyles?.[0]?.firstClip && (
                    <Fragment>
                        <PBGToggleControl
                            label={__(
                                "Animated",
                                "premium-blocks-for-gutenberg"
                            )}
                            checked={firstStyles?.[0]?.firstAnim}
                            onChange={(newValue) =>
                                saveFirstStyle({
                                    firstAnim: newValue
                                })
                            }
                        />
                        <PBGToggleControl
                            label={__("Stroke", "premium-blocks-for-gutenberg")}
                            checked={firstStyles?.[0]?.firstStroke}
                            onChange={(newValue) =>
                                saveFirstStyle({
                                    firstStroke: newValue
                                })
                            }
                        />
                        {firstStyles?.[0]?.firstStroke && (
                            <Fragment>
                                <PBGColorControl
                                    label={__(
                                        "Stroke Text Color",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    colorValue={firstStrokeColor}
                                    onColorChange={(newValue) =>
                                        setAttributes({
                                            firstStrokeColor: newValue,
                                        })
                                    }
                                />
                                <PBGColorControl
                                    label={__(
                                        "Stroke Fill Color",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    colorValue={firstStrokeFill}
                                    onColorChange={(newValue) =>
                                        setAttributes({
                                            firstStrokeFill: newValue,
                                        })
                                    }
                                />
                            </Fragment>
                        )}
                    </Fragment>
                )}
            </>
            }
            <PBGShadowControl
                label={__("Text Shadow", "premium-blocks-for-gutenberg")}
                value={firstShadow}
                onChange={(value) => setAttributes({ firstShadow: value })}
            />
            <PBGBorderControl
                label={__("Border", "premium-blocks-for-gutenberg")}
                value={firstBorder}
                onChange={(value) => setAttributes({ firstBorder: value })}
            />
            <PBGSpacingControl
                value={firstMargin}
                responsive={true}
                showUnits={true}
                label={__("Margin", "premium-blocks-for-gutenberg")}
                onChange={(value) => setAttributes({ firstMargin: value })}
            />
            <PBGSpacingControl
                value={firstPadding}
                responsive={true}
                showUnits={true}
                label={__("Padding", "premium-blocks-for-gutenberg")}
                onChange={(value) => setAttributes({ firstPadding: value })}
            />
        </AdvancedPanel>,
        <AdvancedPanel
            title={__(
                `${swapHeadings ? "First" : "Second"} Heading`,
                "premium-blocks-for-gutenberg"
            )}
            className="premium-panel-body"
            panelName={"pbg-second-heading-style"}
            key={"pbg-second-heading-style"}
        >
            <PBGTypoControl
                value={secondTypography}
                onChange={(newValue) =>
                    setAttributes({
                        secondTypography: newValue,
                    })
                }
            />
            <PBGSelectControl
                label={__(
                    "Text Color Type",
                    "premium-blocks-for-gutenberg"
                )}
                value={textColorTypeSecond}
                onChange={(newSelect) =>
                    setAttributes({
                        textColorTypeSecond: newSelect,
                    })
                }
                options={TextColorTypes}
            />
            {(textColorTypeSecond == 'solid') && <PBGColorControl
                label={__("Text Color", "premium-blocks-for-gutenberg")}
                colorValue={secondStyles?.[0]?.secondColor}
                colorDefault={
                    metadata.attributes.secondStyles.default[0]
                        .secondColor
                }
                onColorChange={(newValue) =>
                    saveSecondStyle({
                        secondColor: newValue,
                    })
                }
            />}
            {textColorTypeSecond == 'noise-effect' && (
                <>
                    <PBGColorControl
                        label={__(
                            "Noise Color #1",
                            "premium-blocks-for-gutenberg"
                        )}
                        colorValue={secondNoiseColor1}
                        onColorChange={(newValue) =>
                            setAttributes({
                                secondNoiseColor1: newValue,
                            })
                        }
                    />
                    <PBGColorControl
                        label={__(
                            "Noise Color #2",
                            "premium-blocks-for-gutenberg"
                        )}
                        colorValue={secondNoiseColor2}
                        onColorChange={(newValue) =>
                            setAttributes({
                                secondNoiseColor2: newValue,
                            })
                        }
                    />
                </>
            )}
            {textColorTypeSecond !== 'animated' && <PBGBackgroundControl
                value={secondBackgroundOptions}
                onChange={(value) =>
                    setAttributes({
                        secondBackgroundOptions: value,
                    })
                }
                defaultValue={
                    metadata.attributes.secondBackgroundOptions.default
                }
            />}
            {textColorTypeSecond == 'solid' && <>
                <PBGToggleControl
                    label={__("Clipped", "premium-blocks-for-gutenberg")}
                    checked={secondStyles?.[0]?.secondClip}
                    onChange={(newValue) =>
                        saveSecondStyle({
                            secondClip: newValue,
                        })
                    }
                />
                {secondStyles?.[0]?.secondClip && (
                    <Fragment>
                        <PBGToggleControl
                            label={__(
                                "Animated",
                                "premium-blocks-for-gutenberg"
                            )}
                            checked={secondStyles?.[0]?.secondAnim}
                            onChange={(newValue) =>
                                saveSecondStyle({
                                    secondAnim: newValue
                                })
                            }
                        />
                        <PBGToggleControl
                            label={__("Stroke", "premium-blocks-for-gutenberg")}
                            checked={secondStyles?.[0]?.secondStroke}
                            onChange={(newValue) =>
                                saveSecondStyle({
                                    secondStroke: newValue
                                })
                            }
                        />
                        {secondStyles?.[0]?.secondStroke && (
                            <Fragment>
                                <PBGColorControl
                                    label={__(
                                        "Stroke Text Color",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    colorValue={secondStrokeColor}
                                    onColorChange={(newValue) =>
                                        setAttributes({
                                            secondStrokeColor: newValue,
                                        })
                                    }
                                />
                                <PBGColorControl
                                    label={__(
                                        "Stroke Fill Color",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    colorValue={secondStrokeFill}
                                    onColorChange={(newValue) =>
                                        setAttributes({
                                            secondStrokeFill: newValue,
                                        })
                                    }
                                />
                            </Fragment>
                        )}
                    </Fragment>
                )}
            </>
            }
            <PBGShadowControl
                label={__("Text Shadow", "premium-blocks-for-gutenberg")}
                value={secondShadow}
                onChange={(value) => setAttributes({ secondShadow: value })}
            />
            <PBGBorderControl
                label={__("Border", "premium-blocks-for-gutenberg")}
                value={secondBorder}
                onChange={(value) => setAttributes({ secondBorder: value })}
            />
            <PBGSpacingControl
                value={secondMargin}
                responsive={true}
                showUnits={true}
                label={__("Margin", "premium-blocks-for-gutenberg")}
                onChange={(value) => setAttributes({ secondMargin: value })}
            />
            <PBGSpacingControl
                value={secondPadding}
                responsive={true}
                showUnits={true}
                label={__("Padding", "premium-blocks-for-gutenberg")}
                onChange={(value) => setAttributes({ secondPadding: value })}
            />
        </AdvancedPanel>,
    ];

    return (
        <InspectorControls key={"inspector"}>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-dual-heading-general"}
                    >
                        <PBGRadioControl
                            choices={DUAL_HEADING_TAGS}
                            value={headingTag}
                            onChange={(newValue) =>
                                setAttributes({ headingTag: newValue })
                            }
                            label={__(
                                "HTML Tag",
                                "premium-blocks-for-gutenberg"
                            )}
                            isDeselectable={false}
                            isMedium={true}
                        />
                        <PBGSelectControl
                            label={__(
                                "Display",
                                "premium-blocks-for-gutenberg"
                            )}
                            value={display}
                            options={DISPLAY}
                            onChange={(value) =>
                                setAttributes({ display: value })
                            }
                        />
                        <PBGToggleControl
                            label={__(
                                "Swap Headings",
                                "premium-blocks-for-gutenberg"
                            )}
                            checked={swapHeadings}
                            onChange={(value) =>
                                setAttributes({ swapHeadings: value })
                            }
                        />
                        <PBGToggleControl
                            label={__("Link", "premium-blocks-for-gutenberg")}
                            checked={link}
                            onChange={(newValue) =>
                                setAttributes({ link: newValue })
                            }
                        />
                        {link && (
                            <PBGLinkControl
                                value={headingURL}
                                onChange={(newLink) =>
                                    setAttributes({ headingURL: newLink })
                                }
                                target={target}
                                onChangeTarget={(newValue) =>
                                    setAttributes({ target: newValue })
                                }
                                follow={follow}
                                onChangeFollow={(newValue) =>
                                    setAttributes({ follow: newValue })
                                }
                            />
                        )}
                        <PBGResponsiveRadioControl
                            choices={ALIGNMENTS}
                            value={align}
                            onChange={(value) =>
                                setAttributes({ align: value })
                            }
                            label={__(
                                "Alignment",
                                "premium-blocks-for-gutenberg"
                            )}
                            showIcons={true}
                        />
                        <PBGResponsiveRangeControl
                            label={__(
                                "Rotation (degrees)",
                                "premium-blocks-for-gutenberg"
                            )}
                            value={rotate}
                            onChange={(value) =>
                                setAttributes({ rotate: value })
                            }
                            min={-180}
                            max={180}
                            defaultValue={metadata.attributes.rotate.default}
                        />
                        {rotate[deviceType] !== "" && (
                            <Fragment>
                                <PBGRadioControl
                                    choices={[
                                        {
                                            value: "left",
                                            label: __(
                                                "Bottom",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                        },
                                        {
                                            value: "center",
                                            label: __(
                                                "Center",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                        },
                                        {
                                            value: "right",
                                            label: __(
                                                "Top",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                        },
                                    ]}
                                    value={transform_origin_x}
                                    onChange={(newEffect) =>
                                        setAttributes({
                                            transform_origin_x: newEffect,
                                        })
                                    }
                                    label={__(
                                        "X Anchor Point",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    isDeselectable={false}
                                    isMedium={true}
                                />

                                <PBGRadioControl
                                    choices={[
                                        {
                                            value: "top",
                                            label: __(
                                                "Left",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                        },
                                        {
                                            value: "center",
                                            label: __(
                                                "Middle",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                        },
                                        {
                                            value: "bottom",
                                            label: __(
                                                "Right",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                        },
                                    ]}
                                    value={transform_origin_y}
                                    onChange={(newEffect) =>
                                        setAttributes({
                                            transform_origin_y: newEffect,
                                        })
                                    }
                                    label={__(
                                        "Y Anchor Point",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    isDeselectable={false}
                                    isMedium={true}
                                />
                            </Fragment>
                        )}
                        <PBGToggleControl
                            label={__(
                                "Minimal Mask Effect",
                                "premium-blocks-for-gutenberg"
                            )}
                            checked={mask_switcher}
                            help={__(
                                "Please note That this effect takes place once the element is in the viewport and in frontend with all controls",
                                "premium-blocks-for-gutenberg"
                            )}
                            onChange={(value) =>
                                setAttributes({ mask_switcher: value })
                            }
                        />
                        {mask_switcher && (
                            <Fragment>
                                <PBGColorControl
                                    label={__(
                                        "Mask Color",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    colorValue={mask_color}
                                    onColorChange={(newValue) =>
                                        setAttributes({
                                            mask_color: newValue,
                                        })
                                    }
                                />
                                <PBGSelectControl
                                    label={__(
                                        "Direction",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    options={[
                                        {
                                            label: __(
                                                "To Right",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                            value: "tr",
                                        },
                                        {
                                            label: __(
                                                "To Left",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                            value: "tl",
                                        },
                                        {
                                            label: __(
                                                "To Top",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                            value: "tt",
                                        },
                                        {
                                            label: __(
                                                "To Bottom",
                                                "premium-blocks-for-gutenberg"
                                            ),
                                            value: "tb",
                                        },
                                    ]}
                                    value={premium_mask_dir}
                                    onChange={(value) =>
                                        setAttributes({
                                            premium_mask_dir: value,
                                        })
                                    }
                                />
                                <PBGSpacingControl
                                    value={mask_padding}
                                    responsive={true}
                                    showUnits={true}
                                    label={__(
                                        "Words Padding",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    onChange={(value) =>
                                        setAttributes({
                                            mask_padding: value,
                                        })
                                    }
                                />
                            </Fragment>
                        )}
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"style"}>
                    {swapHeadings
                        ? [...headingPanels].reverse()
                        : headingPanels}
                    <AdvancedPanel
                        title={__("Container", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-dual-heading-container-style"}
                    >
                        <PBGBackgroundControl
                            value={background}
                            onChange={(value) =>
                                setAttributes({ background: value })
                            }
                            defaultValue={
                                metadata.attributes.background.default
                            }
                        />
                        <PBGBorderControl
                            label={__("Border", "premium-blocks-for-gutenberg")}
                            value={containerBorder}
                            onChange={(value) =>
                                setAttributes({
                                    containerBorder: value,
                                })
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
                </InspectorTab>
                <InspectorTab key={"advance"}></InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
}

export default memo(Inspector);
