/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { Fragment, memo } from "@wordpress/element";
import { InspectorControls, BlockControls } from "@wordpress/block-editor";
import { ToolbarGroup, ToolbarButton, Dashicon } from "@wordpress/components";

/**
 * Internal dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    AdvancedPanel,
    PBGSelectControl,
    PBGTextControl,
    PBGToggleControl,
    PBGRangeControl,
    PBGResponsiveRangeControl,
    PBGSpacingControl,
    PBGBorderControl,
    PBGColorControl,
    PBGTypoControl,
    PBGShadowControl,
    PremiumMediaUpload,
    InsideTabs,
    InsideTab,
    PBGFiltersControl,
    PBGLinkControl,
    Icons,
} from "@pbg/components";
import { filterEmptyAttributes } from "@pbg/helpers";
import metadata from "../../../blocks-config/video-box/block.json";

const TYPE = [
    {
        value: "youtube",
        label: __("Youtube", "premium-blocks-for-gutenberg"),
    },
    {
        value: "vimeo",
        label: __("Vimeo", "premium-blocks-for-gutenberg"),
    },
    {
        value: "daily",
        label: __("Daily Motion", "premium-blocks-for-gutenberg"),
    },
    {
        value: "self",
        label: __("Self Hosted", "premium-blocks-for-gutenberg"),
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
];

const Inspector = ({ attributes, setAttributes }) => {
    const {
        videoType,
        videoURL,
        videoID,
        autoPlay,
        loop,
        controls,
        mute,
        playInline,
        overlay,
        playIcon,
        ratioValue,
        overlayStyles,
        playStyles,
        descStyles,
        videoDescTypography,
        playBorder,
        boxBorder,
        playPadding,
        descPadding,
        descShadow,
        boxShadow,
        overlayFilter,
        verticalPos,
        captionPadding,
        captionBackColor,
        videoCaptionTypography,
        captionColor,
        captionShadow,
        description,
        privacyMode,
        hoverEffect,
        thumbnailSize,
    } = attributes;

    const saveOverlayStyles = (value) => {
        const newUpdate = [{ ...overlayStyles?.[0], ...value }];

        setAttributes({ overlayStyles: filterEmptyAttributes(newUpdate) });
    };

    const savePlayStyles = (value) => {
        const newUpdate = [{ ...playStyles?.[0], ...value }];

        setAttributes({ playStyles: filterEmptyAttributes(newUpdate) });
    };

    const saveDescriptionStyles = (value) => {
        const newUpdate = [{ ...descStyles?.[0], ...value }];

        setAttributes({ descStyles: filterEmptyAttributes(newUpdate) });
    };

    return (
        <Fragment>
            <BlockControls key="controls">
                <ToolbarGroup>
                    <ToolbarButton
                        label={__(
                            "Refresh this button when it conflict with other buttons styles",
                            "premium-blocks-for-gutenberg"
                        )}
                        icon={
                            <span className="premium-toolbar-button-pb-badge">
                                <Dashicon icon="update" />
                                {Icons.pbBadge}
                            </span>
                        }
                        className="components-toolbar__control"
                    />
                </ToolbarGroup>
            </BlockControls>
            <InspectorControls key={"inspector"}>
                <InspectorTabs tabs={["layout", "style", "advance"]}>
                    <InspectorTab key={"layout"}>
                        <AdvancedPanel
                            className="premium-panel-body"
                            panelName={"pbg-videobox-layout"}
                            initialOpen={true}
                        >
                            <PBGSelectControl
                                label={__(
                                    "Video Type",
                                    "premium-blocks-for-gutenberg"
                                )}
                                options={TYPE}
                                value={videoType}
                                onChange={(newValue) =>
                                    setAttributes({
                                        videoType: newValue,
                                        videoURL: "",
                                    })
                                }
                            />
                            {videoURL && (
                                <PBGLinkControl
                                    value={videoURL}
                                    onChange={(newLink) => {
                                        setAttributes({ videoURL: newLink });
                                    }}
                                    showTarget={false}
                                    showFollow={false}
                                />
                            )}
                            {"self" === videoType && (
                                <PremiumMediaUpload
                                    type="video"
                                    imageID={videoID}
                                    imageURL={videoURL}
                                    onSelectMedia={(media) => {
                                        setAttributes({
                                            videoURL: media.url,
                                            videoID: media.id,
                                            uploadCaption: media.caption,
                                        });
                                    }}
                                    onRemoveImage={() => {
                                        setAttributes({
                                            videoURL: "",
                                            videoID: "",
                                        });
                                    }}
                                />
                            )}
                            <PBGToggleControl
                                label={__(
                                    "Autoplay",
                                    "premium-blocks-for-gutenberg"
                                )}
                                checked={autoPlay}
                                onChange={(newCheck) =>
                                    setAttributes({ autoPlay: newCheck })
                                }
                                help={
                                    autoPlay
                                        ? __(
                                              "Autoplay might not work on all browsers due to their autoplay policies. It's recommended to enable 'Mute' for better compatibility.",
                                              "premium-blocks-for-gutenberg"
                                          )
                                        : ""
                                }
                            />
                            <PBGToggleControl
                                label={__(
                                    "Mute",
                                    "premium-blocks-for-gutenberg"
                                )}
                                checked={mute}
                                onChange={(newCheck) =>
                                    setAttributes({ mute: newCheck })
                                }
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
                                    "Player Controls",
                                    "premium-blocks-for-gutenberg"
                                )}
                                checked={controls}
                                onChange={(newCheck) =>
                                    setAttributes({ controls: newCheck })
                                }
                            />
                            <PBGToggleControl
                                label={__(
                                    "Play Inline",
                                    "premium-blocks-for-gutenberg"
                                )}
                                checked={playInline}
                                onChange={(newCheck) =>
                                    setAttributes({ playInline: newCheck })
                                }
                                help={__(
                                    "This option allows the video to play directly within the webpage on mobile browsers, instead of opening in a fullscreen player.",
                                    "premium-blocks-for-gutenberg"
                                )}
                            />
                            {(videoType === "youtube" ||
                                videoType === "vimeo") && (
                                <PBGToggleControl
                                    label={__(
                                        "Privacy Mode",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    checked={privacyMode}
                                    onChange={(newCheck) =>
                                        setAttributes({
                                            privacyMode: newCheck,
                                        })
                                    }
                                    help={__(
                                        "When turned on, YouTube/Vimeo won't store information about visitors on your website unless they play the video.",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                />
                            )}
                            <PBGSelectControl
                                label={__(
                                    "Aspect Ratio",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={ratioValue}
                                options={[
                                    { label: "1:1", value: "11" },
                                    { label: "16:9", value: "169" },
                                    { label: "4:3", value: "43" },
                                    { label: "3:2", value: "32" },
                                    { label: "21:9", value: "219" },
                                    { label: "9:16", value: "916" },
                                ]}
                                onChange={(newValue) =>
                                    setAttributes({ ratioValue: newValue })
                                }
                            />
                            <PBGToggleControl
                                label={__(
                                    "Overlay Image",
                                    "premium-blocks-for-gutenberg"
                                )}
                                checked={overlay}
                                onChange={(newCheck) =>
                                    setAttributes({ overlay: newCheck })
                                }
                            />
                            {"youtube" == videoType && !overlay && (
                                <PBGSelectControl
                                    label={__(
                                        "Thumbnail Size",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={thumbnailSize}
                                    options={[
                                        {
                                            label: "Maximum Resolution",
                                            value: "maxresdefault",
                                        },
                                        {
                                            label: "High Quality",
                                            value: "hqdefault",
                                        },
                                        {
                                            label: "Medium Quality",
                                            value: "mqdefault",
                                        },
                                        {
                                            label: "Standard Quality",
                                            value: "sddefault",
                                        },
                                    ]}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            thumbnailSize: newValue,
                                        })
                                    }
                                />
                            )}
                            {overlay && (
                                <PBGTextControl
                                    label={__(
                                        "Video Description",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={description}
                                    onChange={(newValue) =>
                                        setAttributes({ description: newValue })
                                    }
                                />
                            )}
                            {(videoType !== "self" ||
                                (videoType === "self" && overlay)) && (
                                <PBGSelectControl
                                    label={__(
                                        "Hover Effect",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    options={HOVER}
                                    value={hoverEffect}
                                    onChange={(newEffect) =>
                                        setAttributes({
                                            hoverEffect: newEffect,
                                        })
                                    }
                                />
                            )}
                        </AdvancedPanel>
                        {overlay && (
                            <AdvancedPanel
                                title={__(
                                    "Overlay",
                                    "premium-blocks-for-gutenberg"
                                )}
                                className="premium-panel-body"
                                panelName={"pbg-videobox-overlay"}
                            >
                                <PremiumMediaUpload
                                    type="image"
                                    imageID={overlayStyles?.[0]?.overlayImgID}
                                    imageURL={overlayStyles?.[0]?.overlayImgURL}
                                    onSelectMedia={(media) => {
                                        saveOverlayStyles({
                                            overlayImgID: media.id,
                                            overlayImgURL: media.url,
                                        });
                                    }}
                                    onRemoveImage={() =>
                                        saveOverlayStyles({
                                            overlayImgID: "",
                                            overlayImgURL: "",
                                        })
                                    }
                                />
                            </AdvancedPanel>
                        )}
                    </InspectorTab>
                    <InspectorTab key={"style"}>
                        <AdvancedPanel
                            title={__(
                                "Video Box",
                                "premium-blocks-for-gutenberg"
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-videobox-style"}
                        >
                            <PBGShadowControl
                                value={boxShadow}
                                onChange={(value) =>
                                    setAttributes({ boxShadow: value })
                                }
                                boxShadow={true}
                            />
                            <PBGBorderControl
                                label={__(
                                    "Border",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={boxBorder}
                                onChange={(value) =>
                                    setAttributes({ boxBorder: value })
                                }
                            />
                        </AdvancedPanel>
                        {overlay && (
                            <AdvancedPanel
                                title={__(
                                    "Overlay",
                                    "premium-blocks-for-gutenberg"
                                )}
                                className="premium-panel-body"
                                panelName={"pbg-videobox-overlay-style"}
                            >
                                <PBGFiltersControl
                                    value={overlayFilter}
                                    onChange={(value) =>
                                        setAttributes({ overlayFilter: value })
                                    }
                                />
                            </AdvancedPanel>
                        )}
                        <Fragment>
                            <AdvancedPanel
                                title={__(
                                    "Play Icon",
                                    "premium-blocks-for-gutenberg"
                                )}
                                className="premium-panel-body"
                                panelName={"pbg-videobox-overlay-icon"}
                            >
                                <PBGToggleControl
                                    label={__(
                                        "Enable Play Icon",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    checked={playIcon}
                                    onChange={(newCheck) =>
                                        setAttributes({
                                            playIcon: newCheck,
                                        })
                                    }
                                />
                                {playIcon && (
                                    <Fragment>
                                        <PBGRangeControl
                                            label={__(
                                                "Size (PX)",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                            value={playStyles?.[0]?.playSize}
                                            onChange={(newValue) =>
                                                savePlayStyles({
                                                    playSize:
                                                        newValue ??
                                                        metadata.attributes
                                                            .playStyles
                                                            .default[0]
                                                            .playSize,
                                                })
                                            }
                                            min={0}
                                            max={200}
                                            defaultValue={
                                                metadata.attributes.playStyles
                                                    .default[0].playSize
                                            }
                                        />
                                        <PBGRangeControl
                                            label={__(
                                                "Vertical Offset (%)",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                            value={playStyles?.[0]?.playTop}
                                            onChange={(newValue) =>
                                                savePlayStyles({
                                                    playTop:
                                                        newValue ??
                                                        metadata.attributes
                                                            .playStyles
                                                            .default[0].playTop,
                                                })
                                            }
                                            defaultValue={
                                                metadata.attributes.playStyles
                                                    .default[0].playTop
                                            }
                                        />
                                        <InsideTabs>
                                            <InsideTab
                                                tabTitle={__(
                                                    "Normal",
                                                    "premium-blocks-for-gutenberg"
                                                )}
                                            >
                                                <Fragment>
                                                    <PBGColorControl
                                                        label={__(
                                                            "Icon Color",
                                                            "premium-blocks-for-gutenberg"
                                                        )}
                                                        colorValue={
                                                            playStyles[0]
                                                                ?.playColor
                                                        }
                                                        onColorChange={(
                                                            newValue
                                                        ) =>
                                                            savePlayStyles({
                                                                playColor:
                                                                    newValue,
                                                            })
                                                        }
                                                    />
                                                    <PBGColorControl
                                                        label={__(
                                                            `Background Color`,
                                                            "premium-blocks-for-gutenberg"
                                                        )}
                                                        colorValue={
                                                            playStyles?.[0]
                                                                ?.playBack
                                                        }
                                                        onColorChange={(
                                                            newvalue
                                                        ) =>
                                                            savePlayStyles({
                                                                playBack:
                                                                    newvalue,
                                                            })
                                                        }
                                                    />
                                                </Fragment>
                                            </InsideTab>
                                            <InsideTab
                                                tabTitle={__(
                                                    "Hover",
                                                    "premium-blocks-for-gutenberg"
                                                )}
                                            >
                                                <Fragment>
                                                    <PBGColorControl
                                                        label={__(
                                                            "Icon Hover Color",
                                                            "premium-blocks-for-gutenberg"
                                                        )}
                                                        colorValue={
                                                            playStyles?.[0]
                                                                ?.playHoverColor
                                                        }
                                                        onColorChange={(
                                                            newValue
                                                        ) =>
                                                            savePlayStyles({
                                                                playHoverColor:
                                                                    newValue,
                                                            })
                                                        }
                                                    />
                                                    <PBGColorControl
                                                        label={__(
                                                            "Icon Hover Background Color",
                                                            "premium-blocks-for-gutenberg"
                                                        )}
                                                        colorValue={
                                                            playStyles?.[0]
                                                                ?.playHoverBackColor
                                                        }
                                                        onColorChange={(
                                                            newValue
                                                        ) =>
                                                            savePlayStyles({
                                                                playHoverBackColor:
                                                                    newValue,
                                                            })
                                                        }
                                                    />
                                                </Fragment>
                                            </InsideTab>
                                        </InsideTabs>
                                        <PBGBorderControl
                                            label={__(
                                                "Border",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                            value={playBorder}
                                            onChange={(value) =>
                                                setAttributes({
                                                    playBorder: value,
                                                })
                                            }
                                            defaultValue={
                                                metadata.attributes.playBorder
                                                    .default
                                            }
                                        />
                                        <PBGSpacingControl
                                            label={__(
                                                "Padding",
                                                "premium-blocks-for-gutenberg"
                                            )}
                                            value={playPadding}
                                            onChange={(value) =>
                                                setAttributes({
                                                    playPadding: value,
                                                })
                                            }
                                            showUnits={true}
                                            responsive={true}
                                        />
                                    </Fragment>
                                )}
                            </AdvancedPanel>
                        </Fragment>
                        {overlay && (
                            <AdvancedPanel
                                title={__(
                                    "Video Description",
                                    "premium-blocks-for-gutenberg"
                                )}
                                className="premium-panel-body"
                                panelName={"pbg-videobox-description"}
                            >
                                <PBGResponsiveRangeControl
                                    label={__(
                                        "Vertical Position",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={verticalPos}
                                    onChange={(value) =>
                                        setAttributes({ verticalPos: value })
                                    }
                                    min={0}
                                    max={window.innerHeight / 2}
                                    showUnit={true}
                                    units={["px", "em", "%"]}
                                    defaultValue={
                                        metadata.attributes.verticalPos.default
                                    }
                                />
                                <PBGTypoControl
                                    value={videoDescTypography}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            videoDescTypography: newValue,
                                        })
                                    }
                                />
                                <PBGColorControl
                                    label={__(
                                        "Description Color",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    colorValue={descStyles?.[0]?.videoDescColor}
                                    onColorChange={(newValue) =>
                                        saveDescriptionStyles({
                                            videoDescColor: newValue,
                                        })
                                    }
                                />
                                <PBGColorControl
                                    label={__(
                                        `Background Color`,
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    colorValue={descStyles?.[0]?.videoDescBack}
                                    onColorChange={(newvalue) =>
                                        saveDescriptionStyles({
                                            videoDescBack: newvalue,
                                        })
                                    }
                                />
                                <PBGShadowControl
                                    label={__(
                                        "Text Shadow",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={descShadow}
                                    onChange={(value) =>
                                        setAttributes({ descShadow: value })
                                    }
                                />
                                <PBGSpacingControl
                                    label={__(
                                        "Padding",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    value={descPadding}
                                    onChange={(value) =>
                                        setAttributes({ descPadding: value })
                                    }
                                    showUnits={true}
                                    responsive={true}
                                />
                            </AdvancedPanel>
                        )}
                        <AdvancedPanel
                            title={__(
                                "Video Caption",
                                "premium-blocks-for-gutenberg"
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-videobox-caption"}
                        >
                            <PBGTypoControl
                                value={videoCaptionTypography}
                                onChange={(newValue) =>
                                    setAttributes({
                                        videoCaptionTypography: newValue,
                                    })
                                }
                            />
                            <PBGColorControl
                                label={__(
                                    "Color",
                                    "premium-blocks-for-gutenberg"
                                )}
                                colorValue={captionColor}
                                onColorChange={(newValue) =>
                                    setAttributes({
                                        captionColor: newValue,
                                    })
                                }
                            />
                            <PBGColorControl
                                label={__(
                                    `Background Color`,
                                    "premium-blocks-for-gutenberg"
                                )}
                                colorValue={captionBackColor}
                                onColorChange={(newvalue) => {
                                    setAttributes({
                                        captionBackColor: newvalue,
                                    });
                                }}
                            />
                            <PBGShadowControl
                                label={__(
                                    "Text Shadow",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={captionShadow}
                                onChange={(value) =>
                                    setAttributes({ captionShadow: value })
                                }
                            />
                            <PBGSpacingControl
                                label={__(
                                    "Padding",
                                    "premium-blocks-for-gutenberg"
                                )}
                                value={captionPadding}
                                onChange={(value) =>
                                    setAttributes({ captionPadding: value })
                                }
                                showUnits={true}
                                responsive={true}
                            />
                        </AdvancedPanel>
                    </InspectorTab>
                    <InspectorTab key={"advance"}></InspectorTab>
                </InspectorTabs>
            </InspectorControls>
        </Fragment>
    );
};

export default memo(Inspector);
