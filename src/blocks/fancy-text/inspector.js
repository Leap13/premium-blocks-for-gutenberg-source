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
    PBGResponsiveRadioControl,
    PBGTextControl,
    PBGColorControl,
    PBGShadowControl,
    PBGSpacingControl,
    PBGSortControl,
    PBGRadioControl,
    PBGResponsiveRangeControl,
} from "@pbg/components";
import { filterEmptyAttributes } from "@pbg/helpers";
import metadata from "../../../blocks-config/fancy-text/block.json";

const EFFECT = [
    {
        label: __("Typing", "premium-blocks-for-gutenberg"),
        value: "typing",
    },
    {
        label: __("Clip", "premium-blocks-for-gutenberg"),
        value: "clip",
    },
    {
        label: __("Letter Flow", "premium-blocks-for-gutenberg"),
        value: "letter-flow",
    },
    {
        label: __("Slide", "premium-blocks-for-gutenberg"),
        value: "slide",
    },
    {
        label: __("Zoom", "premium-blocks-for-gutenberg"),
        value: "zoom",
    },
    {
        label: __("Fade", "premium-blocks-for-gutenberg"),
        value: "fade",
    },
    {
        label: __("Bounce", "premium-blocks-for-gutenberg"),
        value: "bounce",
    },
    {
        label: __("Flash", "premium-blocks-for-gutenberg"),
        value: "flash",
    },
];

const FANCY_TEXT_TAGS = [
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
        label: __("DIV", "premium-blocks-for-gutenberg"),
    },
    {
        value: "span",
        label: __("SPAN", "premium-blocks-for-gutenberg"),
    },
    {
        value: "p",
        label: __("P", "premium-blocks-for-gutenberg"),
    },
];

const ANIMATION = [
    {
        value: "highlighted",
        label: __("Highlighted", "premium-blocks-for-gutenberg"),
    },
    {
        value: "text",
        label: __("Text Animation", "premium-blocks-for-gutenberg"),
    },
];

const HighlightedEFFECT = [
    {
        label: __("Circle", "premium-blocks-for-gutenberg"),
        value: "circle",
    },
    {
        label: __("Wavy Zigzag", "premium-blocks-for-gutenberg"),
        value: "wavy",
    },
    {
        label: __("Underline", "premium-blocks-for-gutenberg"),
        value: "underline",
    },
    {
        label: __("Double Line", "premium-blocks-for-gutenberg"),
        value: "doubleLine",
    },
    {
        label: __("Double Underline", "premium-blocks-for-gutenberg"),
        value: "double",
    },
    {
        label: __("Underline Zigzag", "premium-blocks-for-gutenberg"),
        value: "zigzag",
    },
    {
        label: __("Strikethrough", "premium-blocks-for-gutenberg"),
        value: "strike",
    },
    {
        label: __("Cross X", "premium-blocks-for-gutenberg"),
        value: "cross",
    },
    {
        label: __("Diagonal", "premium-blocks-for-gutenberg"),
        value: "diagonal",
    },
];

function Inspector({ attributes, setAttributes }) {
    const {
        prefix,
        suffix,
        repeaterFancyText,
        effect,
        loop,
        cursorShow,
        cursorMark,
        typeSpeed,
        backdelay,
        startdelay,
        backSpeed,
        animationSpeed,
        pauseTime,
        hoverPause,
        fancyStyles,
        PreStyles,
        prefixTypography,
        fancyTextTypography,
        fancyTextShadow,
        fancyContentAlign,
        fancyTextAlign,
        fancyMargin,
        fancyPadding,
        fancyTag,
        animationStyles,
        highlightedText,
        highlightedEffect,
        highlightedAnimationSpeed,
        highlightedAnimationDelay,
        highlightedShapeColor,
        highlightedShapeWidth,
        highlightedShapeHeight,
    } = attributes;

    const renderItemTitles = () => {
        return attributes.repeaterFancyText.map((item) => item.title);
    };

    const renderItemSettings = () => {
        return attributes.repeaterFancyText.map((item, index) => (
            <PBGTextControl
                label={__("Fancy String", "premium-blocks-for-gutenberg")}
                value={item.title}
                onChange={(newText) => onItemChange("title", newText, index)}
            />
        ));
    };

    const onItemChange = (attr, value, index) => {
        const updatedItems = repeaterFancyText.map((item, currIndex) => {
            if (index === currIndex) {
                return { ...item, [attr]: value };
            }
            return item;
        });

        setAttributes({
            repeaterFancyText: updatedItems,
        });
    };

    const removeFancyText = (index) => {
        const updatedItems = repeaterFancyText.filter((_, i) => i !== index);
        setAttributes({ repeaterFancyText: updatedItems });
    };

    const addFancyText = () => {
        setAttributes({
            repeaterFancyText: [
                ...repeaterFancyText,
                {
                    title: __("Title", "premium-blocks-for-gutenberg"),
                    edit: true,
                },
            ],
        });
    };

    const saveFancyStyle = (value) => {
        const newUpdate = [{ ...fancyStyles?.[0], ...value }];

        setAttributes({ fancyStyles: filterEmptyAttributes(newUpdate) });
    };

    const savePrefixStyle = (value) => {
        const newUpdate = [{ ...PreStyles?.[0], ...value }];

        setAttributes({ PreStyles: filterEmptyAttributes(newUpdate) });
    };

    return (
        <InspectorControls key={"inspector"}>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        title={__(
                            "General Settings",
                            "premium-blocks-for-gutenberg"
                        )}
                        className="premium-panel-body"
                        panelName={"pbg-fancy-text-general"}
                    >
                        <PBGSelectControl
                            label={__(
                                "Animation Style",
                                "premium-blocks-for-gutenberg"
                            )}
                            options={ANIMATION}
                            value={animationStyles}
                            onChange={(newValue) =>
                                setAttributes({ animationStyles: newValue })
                            }
                        />
                        <PBGTextControl
                            label={__(
                                "Prefix Text",
                                "premium-blocks-for-gutenberg"
                            )}
                            value={prefix}
                            onChange={(newText) =>
                                setAttributes({ prefix: newText })
                            }
                        />
                        {animationStyles === "text" ? (
                            <PBGSortControl
                                label={__(
                                    "Fancy Strings",
                                    "premium-blocks-for-gutenberg"
                                )}
                                items={repeaterFancyText}
                                itemTitle={renderItemTitles()}
                                itemSettings={renderItemSettings()}
                                onAddItem={addFancyText}
                                onDeleteItem={removeFancyText}
                                onSortEnd={(sorted) =>
                                    setAttributes({
                                        repeaterFancyText: sorted,
                                    })
                                }
                                showDuplicate={false}
                            />
                        ) : (
                            <PBGTextControl
                                label={__(
                                    "Highlighted Text",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={highlightedText}
                                onChange={(newText) =>
                                    setAttributes({ highlightedText: newText })
                                }
                            />
                        )}
                        <PBGTextControl
                            label={__(
                                "Suffix Text",
                                "premium-blocks-for-gutenberg"
                            )}
                            value={suffix}
                            onChange={(newText) =>
                                setAttributes({ suffix: newText })
                            }
                        />
                        <PBGRadioControl
                            choices={FANCY_TEXT_TAGS}
                            value={fancyTag}
                            onChange={(newValue) =>
                                setAttributes({ fancyTag: newValue })
                            }
                            label={__(
                                "HTML Tag",
                                "premium-blocks-for-gutenberg"
                            )}
                            isDeselectable={false}
                            isAdaptiveWidth={true}
                            isMedium={true}
                        />
                        <PBGResponsiveRadioControl
                            label={__(
                                "Align Content",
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
                            value={fancyContentAlign}
                            onChange={(newValue) =>
                                setAttributes({
                                    fancyContentAlign: newValue,
                                })
                            }
                            showIcons={true}
                        />
                    </AdvancedPanel>
                    {animationStyles === "text" && (
                        <AdvancedPanel
                            title={__(
                                "Additional Settings",
                                "premium-blocks-for-gutenberg"
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-fancy-additional-settings"}
                        >
                            <PBGSelectControl
                                label={__(
                                    "Effect",
                                    "premium-blocks-for-gutenberg"
                                )}
                                options={EFFECT}
                                value={effect}
                                onChange={(newValue) =>
                                    setAttributes({ effect: newValue })
                                }
                            />
                            {"typing" === effect ? (
                                <Fragment>
                                    <PBGTextControl
                                        label={__(
                                            "Type Speed",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        type="Number"
                                        value={typeSpeed}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                typeSpeed: parseInt(newValue),
                                            })
                                        }
                                        help={__(
                                            "Set typing effect speed in milliseconds.",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                    />
                                    <PBGTextControl
                                        label={__(
                                            "Backspace Speed",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        type="Number"
                                        value={backSpeed}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                backSpeed: parseInt(newValue),
                                            })
                                        }
                                        help={__(
                                            "Set a speed for backspace effect in milliseconds.",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                    />
                                    <PBGTextControl
                                        label={__(
                                            "Start Delay",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        type="Number"
                                        value={startdelay}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                startdelay: parseInt(newValue),
                                            })
                                        }
                                        help={__(
                                            "If you set it on 5000 milliseconds, the first word/string will appear after 5 seconds.",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                    />
                                    <PBGTextControl
                                        label={__(
                                            "Backspace Delay",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        type="Number"
                                        value={backdelay}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                backdelay: parseInt(newValue),
                                            })
                                        }
                                        help={__(
                                            "If you set it on 5000 milliseconds, the word/string will remain visible for 5 seconds before backspace effect.",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                    />
                                    <PBGToggleControl
                                        label={__(
                                            "Loop",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        checked={loop}
                                        onChange={(newCheck) =>
                                            setAttributes({ loop: newCheck })
                                        }
                                    />
                                    <PBGToggleControl
                                        label={__(
                                            "Show Cursor",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        checked={cursorShow}
                                        onChange={(newCheck) =>
                                            setAttributes({
                                                cursorShow: newCheck,
                                            })
                                        }
                                    />
                                    {cursorShow && (
                                        <PBGTextControl
                                            label={__(
                                                "Cursor Mark",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                            value={cursorMark}
                                            onChange={(newCheck) =>
                                                setAttributes({
                                                    cursorMark: newCheck,
                                                })
                                            }
                                        />
                                    )}
                                </Fragment>
                            ) : (
                                <Fragment>
                                    <PBGTextControl
                                        label={__(
                                            "Animation Speed",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={animationSpeed}
                                        type="Number"
                                        onChange={(newValue) =>
                                            setAttributes({
                                                animationSpeed:
                                                    parseInt(newValue),
                                            })
                                        }
                                        help={__(
                                            "Set a duration value in milliseconds for slide effect.",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                    />
                                    <PBGTextControl
                                        label={__(
                                            "Pause Time",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        value={pauseTime}
                                        type="Number"
                                        onChange={(newValue) =>
                                            setAttributes({
                                                pauseTime: parseInt(newValue),
                                            })
                                        }
                                        help={__(
                                            "How long should the word/string stay visible? Set a value in milliseconds.",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                    />
                                    <PBGToggleControl
                                        label={__(
                                            "Pause on Hover",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                        checked={hoverPause}
                                        onChange={(newCheck) =>
                                            setAttributes({
                                                hoverPause: newCheck,
                                            })
                                        }
                                        help={__(
                                            "If you enabled this option, the slide will be paused when mouseover.",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                    />
                                    <PBGResponsiveRadioControl
                                        label={__(
                                            "Align Content",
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
                                        value={fancyTextAlign}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                fancyTextAlign: newValue,
                                            })
                                        }
                                        showIcons={true}
                                    />
                                </Fragment>
                            )}
                        </AdvancedPanel>
                    )}
                    {animationStyles === "highlighted" && (
                        <AdvancedPanel
                            title={__(
                                "Highlighted Settings",
                                "premium-blocks-for-gutenberg"
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-fancy-highlighted-settings"}
                        >
                            <PBGSelectControl
                                label={__(
                                    "Effect",
                                    "premium-blocks-for-gutenberg"
                                )}
                                options={HighlightedEFFECT}
                                value={highlightedEffect}
                                onChange={(newValue) =>
                                    setAttributes({
                                        highlightedEffect: newValue,
                                    })
                                }
                            />
                            <PBGTextControl
                                label={__(
                                    "Animation Speed (sec)",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={highlightedAnimationSpeed}
                                type="Number"
                                onChange={(newValue) =>
                                    setAttributes({
                                        highlightedAnimationSpeed:
                                            parseInt(newValue),
                                    })
                                }
                            />
                            <PBGTextControl
                                label={__(
                                    "Animation Delay (sec)",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={highlightedAnimationDelay}
                                type="Number"
                                onChange={(newValue) =>
                                    setAttributes({
                                        highlightedAnimationDelay:
                                            parseInt(newValue),
                                    })
                                }
                            />
                        </AdvancedPanel>
                    )}
                </InspectorTab>
                <InspectorTab key={"style"}>
                    <AdvancedPanel
                        title={__(
                            "Fancy Text Style",
                            "premium-blocks-for-gutenberg"
                        )}
                        className="premium-panel-body"
                        panelName={"pbg-fancy-text-style"}
                    >
                        <PBGTypoControl
                            value={fancyTextTypography}
                            onChange={(newValue) =>
                                setAttributes({
                                    fancyTextTypography: newValue,
                                })
                            }
                        />
                        <PBGColorControl
                            label={__("Color", "premium-blocks-for-gutenberg")}
                            colorValue={fancyStyles[0].fancyTextColor}
                            colorDefault={
                                metadata.attributes.fancyStyles.default[0]
                                    .fancyTextColor
                            }
                            onColorChange={(newValue) =>
                                saveFancyStyle({ fancyTextColor: newValue })
                            }
                        />
                        <PBGColorControl
                            label={__(
                                "Background Color",
                                "premium-blocks-for-gutenberg"
                            )}
                            colorValue={fancyStyles[0].fancyTextBGColor}
                            onColorChange={(newvalue) =>
                                saveFancyStyle({
                                    fancyTextBGColor: newvalue,
                                })
                            }
                        />
                        {animationStyles === "text" &&
                            effect == "typing" &&
                            cursorShow && (
                                <PBGColorControl
                                    label={__(
                                        "Cursor Color",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    colorValue={fancyStyles[0].cursorColor}
                                    onColorChange={(newValue) =>
                                        saveFancyStyle({
                                            cursorColor: newValue,
                                        })
                                    }
                                />
                            )}
                        <PBGShadowControl
                            label={__(
                                "Text Shadow",
                                "premium-blocks-for-gutenberg"
                            )}
                            value={fancyTextShadow}
                            onChange={(value) =>
                                setAttributes({ fancyTextShadow: value })
                            }
                        />
                    </AdvancedPanel>
                    {animationStyles === "highlighted" && (
                        <AdvancedPanel
                            title={__("Shape", "premium-blocks-for-gutenberg")}
                            className="premium-panel-body"
                            panelName={"pbg-fancy-highlighted-shape"}
                        >
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Width",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={highlightedShapeWidth}
                                onChange={(newValue) =>
                                    setAttributes({
                                        highlightedShapeWidth: newValue,
                                    })
                                }
                                showUnit={true}
                                units={["px", "em", "rem"]}
                                defaultValue={
                                    metadata.attributes.highlightedShapeWidth
                                        .default
                                }
                                max={20}
                                step={1}
                            />
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Height",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={highlightedShapeHeight}
                                onChange={(newValue) =>
                                    setAttributes({
                                        highlightedShapeHeight: newValue,
                                    })
                                }
                                showUnit={true}
                                units={["px", "em", "rem"]}
                                defaultValue={
                                    metadata.attributes.highlightedShapeHeight
                                        .default
                                }
                                max={200}
                                step={1}
                            />
                            <PBGColorControl
                                label={__(
                                    "Color",
                                    "premium-blocks-for-gutenberg"
                                )}
                                colorValue={highlightedShapeColor}
                                onColorChange={(newValue) =>
                                    setAttributes({
                                        highlightedShapeColor: newValue,
                                    })
                                }
                            />
                        </AdvancedPanel>
                    )}
                    <AdvancedPanel
                        title={__(
                            "Prefix & Suffix Style",
                            "premium-blocks-for-gutenberg"
                        )}
                        className="premium-panel-body"
                        panelName={"pbg-fancy-text-prefix-style"}
                    >
                        <PBGTypoControl
                            value={prefixTypography}
                            onChange={(newValue) =>
                                setAttributes({
                                    prefixTypography: newValue,
                                })
                            }
                        />
                        <PBGColorControl
                            label={__("Color", "premium-blocks-for-gutenberg")}
                            colorValue={PreStyles[0].textColor}
                            onColorChange={(newValue) =>
                                savePrefixStyle({ textColor: newValue })
                            }
                        />
                        <PBGColorControl
                            label={__(
                                `Background Color`,
                                "premium-blocks-for-gutenberg"
                            )}
                            colorValue={PreStyles[0].textBGColor}
                            onColorChange={(newvalue) =>
                                savePrefixStyle({ textBGColor: newvalue })
                            }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Spacing", "premium-blocks-for-gutenberg")}
                        panelName={"pbg-fancy-text-spacing"}
                    >
                        <PBGSpacingControl
                            value={fancyMargin}
                            responsive={true}
                            showUnits={true}
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            onChange={(value) =>
                                setAttributes({ fancyMargin: value })
                            }
                        />
                        <PBGSpacingControl
                            value={fancyPadding}
                            responsive={true}
                            showUnits={true}
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg"
                            )}
                            onChange={(value) =>
                                setAttributes({ fancyPadding: value })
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
