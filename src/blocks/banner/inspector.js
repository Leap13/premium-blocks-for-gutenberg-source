/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { memo, Fragment } from "@wordpress/element";
import {
    InspectorControls,
    BlockControls,
    MediaReplaceFlow,
} from "@wordpress/block-editor";
import { ToolbarGroup } from "@wordpress/components";

/**
 * Internal dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    Icons,
    AdvancedPanel,
    PBGSelectControl,
    PBGToggleControl,
    PBGRadioControl,
    PBGRangeControl,
    PBGResponsiveRangeControl,
    PBGResponsiveRadioControl,
    PBGColorControl,
    PBGTypoControl,
    PBGShadowControl,
    PBGBorderControl,
    PBGSpacingControl,
    PBGFiltersControl,
    PremiumMediaUpload,
    PBGLinkControl,
} from "@pbg/components";
import { filterEmptyAttributes } from "@pbg/helpers";
import metadata from "../../../blocks-config/banner/block.json";

const BANNER_STYLES = [
    {
        value: "effect1",
        label: __("Style 1", "premium-blocks-for-gutenberg"),
    },
    {
        value: "effect2",
        label: __("Style 2", "premium-blocks-for-gutenberg"),
    },
    {
        value: "effect3",
        label: __("Style 3", "premium-blocks-for-gutenberg"),
    },
    {
        value: "effect4",
        label: __("Style 4", "premium-blocks-for-gutenberg"),
    },
    {
        value: "effect5",
        label: __("Style 5", "premium-blocks-for-gutenberg"),
    },
    {
        value: "effect6",
        label: __("Style 6", "premium-blocks-for-gutenberg"),
    },
];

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
];

const HEIGHT = [
    {
        value: "default",
        label: __("Default", "premium-blocks-for-gutenberg"),
    },
    {
        value: "custom",
        label: __("Custom", "premium-blocks-for-gutenberg"),
    },
];

const CONTENT_ALIGN_OPTIONS = [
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

const TITLE_TAG_OPTIONS = [
    { label: __("H1", "premium-blocks-for-gutenberg"), value: "h1" },
    { label: __("H2", "premium-blocks-for-gutenberg"), value: "h2" },
    { label: __("H3", "premium-blocks-for-gutenberg"), value: "h3" },
    { label: __("H4", "premium-blocks-for-gutenberg"), value: "h4" },
    { label: __("H5", "premium-blocks-for-gutenberg"), value: "h5" },
    { label: __("H6", "premium-blocks-for-gutenberg"), value: "h6" },
];

function Inspector({
    attributes,
    setAttributes,
    handleSelectImage,
    onUploadError,
}) {
    const {
        imageID,
        imageURL,
        effect,
        hoverEffect,
        height,
        customHeight,
        hovered,
        responsive,
        background,
        urlCheck,
        target,
        url,
        sepSize,
        sepColor,
        filter,
        border,
        padding,
        titleTypography,
        descTypography,
        titleMargin,
        titleTextShadow,
        descTextShadow,
        descMargin,
        containerShadow,
        hoverBackground,
        titleStyles,
        descStyles,
        contentAlign,
        titleTag,
        follow,
        width,
    } = attributes;

    const saveStyles = (value) => {
        const newUpdate = [{ ...titleStyles?.[0], ...value }];

        setAttributes({ titleStyles: filterEmptyAttributes(newUpdate) });
    };

    const descriptionStyles = (value) => {
        const newUpdate = [{ ...descStyles?.[0], ...value }];

        setAttributes({ descStyles: filterEmptyAttributes(newUpdate) });
    };

    return (
        <Fragment>
            <BlockControls>
                <ToolbarGroup>
                    <MediaReplaceFlow
                        mediaId={imageID}
                        mediaURL={imageURL}
                        allowedTypes={["image"]}
                        accept="image/*"
                        onSelectURL={(value) =>
                            setAttributes({ imageURL: value })
                        }
                        onSelect={handleSelectImage}
                        onError={onUploadError}
                    />
                </ToolbarGroup>
            </BlockControls>
            <InspectorControls>
                <InspectorTabs tabs={["layout", "style", "advance"]}>
                    <InspectorTab key={"layout"}>
                        <AdvancedPanel
                            initialOpen={true}
                            className="premium-panel-body"
                            panelName={"pbg-banner-general"}
                        >
                            <PremiumMediaUpload
                                type="image"
                                imageID={imageID}
                                imageURL={imageURL}
                                onSelectMedia={handleSelectImage}
                                onRemoveImage={() =>
                                    setAttributes({
                                        imageURL: undefined,
                                        imageID: undefined,
                                        alt: undefined,
                                        imgTagWidth: undefined,
                                        imgTagHeight: undefined,
                                    })
                                }
                            />
                            <PBGSelectControl
                                label={__(
                                    "Banner Style",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={effect}
                                onChange={(newEffect) =>
                                    setAttributes({ effect: newEffect })
                                }
                                options={BANNER_STYLES}
                            />
                            <PBGSelectControl
                                label={__(
                                    "Image Hover Effect",
                                    "premium-blocks-for-gutenberg",
                                )}
                                options={HOVER_EFFECTS}
                                value={hoverEffect}
                                onChange={(newEffect) =>
                                    setAttributes({
                                        hoverEffect: newEffect,
                                    })
                                }
                            />
                            <PBGToggleControl
                                label={__(
                                    "Always Hovered",
                                    "premium-blocks-for-gutenberg",
                                )}
                                checked={hovered}
                                onChange={(check) =>
                                    setAttributes({ hovered: check })
                                }
                            />
                            <PBGRadioControl
                                label={__(
                                    "Title Tag",
                                    "premium-blocks-for-gutenberg",
                                )}
                                choices={TITLE_TAG_OPTIONS}
                                value={titleTag}
                                onChange={(newValue) =>
                                    setAttributes({
                                        titleTag: newValue,
                                    })
                                }
                                isDeselectable={false}
                            />
                            <PBGResponsiveRadioControl
                                label={__(
                                    "Align Content",
                                    "premium-blocks-for-gutenberg",
                                )}
                                choices={CONTENT_ALIGN_OPTIONS}
                                value={contentAlign}
                                onChange={(value) =>
                                    setAttributes({
                                        contentAlign: value,
                                    })
                                }
                                showIcons={true}
                            />
                            <PBGToggleControl
                                label={__(
                                    "Hide Description on Mobiles",
                                    "premium-blocks-for-gutenberg",
                                )}
                                checked={responsive}
                                onChange={(newValue) =>
                                    setAttributes({
                                        responsive: newValue,
                                    })
                                }
                            />
                            <PBGToggleControl
                                label={__(
                                    "Link",
                                    "premium-blocks-for-gutenberg",
                                )}
                                checked={urlCheck}
                                onChange={(newCheck) =>
                                    setAttributes({
                                        urlCheck: newCheck,
                                    })
                                }
                            />
                            {urlCheck && (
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
                            )}
                        </AdvancedPanel>
                    </InspectorTab>
                    <InspectorTab key={"style"}>
                        <AdvancedPanel
                            title={__(
                                "General Settings",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-banner-general-style"}
                        >
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Width",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={width}
                                onChange={(value) =>
                                    setAttributes({ width: value })
                                }
                                showUnit={true}
                                units={["px", "em", "%"]}
                                min={0}
                                max={1200}
                                defaultValue={
                                    metadata.attributes.width.default
                                }
                            />
                            <PBGSelectControl
                                label={__(
                                    "Height",
                                    "premium-blocks-for-gutenberg",
                                )}
                                options={HEIGHT}
                                value={height}
                                onChange={(newHeight) =>
                                    setAttributes({ height: newHeight })
                                }
                            />
                            {"custom" === height && (
                                <Fragment>
                                    <PBGResponsiveRangeControl
                                        label={__(
                                            "Custom Height",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={customHeight}
                                        onChange={(newSize) =>
                                            setAttributes({
                                                customHeight: newSize,
                                            })
                                        }
                                        showUnit={true}
                                        units={["px", "vh", "%"]}
                                        min={0}
                                        max={800}
                                    />
                                </Fragment>
                            )}
                            <PBGColorControl
                                label={__(
                                    "Overlay",
                                    "premium-blocks-for-gutenberg",
                                )}
                                colorValue={background}
                                onColorChange={(newValue) =>
                                    setAttributes({
                                        background: newValue,
                                    })
                                }
                            />
                            <PBGColorControl
                                label={__(
                                    "Hover Overlay",
                                    "premium-blocks-for-gutenberg",
                                )}
                                colorValue={hoverBackground}
                                onColorChange={(newValue) =>
                                    setAttributes({
                                        hoverBackground: newValue,
                                    })
                                }
                            />
                            {["effect3", "effect5", "effect6"].includes(
                                effect,
                            ) && (
                                    <Fragment>
                                        <PBGRangeControl
                                            label={__(
                                                "Hover Border Width",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={sepSize}
                                            onChange={(newSize) =>
                                                setAttributes({
                                                    sepSize: newSize,
                                                })
                                            }
                                            min={1}
                                            max={10}
                                            defaultValue={
                                                metadata.attributes.sepSize.default
                                            }
                                        />
                                        <PBGColorControl
                                            label={__(
                                                "Hover Border Color",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            colorValue={sepColor}
                                            onColorChange={(newValue) =>
                                                setAttributes({
                                                    sepColor: newValue,
                                                })
                                            }
                                            colorDefault={
                                                metadata.attributes.sepColor.default
                                            }
                                        />
                                    </Fragment>
                                )}
                            <PBGFiltersControl
                                value={filter}
                                onChange={(value) =>
                                    setAttributes({ filter: value })
                                }
                            />
                        </AdvancedPanel>
                        <AdvancedPanel
                            title={__("Title", "premium-blocks-for-gutenberg")}
                            className="premium-panel-body"
                            panelName={"pbg-banner-title-style"}
                        >
                            <PBGTypoControl
                                value={titleTypography}
                                onChange={(newValue) =>
                                    setAttributes({
                                        titleTypography: newValue,
                                    })
                                }
                            />
                            <PBGColorControl
                                label={__(
                                    "Text Color",
                                    "premium-blocks-for-gutenberg",
                                )}
                                colorValue={titleStyles?.[0]?.titleColor}
                                onColorChange={(newValue) =>
                                    saveStyles({
                                        titleColor: newValue,
                                    })
                                }
                            />
                            {"effect2" === effect && (
                                <PBGColorControl
                                    label={__(
                                        "Background Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={titleStyles?.[0]?.titleBack}
                                    onColorChange={(newValue) =>
                                        saveStyles({
                                            titleBack:
                                                newValue === undefined
                                                    ? "transparent"
                                                    : newValue,
                                        })
                                    }
                                    colorDefault={
                                        metadata.attributes.titleStyles?.[0]
                                            ?.titleBack
                                    }
                                />
                            )}
                            <PBGShadowControl
                                label={__(
                                    "Text Shadow",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={titleTextShadow}
                                onChange={(value) =>
                                    setAttributes({
                                        titleTextShadow: value,
                                    })
                                }
                            />
                            <PBGSpacingControl
                                value={titleMargin}
                                label={__(
                                    "Margin",
                                    "premium-blocks-for-gutenberg",
                                )}
                                onChange={(value) =>
                                    setAttributes({ titleMargin: value })
                                }
                                responsive={true}
                                showUnits={true}
                            />
                        </AdvancedPanel>
                        <AdvancedPanel
                            title={__(
                                "Description",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-banner-desc-style"}
                        >
                            <PBGTypoControl
                                value={descTypography}
                                onChange={(newValue) =>
                                    setAttributes({
                                        descTypography: newValue,
                                    })
                                }
                            />
                            <PBGColorControl
                                label={__(
                                    "Text Color",
                                    "premium-blocks-for-gutenberg",
                                )}
                                colorValue={descStyles?.[0]?.descColor}
                                onColorChange={(newValue) =>
                                    descriptionStyles({
                                        descColor: newValue,
                                    })
                                }
                            />
                            <PBGShadowControl
                                label={__(
                                    "Text Shadow",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={descTextShadow}
                                onChange={(value) =>
                                    setAttributes({
                                        descTextShadow: value,
                                    })
                                }
                            />
                            <PBGSpacingControl
                                value={descMargin}
                                label={__(
                                    "Margin",
                                    "premium-blocks-for-gutenberg",
                                )}
                                onChange={(value) =>
                                    setAttributes({ descMargin: value })
                                }
                                responsive={true}
                                showUnits={true}
                            />
                        </AdvancedPanel>
                        <AdvancedPanel
                            title={__(
                                "Container Style",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-banner-container-style"}
                        >
                            <PBGBorderControl
                                label={__(
                                    "Border",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={border}
                                onChange={(value) =>
                                    setAttributes({ border: value })
                                }
                            />
                            <PBGShadowControl
                                value={containerShadow}
                                onChange={(value) =>
                                    setAttributes({
                                        containerShadow: value,
                                    })
                                }
                                boxShadow={true}
                            />
                            <PBGSpacingControl
                                value={padding}
                                label={__(
                                    "Padding",
                                    "premium-blocks-for-gutenberg",
                                )}
                                onChange={(value) =>
                                    setAttributes({ padding: value })
                                }
                                responsive={true}
                                showUnits={true}
                            />
                        </AdvancedPanel>
                    </InspectorTab>
                    <InspectorTab key={"advance"}></InspectorTab>
                </InspectorTabs>
            </InspectorControls>
        </Fragment>
    );
}

export default memo(Inspector);
