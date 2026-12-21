/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { InspectorControls } from "@wordpress/block-editor";
import { Fragment, memo } from "@wordpress/element";
/**
 * Internal dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    PremiumMediaUpload,
    Icons,
    InsideTabs,
    InsideTab,
    AdvancedPanel,
    PBGTypoControl,
    PBGSelectControl,
    PBGResponsiveRadioControl,
    PBGRangeControl,
    PBGResponsiveRangeControl,
    PBGToggleControl,
    PBGTextControl,
    PBGFiltersControl,
    PBGColorControl,
    PBGBorderControl,
    PBGShadowControl,
    PBGSpacingControl,
} from "@pbg/components";
import metadata from "./block.json";

const objectFitOptions = [
    {
        value: "",
        label: __("Default", "premium-blocks-for-gutenberg"),
    },
    {
        value: "fill",
        label: __("Fill", "premium-blocks-for-gutenberg"),
    },
    {
        value: "cover",
        label: __("Cover", "premium-blocks-for-gutenberg"),
    },
    {
        value: "contain",
        label: __("Contain", "premium-blocks-for-gutenberg"),
    },
];
const HOVER = [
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
        label: __("Gray Scale", "premium-blocks-for-gutenberg"),
    },
    {
        value: "blur",
        label: __("Blur", "premium-blocks-for-gutenberg"),
    },
    {
        value: "bright",
        label: __("Bright", "premium-blocks-for-gutenberg"),
    },
    {
        value: "sepia",
        label: __("Sepia", "premium-blocks-for-gutenberg"),
    },
    {
        value: "translate",
        label: __("Translate", "premium-blocks-for-gutenberg"),
    },
];

function Setting({
    attributes,
    setAttributes,
    onSelectImage,
    image,
    imageSizes,
}) {
    const {
        url,
        id,
        alt,
        imageBorder,
        imageFilter,
        imgHeight,
        imgWidth,
        sizeSlug,
        objectFit,
        hoverEffect,
        align,
        maskShape,
        maskCustomShape,
        maskSize,
        maskPosition,
        maskRepeat,
        boxShadow,
        caption,
        captionTypography,
        captionColor,
        captionPadding,
        captionMargin,
        captionAlign,
        imgOpacity,
        imgOpacityHover,
        enableCaption,
        enableOverlay,
        overlayColor,
        overlayColorHover,
        disableLazy,
        margin,
        padding,
    } = attributes;

    const imageSizeOptions = imageSizes
        .filter(({ slug }) => image?.media_details?.sizes?.[slug]?.source_url)
        .map(({ name, slug }) => ({ value: slug, label: name }));

    const onRemoveImage = () => {
        setAttributes({
            url: undefined,
            alt: undefined,
            id: undefined,
            title: undefined,
            caption: undefined,
        });
    };

    function updateImage(newSizeSlug) {
        const newUrl = image?.media_details?.sizes?.[newSizeSlug]?.source_url;
        if (!newUrl) {
            return undefined;
        }

        setAttributes({
            url: newUrl,
            sizeSlug: newSizeSlug,
        });
    }

    const onSelectCustomMaskShape = (media) => {
        if (!media || !media.url) {
            setAttributes({ maskCustomShape: undefined });
            return;
        }

        if (!media.type || "image" !== media.type) {
            return;
        }

        setAttributes({
            maskCustomShape: {
                id: media?.id,
                url: media?.sizes?.[sizeSlug]?.url ?? media?.url,
            },
        });
    };

    const onRemoveMaskCustomShape = () => {
        setAttributes({ maskCustomShape: undefined });
    };

    return (
        <InspectorControls key={"inspector"}>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        title={__(
                            "General Settings",
                            "premium-blocks-for-gutenberg",
                        )}
                        className="premium-panel-body"
                        panelName={"pbg-image-general-layout"}
                    >
                        <PremiumMediaUpload
                            type="image"
                            imageID={id}
                            imageURL={url}
                            onSelectMedia={onSelectImage}
                            onRemoveImage={onRemoveImage}
                        />
                        <PBGSelectControl
                            value={sizeSlug}
                            label={__(
                                "Image Size",
                                "premium-blocks-for-gutenberg",
                            )}
                            options={imageSizeOptions}
                            onChange={updateImage}
                        />
                        <PBGSelectControl
                            value={objectFit}
                            label={__(
                                "Object Fit",
                                "premium-blocks-for-gutenberg",
                            )}
                            options={objectFitOptions}
                            onChange={(value) =>
                                setAttributes({ objectFit: value })
                            }
                        />
                        <PBGResponsiveRadioControl
                            label={__(
                                "Alignment",
                                "premium-blocks-for-gutenberg",
                            )}
                            choices={[
                                {
                                    value: "flex-start",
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
                                    value: "flex-end",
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

                        <PBGToggleControl
                            label={__(
                                "Enable Overlay",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={enableOverlay}
                            onChange={(value) =>
                                setAttributes({ enableOverlay: value })
                            }
                        />
                        <PBGToggleControl
                            label={__(
                                "Disable WP Lazy load",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={disableLazy}
                            onChange={(value) =>
                                setAttributes({ disableLazy: value })
                            }
                        />
                        <PBGToggleControl
                            label={__(
                                "Enable Caption",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={enableCaption}
                            onChange={(value) =>
                                setAttributes({ enableCaption: value })
                            }
                        />
                        {enableCaption && (
                            <PBGResponsiveRadioControl
                                label={__(
                                    "Caption Alignment",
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
                                value={captionAlign}
                                onChange={(newValue) =>
                                    setAttributes({ captionAlign: newValue })
                                }
                                showIcons={true}
                            />
                        )}
                        <PBGTextControl
                            value={alt}
                            onChange={(value) => setAttributes({ alt: value })}
                            label={__(
                                "Alt Text",
                                "premium-blocks-for-gutenberg",
                            )}
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Mask", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-image-mask-layout"}
                    >
                        <PBGSelectControl
                            label={__(
                                "Mask Shape",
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
                                    value: "circle",
                                    label: __(
                                        "Circle",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                                {
                                    value: "flower",
                                    label: __(
                                        "Flower",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                                {
                                    value: "hexagon",
                                    label: __(
                                        "Hexagon",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                                {
                                    value: "sketch",
                                    label: __(
                                        "Sketch",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                                {
                                    value: "triangle",
                                    label: __(
                                        "triangle ",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                                {
                                    value: "blob",
                                    label: __(
                                        "Blob ",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                                {
                                    value: "custom",
                                    label: __(
                                        "Custom",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                            ]}
                            value={maskShape}
                            onChange={(newEffect) =>
                                setAttributes({ maskShape: newEffect })
                            }
                        />
                        {maskShape === "custom" && (
                            <PremiumMediaUpload
                                type="image"
                                imageID={maskCustomShape?.id}
                                imageURL={maskCustomShape?.url}
                                onSelectMedia={onSelectCustomMaskShape}
                                onRemoveImage={onRemoveMaskCustomShape}
                            />
                        )}
                        {maskShape !== "none" && (
                            <Fragment>
                                <PBGSelectControl
                                    label={__(
                                        "Mask Size",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={maskSize}
                                    options={[
                                        {
                                            value: "contain",
                                            label: __(
                                                "Fit",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        },
                                        {
                                            value: "cover",
                                            label: __(
                                                "Fill",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        },
                                    ]}
                                    onChange={(value) =>
                                        setAttributes({ maskSize: value })
                                    }
                                />
                                <PBGSelectControl
                                    label={__(
                                        "Mask Position",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={maskPosition}
                                    options={[
                                        {
                                            value: "center top",
                                            label: __(
                                                "Center Top",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        },
                                        {
                                            value: "center center",
                                            label: __(
                                                "Center Center",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        },
                                        {
                                            value: "center bottom",
                                            label: __(
                                                "Center Bottom",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        },
                                        {
                                            value: "left top",
                                            label: __(
                                                "Left Top",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        },
                                        {
                                            value: "left center",
                                            label: __(
                                                "Left Center",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        },
                                        {
                                            value: "left bottom",
                                            label: __(
                                                "Left Bottom",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        },
                                        {
                                            value: "right top",
                                            label: __(
                                                "Right Top",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        },
                                        {
                                            value: "right center",
                                            label: __(
                                                "Right Center",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        },
                                        {
                                            value: "right bottom",
                                            label: __(
                                                "Right Bottom",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        },
                                    ]}
                                    onChange={(value) =>
                                        setAttributes({ maskPosition: value })
                                    }
                                />
                                <PBGSelectControl
                                    label={__(
                                        "Mask Repeat",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={maskRepeat}
                                    onChange={(value) =>
                                        setAttributes({ maskRepeat: value })
                                    }
                                    options={[
                                        {
                                            value: "no-repeat",
                                            label: __(
                                                "No Repeat",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        },
                                        {
                                            value: "repeat",
                                            label: __(
                                                "Repeat",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        },
                                        {
                                            value: "repeat-x",
                                            label: __(
                                                "Repeat-X",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        },
                                        {
                                            value: "repeat-y",
                                            label: __(
                                                "Repeat-Y",
                                                "premium-blocks-for-gutenberg",
                                            ),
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
                            caption
                                ? __(
                                      "Image Style",
                                      "premium-blocks-for-gutenberg",
                                  )
                                : ""
                        }
                        className="premium-panel-body"
                        panelName={"pbg-image-general-style"}
                        initialOpen={caption ? false : true}
                    >
                        <PBGFiltersControl
                            value={imageFilter}
                            onChange={(value) =>
                                setAttributes({ imageFilter: value })
                            }
                        />

                        <PBGResponsiveRangeControl
                            label={__(
                                "Custom Image Width",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={imgWidth}
                            onChange={(value) =>
                                setAttributes({ imgWidth: value })
                            }
                            min={1}
                            max={1600}
                            step={1}
                            showUnit={true}
                            units={["px", "em", "%"]}
                            defaultValue={metadata.attributes.imgWidth.default}
                        />
                        <PBGResponsiveRangeControl
                            label={__(
                                "Custom Image Height",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={imgHeight}
                            onChange={(value) =>
                                setAttributes({ imgHeight: value })
                            }
                            min={1}
                            max={1000}
                            step={1}
                            showUnit={true}
                            units={["px", "em"]}
                            defaultValue={metadata.attributes.imgHeight.default}
                        />
                        <InsideTabs>
                            <InsideTab
                                tabTitle={__(
                                    "Normal",
                                    "premium-blocks-for-gutenberg",
                                )}
                            >
                                <PBGRangeControl
                                    label={__(
                                        "Opacity",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={imgOpacity}
                                    min={1}
                                    max={100}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            imgOpacity: newValue,
                                        })
                                    }
                                />
                                {enableOverlay && (
                                    <PBGColorControl
                                        label={__(
                                            "Overlay Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={overlayColor}
                                        colorDefault={
                                            metadata.attributes.overlayColor
                                                .default
                                        }
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                overlayColor: newValue,
                                            })
                                        }
                                    />
                                )}
                            </InsideTab>
                            <InsideTab
                                tabTitle={__(
                                    "Hover",
                                    "premium-blocks-for-gutenberg",
                                )}
                            >
                                <PBGRangeControl
                                    label={__(
                                        "Opacity",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={imgOpacityHover}
                                    min={1}
                                    max={100}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            imgOpacityHover: newValue,
                                        })
                                    }
                                />
                                {enableOverlay && (
                                    <PBGColorControl
                                        label={__(
                                            "Overlay Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={overlayColorHover}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                overlayColorHover: newValue,
                                            })
                                        }
                                    />
                                )}
                            </InsideTab>
                        </InsideTabs>
                        <PBGSelectControl
                            label={__(
                                "Image Hover Effect",
                                "premium-blocks-for-gutenberg",
                            )}
                            options={HOVER}
                            value={hoverEffect}
                            onChange={(newEffect) =>
                                setAttributes({ hoverEffect: newEffect })
                            }
                        />
                        <PBGShadowControl
                            value={boxShadow}
                            onChange={(value) =>
                                setAttributes({
                                    boxShadow: value,
                                })
                            }
                            boxShadow={true}
                        />
                        <PBGBorderControl
                            value={imageBorder}
                            onChange={(value) =>
                                setAttributes({ imageBorder: value })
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
                                "premium-blocks-for-gutenberg",
                            )}
                            onChange={(value) =>
                                setAttributes({ padding: value })
                            }
                        />
                    </AdvancedPanel>
                    {caption && (
                        <AdvancedPanel
                            title={__(
                                "Caption",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-image-caption-style"}
                        >
                            <PBGTypoControl
                                value={captionTypography}
                                onChange={(newValue) =>
                                    setAttributes({
                                        captionTypography: newValue,
                                    })
                                }
                            />
                            <PBGColorControl
                                label={__(
                                    "Color",
                                    "premium-blocks-for-gutenberg",
                                )}
                                colorValue={captionColor}
                                onColorChange={(newValue) =>
                                    setAttributes({ captionColor: newValue })
                                }
                            />
                            <PBGSpacingControl
                                label={__(
                                    "Margin",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={captionMargin}
                                onChange={(value) =>
                                    setAttributes({ captionMargin: value })
                                }
                                showUnits={true}
                                responsive={true}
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
                </InspectorTab>
                <InspectorTab key={"advance"}></InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
}

export default memo(Setting);
