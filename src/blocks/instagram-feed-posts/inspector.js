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
    InsideTabs,
    InsideTab,
    AdvancedPanel,
    PBGToggleControl,
    PBGSelectControl,
    PBGNumberControl,
    PBGRadioControl,
    PBGBorderControl,
    PBGColorControl,
    PBGBackgroundControl,
    PBGShadowControl,
    PBGSpacingControl,
    PBGTypoControl,
    PBGFiltersControl,
    PBGRangeControl,
    PBGResponsiveRangeControl,
} from "@pbg/components";
import metadata from "../../../blocks-config/instagram-feed-posts/block.json";

const HOVER_EFFECTS = [
    {
        value: "none",
        label: __("None", "premium-blocks-for-gutenberg"),
    },
    {
        value: "zoomin",
        label: __("Zoom In", "premium-blocks-for-gutenberg"),
    },
    {
        value: "zoomout",
        label: __("Zoom Out", "premium-blocks-for-gutenberg"),
    },
    {
        value: "scale",
        label: __("Scale", "premium-blocks-for-gutenberg"),
    },
    {
        value: "gray",
        label: __("Grayscale", "premium-blocks-for-gutenberg"),
    },
    {
        value: "blur",
        label: __("Blur", "premium-blocks-for-gutenberg"),
    },
    {
        value: "sepia",
        label: __("Sepia", "premium-blocks-for-gutenberg"),
    },
    {
        value: "bright",
        label: __("Brightness", "premium-blocks-for-gutenberg"),
    },
    {
        value: "trans",
        label: __("Transform", "premium-blocks-for-gutenberg"),
    },
];

const Inspector = ({ attributes, setAttributes }) => {
    const {
        maxImageNumbers,
        imagesInRow,
        imageEffect,
        columnHeight,
        postsGap,
        openNewTab,
        displayVideoOnClick,
        maxWords,
        autoPlay,
        photoBorder,
        photoHoverBorder,
        photoShadow,
        photoHoverShadow,
        photoFilter,
        photoHoverFilter,
        photoMargin,
        photoPadding,
        photoHoverMargin,
        captionTypography,
        captionColor,
        captionShadow,
        captionPadding,
        containerBackground,
        containerShadow,
        containerMargin,
        containerPadding,
        containerBorder,
        arrowsSize,
        arrowsColor,
        arrowsBackground,
        arrowsHoverColor,
        arrowsHoverBackground,
        arrowsBorderRadius,
        arrowsPadding,
        autoPlayTime,
        arrowsPosition,
        overlayColor,
        clickAction,
        captionStyle,
        layoutStyle,
        lightBoxOverlayColor,
        lightBoxArrowsColor,
        lightBoxArrowsHColor,
        lightBoxArrowsSize,
        lightBoxArrowsPadding,
        lightBoxArrowsBackground,
        lightBoxArrowsHoverBackground,
        lightBoxArrowsBorderRadius,
    } = attributes;

    return (
        <InspectorControls>
            <InspectorTabs tabs={["layout", "style"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        title={__("Post", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-instagram-posts-item"}
                    >
                        <PBGRadioControl
                            label={__(
                                "Click Action",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={clickAction}
                            onChange={(newAction) =>
                                setAttributes({ clickAction: newAction })
                            }
                            choices={[
                                {
                                    value: "none",
                                    label: __(
                                        "None",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                                {
                                    value: "redirection",
                                    label: __(
                                        "Redirection",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                                {
                                    value: "lightBox",
                                    label: __(
                                        "Lightbox",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                            ]}
                            isMedium={true}
                            isDeselectable={false}
                            help={__(
                                "Click behavior works only in the 'Live Preview'.",
                                "premium-blocks-for-gutenberg",
                            )}
                        />
                        {clickAction === "none" && (
                            <PBGToggleControl
                                label={__(
                                    "Show Videos On Click",
                                    "premium-blocks-for-gutenberg",
                                )}
                                checked={displayVideoOnClick}
                                onChange={(value) =>
                                    setAttributes({
                                        displayVideoOnClick: value,
                                    })
                                }
                                help={__(
                                    "This option will allow video posts to be played when clicked even if the click action is set to none.",
                                    "premium-blocks-for-gutenberg",
                                )}
                            />
                        )}
                        {clickAction === "redirection" && (
                            <PBGToggleControl
                                label={__(
                                    "Open in a New Tab",
                                    "premium-blocks-for-gutenberg",
                                )}
                                checked={openNewTab}
                                onChange={(value) =>
                                    setAttributes({ openNewTab: value })
                                }
                            />
                        )}
                        <PBGRadioControl
                            label={__(
                                "Caption",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={captionStyle}
                            onChange={(newAction) =>
                                setAttributes({ captionStyle: newAction })
                            }
                            choices={[
                                {
                                    value: "none",
                                    label: __(
                                        "None",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                                {
                                    value: "bottom",
                                    label: __(
                                        "Bottom",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                                {
                                    value: "top",
                                    label: __(
                                        "Top",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                                {
                                    value: "overlay",
                                    label: __(
                                        "Overlay",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                            ]}
                            isMedium={true}
                            isDeselectable={false}
                        />
                        {captionStyle !== "none" && (
                            <PBGNumberControl
                                label={__(
                                    "Max Words",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={maxWords}
                                onChange={(newValue) =>
                                    setAttributes({ maxWords: newValue })
                                }
                                min={1}
                                max={100}
                            />
                        )}
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Layout", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-instagram-posts-layout"}
                    >
                        <PBGRadioControl
                            label={__("Type", "premium-blocks-for-gutenberg")}
                            value={layoutStyle}
                            onChange={(newStyle) =>
                                setAttributes({ layoutStyle: newStyle })
                            }
                            choices={[
                                {
                                    value: "grid",
                                    label: __(
                                        "Grid",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                                {
                                    value: "masonry",
                                    label: __(
                                        "Masonry",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                                {
                                    value: "carousel",
                                    label: __(
                                        "Carousel",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                            ]}
                            isMedium={true}
                            isDeselectable={false}
                        />
                        <PBGResponsiveRangeControl
                            label={__(
                                "Columns",
                                "premium-blocks-for-gutenberg",
                            )}
                            onChange={(value) =>
                                setAttributes({ imagesInRow: value })
                            }
                            value={imagesInRow}
                            min={1}
                            max={6}
                            unit={""} // keep it empty to avoid automatically inserting "px" that we don't want
                            defaultValue={
                                metadata.attributes.imagesInRow.default
                            }
                        />
                        <PBGRangeControl
                            label={__(
                                "Total Posts",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={maxImageNumbers}
                            onChange={(num) =>
                                setAttributes({ maxImageNumbers: Number(num) })
                            }
                            min={1}
                            max={100}
                            defaultValue={
                                metadata.attributes.maxImageNumbers.default
                            }
                        />
                        <PBGResponsiveRangeControl
                            label={__(
                                "Posts Gap",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={postsGap}
                            onChange={(newValue) =>
                                setAttributes({ postsGap: newValue })
                            }
                            showUnit={true}
                            defaultValue={metadata.attributes.postsGap.default}
                        />
                        {layoutStyle === "carousel" && (
                            <Fragment>
                                <PBGToggleControl
                                    label={__(
                                        "Auto Play",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    checked={autoPlay}
                                    onChange={(value) =>
                                        setAttributes({ autoPlay: value })
                                    }
                                />
                                {autoPlay && (
                                    <PBGRangeControl
                                        label={__(
                                            "Autoplay Speed (ms)",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={autoPlayTime}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                autoPlayTime: newValue,
                                            })
                                        }
                                        min={500}
                                        max={5000}
                                        defaultValue={
                                            metadata.attributes.autoPlayTime
                                                .default
                                        }
                                    />
                                )}
                            </Fragment>
                        )}
                        {layoutStyle !== "masonry" && (
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Image Height",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={columnHeight}
                                onChange={(newValue) =>
                                    setAttributes({ columnHeight: newValue })
                                }
                                showUnit={true}
                                units={["px", "em"]}
                                min={0}
                                max={600}
                            />
                        )}
                        <PBGSelectControl
                            label={__(
                                "Image Hover Effect",
                                "premium-blocks-for-gutenberg",
                            )}
                            options={HOVER_EFFECTS}
                            value={imageEffect}
                            onChange={(newEffect) =>
                                setAttributes({ imageEffect: newEffect })
                            }
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"style"}>
                    <AdvancedPanel
                        title={__("Image Box", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-instagram-posts-item-style"}
                    >
                        <InsideTabs>
                            <InsideTab
                                tabTitle={__(
                                    "Normal",
                                    "premium-blocks-for-gutenberg",
                                )}
                            >
                                <PBGBorderControl
                                    value={photoBorder}
                                    onChange={(value) =>
                                        setAttributes({ photoBorder: value })
                                    }
                                />
                                <PBGShadowControl
                                    value={photoShadow}
                                    onChange={(value) =>
                                        setAttributes({ photoShadow: value })
                                    }
                                    boxShadow={true}
                                />
                                <PBGFiltersControl
                                    value={photoFilter}
                                    onChange={(value) =>
                                        setAttributes({ photoFilter: value })
                                    }
                                />
                                <PBGSpacingControl
                                    label={__(
                                        "Margin",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={photoMargin}
                                    onChange={(value) =>
                                        setAttributes({ photoMargin: value })
                                    }
                                    showUnits={true}
                                    responsive={true}
                                />
                                <PBGSpacingControl
                                    label={__(
                                        "Padding",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={photoPadding}
                                    onChange={(value) =>
                                        setAttributes({ photoPadding: value })
                                    }
                                    showUnits={true}
                                    responsive={true}
                                />
                            </InsideTab>
                            <InsideTab
                                tabTitle={__(
                                    "Hover",
                                    "premium-blocks-for-gutenberg",
                                )}
                            >
                                <PBGBorderControl
                                    value={photoHoverBorder}
                                    onChange={(value) =>
                                        setAttributes({
                                            photoHoverBorder: value,
                                        })
                                    }
                                />
                                <PBGShadowControl
                                    value={photoHoverShadow}
                                    onChange={(value) =>
                                        setAttributes({
                                            photoHoverShadow: value,
                                        })
                                    }
                                    boxShadow={true}
                                />
                                <PBGFiltersControl
                                    value={photoHoverFilter}
                                    onChange={(value) =>
                                        setAttributes({
                                            photoHoverFilter: value,
                                        })
                                    }
                                />
                                <PBGSpacingControl
                                    label={__(
                                        "Margin",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={photoHoverMargin}
                                    onChange={(value) =>
                                        setAttributes({
                                            photoHoverMargin: value,
                                        })
                                    }
                                    showUnits={true}
                                    responsive={true}
                                />
                            </InsideTab>
                        </InsideTabs>
                    </AdvancedPanel>
                    {captionStyle !== "none" && (
                        <AdvancedPanel
                            title={__(
                                "Caption",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-instagram-posts-caption"}
                        >
                            <PBGTypoControl
                                value={captionTypography}
                                onChange={(newValue) =>
                                    setAttributes({
                                        captionTypography: newValue,
                                    })
                                }
                            />
                            {captionStyle === "overlay" && (
                                <PBGColorControl
                                    label={__(
                                        "Overlay Background",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={overlayColor}
                                    onColorChange={(newValue) =>
                                        setAttributes({
                                            overlayColor: newValue,
                                        })
                                    }
                                />
                            )}
                            <PBGColorControl
                                label={__(
                                    "Text Color",
                                    "premium-blocks-for-gutenberg",
                                )}
                                colorValue={captionColor}
                                onColorChange={(newValue) =>
                                    setAttributes({ captionColor: newValue })
                                }
                            />
                            <PBGShadowControl
                                label={__(
                                    "Text Shadow",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={captionShadow}
                                onChange={(value) =>
                                    setAttributes({ captionShadow: value })
                                }
                            />
                            <PBGSpacingControl
                                label={__(
                                    "Padding",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={captionPadding}
                                onChange={(value) =>
                                    setAttributes({ captionPadding: value })
                                }
                                showUnits={true}
                                responsive={true}
                            />
                        </AdvancedPanel>
                    )}
                    <AdvancedPanel
                        title={__("Container", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-instagram-posts-container"}
                    >
                        <PBGBackgroundControl
                            label={__(
                                "Background",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={containerBackground}
                            onChange={(newValue) =>
                                setAttributes({ containerBackground: newValue })
                            }
                        />
                        <PBGBorderControl
                            value={containerBorder}
                            onChange={(value) =>
                                setAttributes({ containerBorder: value })
                            }
                        />
                        <PBGShadowControl
                            value={containerShadow}
                            onChange={(value) =>
                                setAttributes({ containerShadow: value })
                            }
                            boxShadow={true}
                        />
                        <PBGSpacingControl
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            value={containerMargin}
                            onChange={(value) =>
                                setAttributes({ containerMargin: value })
                            }
                            showUnits={true}
                            responsive={true}
                        />
                        <PBGSpacingControl
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={containerPadding}
                            onChange={(value) =>
                                setAttributes({ containerPadding: value })
                            }
                            showUnits={true}
                            responsive={true}
                        />
                    </AdvancedPanel>
                    {layoutStyle === "carousel" && (
                        <AdvancedPanel
                            title={__(
                                "Carousel Arrows",
                                "premium-blocks-for-gutenberg",
                            )}
                            panelName={"pbg-instagram-posts-carousel"}
                        >
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Arrows Size",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={arrowsSize}
                                onChange={(newValue) =>
                                    setAttributes({ arrowsSize: newValue })
                                }
                                showUnit={true}
                                units={["px", "em", "%"]}
                                min={1}
                                max={200}
                            />
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Arrows Position",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={arrowsPosition}
                                onChange={(newValue) =>
                                    setAttributes({
                                        arrowsPosition: newValue,
                                    })
                                }
                                min={-200}
                                max={200}
                            />
                            <InsideTabs>
                                <InsideTab
                                    tabTitle={__(
                                        "Normal",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <PBGColorControl
                                        label={__(
                                            "Arrows Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={arrowsColor}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                arrowsColor: newValue,
                                            })
                                        }
                                    />
                                    <PBGBackgroundControl
                                        label={__(
                                            "Arrows Background",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={arrowsBackground}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                arrowsBackground: newValue,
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
                                    <PBGColorControl
                                        label={__(
                                            "Arrows Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={arrowsHoverColor}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                arrowsHoverColor: newValue,
                                            })
                                        }
                                    />
                                    <PBGBackgroundControl
                                        label={__(
                                            "Arrows Background",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={arrowsHoverBackground}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                arrowsHoverBackground: newValue,
                                            })
                                        }
                                    />
                                </InsideTab>
                            </InsideTabs>
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Arrows Border Radius",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={arrowsBorderRadius}
                                units={["px", "em", "%"]}
                                onChange={(newValue) =>
                                    setAttributes({
                                        arrowsBorderRadius: newValue,
                                    })
                                }
                            />
                            <PBGSpacingControl
                                label={__(
                                    "Padding",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={arrowsPadding}
                                onChange={(value) =>
                                    setAttributes({ arrowsPadding: value })
                                }
                                showUnits={true}
                                responsive={true}
                            />
                        </AdvancedPanel>
                    )}
                    {clickAction === "lightBox" && (
                        <AdvancedPanel
                            title={__(
                                "Lightbox",
                                "premium-blocks-for-gutenberg",
                            )}
                            panelName={"pbg-instagram-posts-lightbox"}
                        >
                            <PBGColorControl
                                label={__(
                                    "Overlay Color",
                                    "premium-blocks-for-gutenberg",
                                )}
                                colorValue={lightBoxOverlayColor}
                                onColorChange={(newValue) =>
                                    setAttributes({
                                        lightBoxOverlayColor: newValue,
                                    })
                                }
                            />
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Arrows Size",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={lightBoxArrowsSize}
                                onChange={(newValue) =>
                                    setAttributes({
                                        lightBoxArrowsSize: newValue,
                                    })
                                }
                                showUnit={true}
                                units={["px", "em", "%"]}
                                min={1}
                                max={100}
                            />
                            <InsideTabs>
                                <InsideTab
                                    tabTitle={__(
                                        "Normal",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <PBGColorControl
                                        label={__(
                                            "Arrows Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={lightBoxArrowsColor}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                lightBoxArrowsColor: newValue,
                                            })
                                        }
                                    />
                                    <PBGBackgroundControl
                                        label={__(
                                            "Arrows Background",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={lightBoxArrowsBackground}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                lightBoxArrowsBackground:
                                                    newValue,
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
                                    <PBGColorControl
                                        label={__(
                                            "Arrows Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={lightBoxArrowsHColor}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                lightBoxArrowsHColor: newValue,
                                            })
                                        }
                                    />
                                    <PBGBackgroundControl
                                        label={__(
                                            "Arrows Background",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={lightBoxArrowsHoverBackground}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                lightBoxArrowsHoverBackground:
                                                    newValue,
                                            })
                                        }
                                    />
                                </InsideTab>
                            </InsideTabs>
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Arrows Border Radius",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={lightBoxArrowsBorderRadius}
                                units={["px", "em", "%"]}
                                onChange={(newValue) =>
                                    setAttributes({
                                        lightBoxArrowsBorderRadius: newValue,
                                    })
                                }
                            />
                            <PBGSpacingControl
                                label={__(
                                    "Arrows Padding",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={lightBoxArrowsPadding}
                                onChange={(value) =>
                                    setAttributes({
                                        lightBoxArrowsPadding: value,
                                    })
                                }
                                showUnits={true}
                                responsive={true}
                            />
                        </AdvancedPanel>
                    )}
                </InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
};

export default memo(Inspector);
