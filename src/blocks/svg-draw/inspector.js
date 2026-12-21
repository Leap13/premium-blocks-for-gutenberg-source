/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { memo, Fragment } from "@wordpress/element";
import { InspectorControls } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    Icons,
    AdvancedPanel,
    PBGToggleControl,
    PBGSelectControl,
    PBGResponsiveRadioControl,
    PBGResponsiveRangeControl,
    PBGRangeControl,
    PBGColorControl,
    PBGSpacingControl,
    PBGBorderControl,
    PBGBackgroundControl,
    PBGShadowControl,
    PBGIconPicker,
    PBGLinkControl,
    InsideTab,
    InsideTabs,
} from "@pbg/components";
import { filterEmptyAttributes } from "@pbg/helpers";
import metadata from "../../../blocks-config/svg-draw/block.json";

const iconTypes = [
    {
        label: __("Icon", "premium-blocks-for-gutenberg"),
        value: "icon",
    },
    {
        label: __("SVG", "premium-blocks-for-gutenberg"),
        value: "svg",
    },
];

function Inspector({ attributes, setAttributes }) {
    const {
        selectedIcon,
        iconAlign,
        urlCheck,
        link,
        target,
        iconSize,
        iconPadding,
        iconMargin,
        wrapPadding,
        wrapMargin,
        containerBorder,
        iconBorder,
        containerBackground,
        containerShadow,
        borderHoverColor,
        svgUrl,
        iconTypeSelect,
        iconBG,
        iconColor,
        iconHoverBG,
        iconHoverColor,
        svgDraw,
        follow,
    } = attributes;

    const setSvgDrawAttributes = (newAttributes) => {
        setAttributes({
            svgDraw: filterEmptyAttributes({
                ...svgDraw,
                ...newAttributes,
            }),
        });
    };

    return (
        <InspectorControls key="inspector">
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key="layout">
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName="pbg-svg-draw-icon"
                    >
                        <PBGIconPicker
                            iconTypeSelect={iconTypeSelect}
                            selectedIcon={selectedIcon}
                            svgUrl={svgUrl}
                            name="icon"
                            setAttributes={setAttributes}
                            iconTypes={iconTypes}
                            isDeselectable={false}
                        />
                        <PBGSelectControl
                            label={__(
                                "Animation Trigger",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={svgDraw.action}
                            options={[
                                {
                                    value: "viewport",
                                    label: __(
                                        "On Viewport (Visible)",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                                {
                                    value: "scroll",
                                    label: __(
                                        "On Scroll",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                                {
                                    value: "hover",
                                    label: __(
                                        "On Hover",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                            ]}
                            onChange={(value) =>
                                setSvgDrawAttributes({
                                    action: value,
                                })
                            }
                        />
                        {svgDraw.action === "viewport" && (
                            <Fragment>
                                <PBGSelectControl
                                    label={__(
                                        "Start Position",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={svgDraw.startPosition}
                                    options={[
                                        {
                                            value: "top",
                                            label: __(
                                                "Top of Viewport",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        },
                                        {
                                            value: "center",
                                            label: __(
                                                "Center of Viewport",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        },
                                        {
                                            value: "custom",
                                            label: __(
                                                "Custom Offset",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        },
                                    ]}
                                    onChange={(value) =>
                                        setSvgDrawAttributes({
                                            startPosition: value,
                                        })
                                    }
                                />
                                {svgDraw.startPosition === "custom" && (
                                    <PBGRangeControl
                                        label={__(
                                            "Offset (%)",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={svgDraw.offset}
                                        onChange={(newValue) =>
                                            setSvgDrawAttributes({
                                                offset: newValue,
                                            })
                                        }
                                        defaultValue={
                                            metadata.attributes.svgDraw.default
                                                .offset
                                        }
                                    />
                                )}
                                <PBGToggleControl
                                    label={__(
                                        "Revert on Scroll Out",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    checked={svgDraw.restart}
                                    onChange={(value) =>
                                        setSvgDrawAttributes({
                                            restart: value,
                                        })
                                    }
                                    help={__(
                                        "Reset the animation to initial state when scrolled out of view",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                />
                            </Fragment>
                        )}
                        {svgDraw.action === "scroll" && (
                            <Fragment>
                                <PBGRangeControl
                                    label={__(
                                        "Trigger Offset (%)",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={svgDraw.offset}
                                    onChange={(newValue) =>
                                        setSvgDrawAttributes({
                                            offset: newValue,
                                        })
                                    }
                                    defaultValue={
                                        metadata.attributes.svgDraw.default
                                            .offset
                                    }
                                />
                                <PBGRangeControl
                                    label={__(
                                        "Decrease Draw Speed By",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={svgDraw.restartDelay}
                                    onChange={(newValue) =>
                                        setSvgDrawAttributes({
                                            restartDelay: newValue,
                                        })
                                    }
                                    showUnit={false}
                                    min={0.1}
                                    max={1}
                                    step={0.1}
                                    defaultValue={
                                        metadata.attributes.svgDraw.default
                                            .restartDelay
                                    }
                                />
                            </Fragment>
                        )}
                        {(svgDraw.action === "viewport" ||
                            svgDraw.action === "hover") && (
                            <Fragment>
                                <PBGRangeControl
                                    label={__(
                                        "Animation Speed",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={svgDraw.speed}
                                    onChange={(newValue) =>
                                        setSvgDrawAttributes({
                                            speed: newValue,
                                        })
                                    }
                                    min={1}
                                    max={10}
                                    defaultValue={
                                        metadata.attributes.svgDraw.default
                                            .speed
                                    }
                                />
                                <PBGToggleControl
                                    label={__(
                                        "Loop Animation",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    checked={svgDraw.loop}
                                    onChange={(value) =>
                                        setSvgDrawAttributes({
                                            loop: value,
                                        })
                                    }
                                />
                                {svgDraw.loop && (
                                    <Fragment>
                                        <PBGToggleControl
                                            label={__(
                                                "Yoyo Effect",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            checked={svgDraw.yoyoEffect}
                                            onChange={(value) =>
                                                setSvgDrawAttributes({
                                                    yoyoEffect: value,
                                                })
                                            }
                                        />
                                        <PBGRangeControl
                                            label={__(
                                                "Repeat Delay",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={svgDraw.loopDelay}
                                            onChange={(newValue) =>
                                                setSvgDrawAttributes({
                                                    loopDelay: newValue,
                                                })
                                            }
                                            max={10}
                                            defaultValue={
                                                metadata.attributes.svgDraw
                                                    .default.loopDelay
                                            }
                                        />
                                    </Fragment>
                                )}
                            </Fragment>
                        )}
                        <PBGToggleControl
                            label={__(
                                "Reverse Animation",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={svgDraw.reverse}
                            onChange={(value) =>
                                setSvgDrawAttributes({
                                    reverse: value,
                                })
                            }
                        />
                        {svgDraw.reverse ? (
                            <PBGRangeControl
                                label={__(
                                    "End Point (%)",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={svgDraw.endPoint}
                                onChange={(newValue) =>
                                    setSvgDrawAttributes({
                                        endPoint: newValue,
                                    })
                                }
                                defaultValue={
                                    metadata.attributes.svgDraw.default.endPoint
                                }
                            />
                        ) : (
                            <PBGRangeControl
                                label={__(
                                    "Start Point (%)",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={svgDraw.startPoint}
                                onChange={(newValue) =>
                                    setSvgDrawAttributes({
                                        startPoint: newValue,
                                    })
                                }
                                defaultValue={
                                    metadata.attributes.svgDraw.default
                                        .startPoint
                                }
                            />
                        )}
                        <PBGToggleControl
                            label={__(
                                "Draw All Paths Together",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={svgDraw?.drawAllTogether}
                            onChange={(value) =>
                                setSvgDrawAttributes({
                                    drawAllTogether: value,
                                })
                            }
                        />
                        <PBGToggleControl
                            label={__(
                                "Fill After Draw",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={svgDraw.fillAfterDraw}
                            onChange={(value) =>
                                setSvgDrawAttributes({
                                    fillAfterDraw: value,
                                })
                            }
                        />
                        <PBGResponsiveRangeControl
                            label={__(
                                "Stroke Width",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={svgDraw.strokeWidth}
                            onChange={(newValue) =>
                                setSvgDrawAttributes({
                                    strokeWidth: newValue,
                                })
                            }
                            min={0.1}
                            step={0.1}
                            max={20}
                            defaultValue={
                                metadata.attributes.svgDraw.default.strokeWidth
                            }
                        />
                        <PBGToggleControl
                            label={__("Link", "premium-blocks-for-gutenberg")}
                            checked={urlCheck ?? false}
                            onChange={(newValue) =>
                                setAttributes({ urlCheck: newValue })
                            }
                        />
                        {urlCheck && (
                            <PBGLinkControl
                                value={link}
                                onChange={(newLink) =>
                                    setAttributes({ link: newLink })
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
                            value={iconAlign}
                            onChange={(newValue) =>
                                setAttributes({ iconAlign: newValue })
                            }
                            showIcons={true}
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key="style">
                    <AdvancedPanel
                        title={__("Icon Style", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName="pbg-svg-draw-icon-style"
                    >
                        <PBGResponsiveRangeControl
                            label={__("Size", "premium-blocks-for-gutenberg")}
                            value={iconSize}
                            onChange={(value) =>
                                setAttributes({ iconSize: value })
                            }
                            min={0}
                            max={window.innerWidth / 2}
                            step={1}
                            showUnit={true}
                            units={["px", "em", "rem"]}
                            defaultValue={metadata.attributes.iconSize.default}
                        />
                        <PBGColorControl
                            label={__(
                                "Stroke Color",
                                "premium-blocks-for-gutenberg",
                            )}
                            colorValue={svgDraw.strokeColor}
                            colorDefault={
                                metadata.attributes.svgDraw.default.strokeColor
                            }
                            onColorChange={(val) =>
                                setSvgDrawAttributes({
                                    strokeColor: val,
                                })
                            }
                        />
                        {svgDraw.fillAfterDraw && (
                            <Fragment>
                                <PBGColorControl
                                    label={__(
                                        "After Draw Stroke Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={svgDraw.afterDrawStrokeColor}
                                    onColorChange={(newValue) =>
                                        setSvgDrawAttributes({
                                            afterDrawStrokeColor: newValue,
                                        })
                                    }
                                />
                                <PBGColorControl
                                    label={__(
                                        "After Draw Fill Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={svgDraw.afterDrawFillColor}
                                    onColorChange={(val) =>
                                        setSvgDrawAttributes({
                                            afterDrawFillColor: val,
                                        })
                                    }
                                />
                            </Fragment>
                        )}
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
                                        colorValue={iconColor}
                                        onColorChange={(value) =>
                                            setAttributes({
                                                iconColor: value,
                                            })
                                        }
                                    />
                                    <PBGBackgroundControl
                                        label={__(
                                            "Background",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={iconBG}
                                        onChange={(value) =>
                                            setAttributes({ iconBG: value })
                                        }
                                        defaultValue={
                                            metadata.attributes.iconBG.default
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
                                        colorValue={iconHoverColor}
                                        onColorChange={(value) =>
                                            setAttributes({
                                                iconHoverColor: value,
                                            })
                                        }
                                    />
                                    <PBGBackgroundControl
                                        label={__(
                                            "Background",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={iconHoverBG}
                                        onChange={(value) =>
                                            setAttributes({
                                                iconHoverBG: value,
                                            })
                                        }
                                        defaultValue={
                                            metadata.attributes.iconHoverBG
                                                .default
                                        }
                                    />
                                    {iconBorder?.borderType &&
                                        iconBorder?.borderType != "none" && (
                                            <PBGColorControl
                                                label={__(
                                                    "Border Color",
                                                    "premium-blocks-for-gutenberg",
                                                )}
                                                colorValue={borderHoverColor}
                                                onColorChange={(newValue) =>
                                                    setAttributes({
                                                        borderHoverColor:
                                                            newValue,
                                                    })
                                                }
                                            />
                                        )}
                                </Fragment>
                            </InsideTab>
                        </InsideTabs>
                        <PBGBorderControl
                            label={__("Border", "premium-blocks-for-gutenberg")}
                            value={iconBorder}
                            onChange={(value) =>
                                setAttributes({ iconBorder: value })
                            }
                        />
                        <PBGSpacingControl
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            value={iconMargin}
                            onChange={(value) =>
                                setAttributes({ iconMargin: value })
                            }
                            showUnits={true}
                            responsive={true}
                        />
                        <PBGSpacingControl
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={iconPadding}
                            onChange={(value) =>
                                setAttributes({ iconPadding: value })
                            }
                            showUnits={true}
                            responsive={true}
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__(
                            "Container Style",
                            "premium-blocks-for-gutenberg",
                        )}
                        className="premium-panel-body"
                        panelName="pbg-svg-draw-icon-container"
                    >
                        <PBGBackgroundControl
                            value={containerBackground}
                            onChange={(value) =>
                                setAttributes({
                                    containerBackground: value,
                                })
                            }
                        />
                        <PBGShadowControl
                            label={__(
                                "Box Shadow",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={containerShadow}
                            onChange={(value) =>
                                setAttributes({ containerShadow: value })
                            }
                            boxShadow={true}
                        />
                        <PBGBorderControl
                            label={__("Border", "premium-blocks-for-gutenberg")}
                            value={containerBorder}
                            onChange={(value) =>
                                setAttributes({ containerBorder: value })
                            }
                        />
                        <PBGSpacingControl
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            value={wrapMargin}
                            onChange={(value) =>
                                setAttributes({ wrapMargin: value })
                            }
                            responsive={true}
                            showUnits={true}
                        />
                        <PBGSpacingControl
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={wrapPadding}
                            onChange={(value) =>
                                setAttributes({ wrapPadding: value })
                            }
                            responsive={true}
                            showUnits={true}
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key="advance" />
            </InspectorTabs>
        </InspectorControls>
    );
}

export default memo(Inspector);
