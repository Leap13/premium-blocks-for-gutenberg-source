/**
 * WordPress dependencies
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
    InsideTabs,
    InsideTab,
    AdvancedPanel,
    PBGToggleControl,
    PBGSelectControl,
    PBGRangeControl,
    PBGResponsiveRangeControl,
    PBGResponsiveRadioControl,
    PBGColorControl,
    PBGFiltersControl,
    PBGBorderControl,
    PBGSpacingControl,
    PBGLinkControl,
} from "@pbg/components";
import { filterEmptyAttributes } from "@pbg/helpers";
import metadata from "../../../blocks-config/lottie/block.json";

function Inspector({ attributes, setAttributes }) {
    const {
        loop,
        reverse,
        speed,
        trigger,
        bottom,
        top,
        scrollSpeed,
        rotate,
        lottieAlign,
        link,
        url,
        target,
        render,
        lottieStyles,
        padding,
        margin,
        border,
        filter,
        filterHover,
        size,
        follow,
    } = attributes;

    const handleRemoveLottie = () => {
        setAttributes({
            lottieURl: "",
        });
    };

    const saveLottieStyles = (value) => {
        const newUpdate = [{ ...lottieStyles?.[0], ...value }];

        setAttributes({
            lottieStyles: filterEmptyAttributes(newUpdate),
        });
    };

    return (
        <InspectorControls>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-lottie-general"}
                    >
                        <button
                            className="lottie-remove"
                            onClick={handleRemoveLottie}
                        >
                            {__(
                                "Change Animation",
                                "premium-blocks-for-gutenberg",
                            )}
                        </button>
                        <PBGToggleControl
                            label={__("Loop", "premium-blocks-for-gutenberg")}
                            checked={loop}
                            onChange={(value) => setAttributes({ loop: value })}
                        />
                        <PBGToggleControl
                            label={__(
                                "Reverse",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={reverse}
                            onChange={() =>
                                setAttributes({ reverse: !reverse })
                            }
                        />
                        <PBGRangeControl
                            label={__(
                                "Animation Speed",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={speed}
                            onChange={(newValue) =>
                                setAttributes({
                                    speed:
                                        newValue ??
                                        metadata.attributes.speed.default,
                                })
                            }
                            defaultValue={metadata.attributes.speed.default}
                            min={0.1}
                            max={3}
                            step={0.1}
                        />
                        <PBGResponsiveRangeControl
                            label={__("Size", "premium-blocks-for-gutenberg")}
                            value={size}
                            onChange={(value) => setAttributes({ size: value })}
                            min={0}
                            max={400}
                            showUnit={true}
                            units={["px", "em", "rem"]}
                            defaultValue={metadata.attributes.size.default}
                        />
                        <PBGRangeControl
                            label={__(
                                "Rotate (Degree)",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={rotate}
                            min={-180}
                            max={180}
                            onChange={(newValue) =>
                                setAttributes({
                                    rotate: newValue,
                                })
                            }
                            defaultValue={metadata.attributes.rotate.default}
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
                            value={lottieAlign}
                            onChange={(align) =>
                                setAttributes({ lottieAlign: align })
                            }
                            label={__(
                                "Alignment",
                                "premium-blocks-for-gutenberg",
                            )}
                            showIcons={true}
                        />
                        <PBGSelectControl
                            label={__(
                                "Trigger",
                                "premium-blocks-for-gutenberg",
                            )}
                            options={[
                                {
                                    value: "none",
                                    label: __(
                                        "None",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                                {
                                    value: "hover",
                                    label: __(
                                        "Hover",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                                {
                                    value: "scroll",
                                    label: __(
                                        "Scroll",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                                {
                                    value: "viewport",
                                    label: __(
                                        "Viewport",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                            ]}
                            value={trigger}
                            onChange={(newValue) =>
                                setAttributes({ trigger: newValue })
                            }
                        />
                        {"scroll" === trigger && !reverse && (
                            <Fragment>
                                <PBGRangeControl
                                    label={__(
                                        "Scroll Speed",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={scrollSpeed}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            scrollSpeed:
                                                newValue ??
                                                metadata.attributes.scrollSpeed
                                                    .default,
                                        })
                                    }
                                    defaultValue={
                                        metadata.attributes.scrollSpeed.default
                                    }
                                    min={1}
                                    max={10}
                                    step={0.1}
                                />
                            </Fragment>
                        )}
                        {(trigger === "viewport" || trigger === "scroll") &&
                            !reverse && (
                                <Fragment>
                                    <PBGRangeControl
                                        label={__(
                                            "Bottom",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={bottom}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                bottom:
                                                    newValue ??
                                                    metadata.attributes.bottom
                                                        .default,
                                            })
                                        }
                                        defaultValue={
                                            metadata.attributes.bottom.default
                                        }
                                        min={0}
                                        max={50}
                                    />
                                    <PBGRangeControl
                                        label={__(
                                            "Top",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={top}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                top:
                                                    newValue ??
                                                    metadata.attributes.top
                                                        .default,
                                            })
                                        }
                                        defaultValue={
                                            metadata.attributes.top.default
                                        }
                                        min={50}
                                        max={100}
                                    />
                                </Fragment>
                            )}
                        <PBGToggleControl
                            label={__("Link", "premium-blocks-for-gutenberg")}
                            checked={link}
                            onChange={() => setAttributes({ link: !link })}
                        />
                        {link && (
                            <Fragment>
                                <PBGLinkControl
                                    value={url}
                                    onChange={(newLink) =>
                                        setAttributes({ url: newLink })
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
                            </Fragment>
                        )}
                        <PBGSelectControl
                            label={__(
                                "Render As",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={render}
                            options={[
                                {
                                    label: __(
                                        "SVG",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    value: "svg",
                                },
                                {
                                    label: __(
                                        "Canvas",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    value: "canvas",
                                },
                            ]}
                            help={__(
                                "Set render type to canvas if you're having performance issues on the page. This option works only in the 'Live Preview'.",
                                "premium-blocks-for-gutenberg",
                            )}
                            onChange={(newValue) =>
                                setAttributes({ render: newValue })
                            }
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"style"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-lottie-style"}
                    >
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
                                            "Background Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={
                                            lottieStyles?.[0]?.backColor
                                        }
                                        onColorChange={(newValue) =>
                                            saveLottieStyles({
                                                backColor: newValue,
                                            })
                                        }
                                    />
                                    <PBGFiltersControl
                                        value={filter}
                                        onChange={(value) =>
                                            setAttributes({
                                                filter: value,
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
                                            "Background Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={
                                            lottieStyles?.[0]?.backHColor
                                        }
                                        onColorChange={(newValue) =>
                                            saveLottieStyles({
                                                backHColor: newValue,
                                            })
                                        }
                                    />
                                    <PBGFiltersControl
                                        value={filterHover}
                                        onChange={(value) =>
                                            setAttributes({
                                                filterHover: value,
                                            })
                                        }
                                    />
                                </Fragment>
                            </InsideTab>
                        </InsideTabs>
                        <PBGBorderControl
                            label={__("Border", "premium-blocks-for-gutenberg")}
                            value={border}
                            onChange={(value) =>
                                setAttributes({ border: value })
                            }
                        />
                        <PBGSpacingControl
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={padding}
                            onChange={(value) =>
                                setAttributes({
                                    padding: value,
                                })
                            }
                            showUnits={true}
                            responsive={true}
                        />
                        <PBGSpacingControl
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            value={margin}
                            onChange={(value) =>
                                setAttributes({
                                    margin: value,
                                })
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
}

export default memo(Inspector);
