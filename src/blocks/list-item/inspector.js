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
    InsideTabs,
    InsideTab,
    AdvancedPanel,
    PBGIconPicker,
    PBGLinkControl,
    PBGResponsiveRangeControl,
    PBGColorControl,
    PBGToggleControl,
    PBGTextControl,
} from "@pbg/components";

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
        showIcon,
        iconTypeSelect,
        selectedIcon,
        enableLink,
        linkURL,
        openInNewTab,
        imageID,
        imageURL,
        lottieURl,
        loop,
        reversedir,
        svgUrl,
        description,
        follow,
        itemBackgroundColor,
        itemBackgroundHoverColor,
        iconColor,
        iconHoverColor,
        titleColor,
        titleHoverColor,
        descriptionColor,
        descriptionHoverColor,
        parentIconTypeSelect,
        iconSize,
    } = attributes;

    return (
        <InspectorControls>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-list-item-general"}
                    >
                        <PBGTextControl
                            label={__(
                                "Description",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={description}
                            onChange={(value) =>
                                setAttributes({ description: value })
                            }
                            isTextarea={true}
                        />
                        <PBGToggleControl
                            label={__(
                                "Show Bullet",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={showIcon}
                            onChange={(value) =>
                                setAttributes({ showIcon: value })
                            }
                        />
                        {showIcon && (
                            <PBGIconPicker
                                iconTypeSelect={iconTypeSelect}
                                imageID={imageID}
                                imageURL={imageURL}
                                selectedIcon={selectedIcon}
                                lottieURl={lottieURl}
                                loop={loop}
                                reversedir={reversedir}
                                svgUrl={svgUrl}
                                name="list-item"
                                setAttributes={setAttributes}
                                iconTypes={iconTypes}
                            />
                        )}
                        <PBGToggleControl
                            label={__("Link", "premium-blocks-for-gutenberg")}
                            checked={enableLink}
                            onChange={(value) =>
                                setAttributes({ enableLink: value })
                            }
                        />
                        {enableLink && (
                            <PBGLinkControl
                                value={linkURL}
                                onChange={(newLink) =>
                                    setAttributes({ linkURL: newLink })
                                }
                                target={openInNewTab}
                                onChangeTarget={(newValue) =>
                                    setAttributes({
                                        openInNewTab: newValue,
                                    })
                                }
                                follow={follow}
                                onChangeFollow={(newValue) =>
                                    setAttributes({ follow: newValue })
                                }
                            />
                        )}
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"style"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-list-item-style"}
                    >
                        <PBGResponsiveRangeControl
                            label={__(
                                "Icon Size",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={iconSize}
                            onChange={(value) =>
                                setAttributes({ iconSize: value })
                            }
                            min={0}
                            max={200}
                            step={1}
                            showUnit={true}
                            units={["px", "em", "rem"]}
                        />
                        <InsideTabs>
                            <InsideTab
                                tabTitle={__(
                                    "Normal",
                                    "premium-blocks-for-gutenberg",
                                )}
                            >
                                {["icon", "svg"].includes(
                                    parentIconTypeSelect || iconTypeSelect,
                                ) && (
                                    <PBGColorControl
                                        label={__(
                                            "Icon Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={iconColor}
                                        onColorChange={(value) =>
                                            setAttributes({
                                                iconColor: value,
                                            })
                                        }
                                    />
                                )}
                                <PBGColorControl
                                    label={__(
                                        "Title Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={titleColor}
                                    onColorChange={(value) =>
                                        setAttributes({
                                            titleColor: value,
                                        })
                                    }
                                />
                                <PBGColorControl
                                    label={__(
                                        "Description Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={descriptionColor}
                                    onColorChange={(value) =>
                                        setAttributes({
                                            descriptionColor: value,
                                        })
                                    }
                                />
                                <PBGColorControl
                                    label={__(
                                        "Item Background Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={itemBackgroundColor}
                                    onColorChange={(value) =>
                                        setAttributes({
                                            itemBackgroundColor: value,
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
                                {["icon", "svg"].includes(
                                    parentIconTypeSelect || iconTypeSelect,
                                ) && (
                                    <PBGColorControl
                                        label={__(
                                            "Icon Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={iconHoverColor}
                                        onColorChange={(value) =>
                                            setAttributes({
                                                iconHoverColor: value,
                                            })
                                        }
                                    />
                                )}
                                <PBGColorControl
                                    label={__(
                                        "Title Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={titleHoverColor}
                                    onColorChange={(value) =>
                                        setAttributes({
                                            titleHoverColor: value,
                                        })
                                    }
                                />
                                <PBGColorControl
                                    label={__(
                                        "Description Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={descriptionHoverColor}
                                    onColorChange={(value) =>
                                        setAttributes({
                                            descriptionHoverColor: value,
                                        })
                                    }
                                />
                                <PBGColorControl
                                    label={__(
                                        "Item Background Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={itemBackgroundHoverColor}
                                    onColorChange={(value) =>
                                        setAttributes({
                                            itemBackgroundHoverColor: value,
                                        })
                                    }
                                />
                            </InsideTab>
                        </InsideTabs>
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"advance"}></InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
}

export default memo(Inspector);
