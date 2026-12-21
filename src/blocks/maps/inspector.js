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
    AdvancedPanel,
    PremiumMediaUpload,
    Icons,
    PBGToggleControl,
    PBGRangeControl,
    PBGColorControl,
    PBGTypoControl,
    PBGSpacingControl,
    PBGBorderControl,
    PBGShadowControl,
    PBGResponsiveRadioControl,
    PBGSelectControl,
    PBGTextControl,
} from "@pbg/components";
import metadata from "../../../blocks-config/maps/block.json";

const USE_JS_API = PremiumBlocksSettings.googleMaps.useJsApi || false;

const TYPES = [
    {
        value: "roadmap",
        label: __("Road Map", "premium-blocks-for-gutenberg"),
    },
    {
        value: "satellite",
        label: __("Satellite", "premium-blocks-for-gutenberg"),
    },
    ...(USE_JS_API
        ? [
              {
                  value: "terrain",
                  label: __("Terrain", "premium-blocks-for-gutenberg"),
              },
              {
                  value: "hybrid",
                  label: __("Hybrid", "premium-blocks-for-gutenberg"),
              },
          ]
        : []),
];

const ALIGN_OPTIONS = [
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

function Inspector({ attributes, setAttributes }) {
    const {
        mapId,
        mapStyle,
        mapType,
        height,
        zoom,
        mapTypeControl,
        zoomControl,
        fullscreenControl,
        streetViewControl,
        scrollwheel,
        centerLng,
        centerLat,
        markerDesc,
        markerTitle,
        markerOpen,
        mapMarker,
        markerIconUrl,
        markerIconId,
        markerCustom,
        titleColor,
        descColor,
        boxAlign,
        titleTypography,
        descriptionTypography,
        titleMargin,
        titlePadding,
        descriptionMargin,
        descriptionPadding,
        mapMargin,
        mapPadding,
        mapBorder,
        mapBoxShadow,
        maxWidth,
    } = attributes;

    return (
        <InspectorControls key="inspector-controls">
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        {...(USE_JS_API
                            ? {
                                  title: __(
                                      "Map",
                                      "premium-blocks-for-gutenberg",
                                  ),
                              }
                            : {})}
                        className="premium-panel-body"
                        panelName={"pbg-map-center-location"}
                        initialOpen={USE_JS_API ? false : true}
                    >
                        <p className="pbg-info-message">
                            {__(
                                "You can get your desired location coordinates from",
                                "premium-blocks-for-gutenberg",
                            )}
                            &nbsp;
                            <a
                                href="https://www.latlong.net/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {__("here", "premium-blocks-for-gutenberg")}
                            </a>
                        </p>
                        <PBGTextControl
                            label={__(
                                "Latitude",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={centerLat}
                            onChange={(newLat) =>
                                setAttributes({ centerLat: newLat })
                            }
                        />
                        <PBGTextControl
                            label={__(
                                "Longitude",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={centerLng}
                            onChange={(newLng) =>
                                setAttributes({ centerLng: newLng })
                            }
                        />
                        <PBGSelectControl
                            label={__(
                                "Map Type",
                                "premium-blocks-for-gutenberg",
                            )}
                            options={TYPES}
                            value={mapType}
                            onChange={(newType) =>
                                setAttributes({ mapType: newType })
                            }
                        />
                        <PBGRangeControl
                            label={__(
                                "Map Height",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={height}
                            onChange={(newSize) =>
                                setAttributes({ height: newSize })
                            }
                            min={10}
                            max={800}
                            defaultValue={metadata.attributes.height.default}
                        />
                        <PBGRangeControl
                            label={__("Zoom", "premium-blocks-for-gutenberg")}
                            value={zoom}
                            onChange={(newSize) =>
                                setAttributes({ zoom: newSize })
                            }
                            min={1}
                            max={14}
                            defaultValue={metadata.attributes.zoom.default}
                        />
                    </AdvancedPanel>
                    {USE_JS_API && (
                        <>
                            <AdvancedPanel
                                title={__(
                                    "Marker",
                                    "premium-blocks-for-gutenberg",
                                )}
                                className="premium-panel-body"
                                panelName={"pbg-map-marker"}
                            >
                                {
                                    <p className="pbg-info-message">
                                        {__(
                                            "For better performance and future compatibility, add a",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        &nbsp;
                                        <a
                                            href="https://developers.google.com/maps/documentation/javascript/map-ids/get-map-id"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {__(
                                                "Map ID",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                        </a>
                                        &nbsp;
                                        {__(
                                            "below to use the modern AdvancedMarker API and",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        &nbsp;
                                        <a
                                            href="https://developers.google.com/maps/documentation/javascript/cloud-customization#how-to-use"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {__(
                                                "Cloud-Based Maps Styling",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                        </a>
                                    </p>
                                }
                                <PBGTextControl
                                    label={__(
                                        "Map ID",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={mapId}
                                    onChange={(newMapId) =>
                                        setAttributes({
                                            mapId: newMapId,
                                        })
                                    }
                                />
                                <PBGToggleControl
                                    label={__(
                                        "Enable Marker",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    checked={mapMarker}
                                    onChange={(check) =>
                                        setAttributes({ mapMarker: check })
                                    }
                                />
                                {mapMarker && (
                                    <Fragment>
                                        <PBGTextControl
                                            label={__(
                                                "Marker Title",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={markerTitle}
                                            onChange={(newText) =>
                                                setAttributes({
                                                    markerTitle: newText,
                                                })
                                            }
                                        />
                                        <PBGTextControl
                                            label={__(
                                                "Marker Description",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={markerDesc}
                                            onChange={(newText) =>
                                                setAttributes({
                                                    markerDesc: newText,
                                                })
                                            }
                                            isTextarea={true}
                                        />
                                        <PBGToggleControl
                                            label={__(
                                                "Open Info Window by Default",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            checked={markerOpen}
                                            onChange={(newValue) =>
                                                setAttributes({
                                                    markerOpen: newValue,
                                                })
                                            }
                                        />
                                        <PBGToggleControl
                                            label={__(
                                                "Custom Marker Icon",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            checked={markerCustom}
                                            onChange={(check) =>
                                                setAttributes({
                                                    markerCustom: check,
                                                })
                                            }
                                        />
                                        {markerCustom && (
                                            <Fragment>
                                                <PremiumMediaUpload
                                                    type="image"
                                                    imageID={markerIconId}
                                                    imageURL={markerIconUrl}
                                                    onSelectMedia={(media) => {
                                                        setAttributes({
                                                            markerIconId:
                                                                media.id,
                                                            markerIconUrl:
                                                                media.url,
                                                        });
                                                    }}
                                                    onRemoveImage={() =>
                                                        setAttributes({
                                                            markerIconId:
                                                                undefined,
                                                            markerIconUrl:
                                                                undefined,
                                                        })
                                                    }
                                                />
                                                <PBGRangeControl
                                                    label={__(
                                                        "Size",
                                                        "premium-blocks-for-gutenberg",
                                                    )}
                                                    value={maxWidth}
                                                    onChange={(newSize) =>
                                                        setAttributes({
                                                            maxWidth: newSize,
                                                        })
                                                    }
                                                    min={1}
                                                    defaultValue={
                                                        metadata.attributes
                                                            .maxWidth.default
                                                    }
                                                />
                                            </Fragment>
                                        )}
                                    </Fragment>
                                )}
                            </AdvancedPanel>
                            <AdvancedPanel
                                title={__(
                                    "Controls",
                                    "premium-blocks-for-gutenberg",
                                )}
                                className="premium-panel-body"
                                panelName={"pbg-map-controls"}
                            >
                                <PBGToggleControl
                                    label={__(
                                        "Map Type Controls",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    checked={mapTypeControl}
                                    onChange={(check) =>
                                        setAttributes({ mapTypeControl: check })
                                    }
                                />
                                <PBGToggleControl
                                    label={__(
                                        "Zoom Controls",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    checked={zoomControl}
                                    onChange={(check) =>
                                        setAttributes({ zoomControl: check })
                                    }
                                />
                                <PBGToggleControl
                                    label={__(
                                        "Street View Control",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    checked={streetViewControl}
                                    onChange={(check) =>
                                        setAttributes({
                                            streetViewControl: check,
                                        })
                                    }
                                    help={
                                        streetViewControl
                                            ? __(
                                                  "This option works only in the 'Live Preview'.",
                                                  "premium-blocks-for-gutenberg",
                                              )
                                            : ""
                                    }
                                />
                                <PBGToggleControl
                                    label={__(
                                        "Full Screen Control",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    checked={fullscreenControl}
                                    onChange={(check) =>
                                        setAttributes({
                                            fullscreenControl: check,
                                        })
                                    }
                                />
                                <PBGToggleControl
                                    label={__(
                                        "Scroll Wheel Zoom",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    checked={scrollwheel}
                                    onChange={(check) =>
                                        setAttributes({ scrollwheel: check })
                                    }
                                />
                            </AdvancedPanel>
                            {!mapId && (
                                <AdvancedPanel
                                    title={__(
                                        "Map Style",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    className="premium-panel-body"
                                    panelName={"pbg-map-map-layout"}
                                >
                                    <p className="pbg-warning-message">
                                        {__(
                                            "Custom styles use the legacy Marker API. For future compatibility, we recommend using a Map ID for cloud-based maps styling instead. You can set the Map ID in the Marker panel above.",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                    </p>
                                    <PBGTextControl
                                        label={__(
                                            "JSON Code",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={mapStyle}
                                        help={
                                            <>
                                                {__(
                                                    "Get your custom styling from",
                                                    "premium-blocks-for-gutenberg",
                                                )}
                                                &nbsp;
                                                <a
                                                    href="https://snazzymaps.com/"
                                                    target="_blank"
                                                >
                                                    {__(
                                                        "Snazzy Maps",
                                                        "premium-blocks-for-gutenberg",
                                                    )}
                                                </a>
                                            </>
                                        }
                                        onChange={(newStyle) =>
                                            setAttributes({
                                                mapStyle: newStyle,
                                            })
                                        }
                                        isTextarea={true}
                                    />
                                </AdvancedPanel>
                            )}
                        </>
                    )}
                </InspectorTab>
                <InspectorTab key={"style"}>
                    {USE_JS_API && mapMarker && markerTitle && (
                        <AdvancedPanel
                            title={__("Title", "premium-blocks-for-gutenberg")}
                            className="premium-panel-body"
                            panelName={"pbg-map-title-style"}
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
                                colorValue={titleColor}
                                onColorChange={(newValue) =>
                                    setAttributes({
                                        titleColor: newValue,
                                    })
                                }
                            />
                            <PBGSpacingControl
                                label={__(
                                    "Margin",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={titleMargin}
                                onChange={(value) =>
                                    setAttributes({
                                        titleMargin: value,
                                    })
                                }
                                responsive={true}
                                showUnits={true}
                            />
                            <PBGSpacingControl
                                label={__(
                                    "Padding",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={titlePadding}
                                onChange={(value) =>
                                    setAttributes({
                                        titlePadding: value,
                                    })
                                }
                                responsive={true}
                                showUnits={true}
                            />
                        </AdvancedPanel>
                    )}
                    {USE_JS_API && mapMarker && markerDesc && (
                        <AdvancedPanel
                            title={__(
                                "Description",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-map-description-style"}
                        >
                            <PBGTypoControl
                                value={descriptionTypography}
                                onChange={(newValue) =>
                                    setAttributes({
                                        descriptionTypography: newValue,
                                    })
                                }
                            />
                            <PBGColorControl
                                label={__(
                                    "Text Color",
                                    "premium-blocks-for-gutenberg",
                                )}
                                colorValue={descColor}
                                onColorChange={(newValue) =>
                                    setAttributes({
                                        descColor: newValue,
                                    })
                                }
                            />
                            <PBGSpacingControl
                                label={__(
                                    "Margin",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={descriptionMargin}
                                onChange={(value) =>
                                    setAttributes({
                                        descriptionMargin: value,
                                    })
                                }
                                responsive={true}
                                showUnits={true}
                            />
                            <PBGSpacingControl
                                label={__(
                                    "Padding",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={descriptionPadding}
                                onChange={(value) =>
                                    setAttributes({
                                        descriptionPadding: value,
                                    })
                                }
                                responsive={true}
                                showUnits={true}
                            />
                            <PBGResponsiveRadioControl
                                label={__(
                                    "Align",
                                    "premium-blocks-for-gutenberg",
                                )}
                                choices={ALIGN_OPTIONS}
                                value={boxAlign}
                                onChange={(align) =>
                                    setAttributes({ boxAlign: align })
                                }
                                showIcons={true}
                            />
                        </AdvancedPanel>
                    )}
                    <AdvancedPanel
                        {...(USE_JS_API
                            ? {
                                  title: __(
                                      "Map",
                                      "premium-blocks-for-gutenberg",
                                  ),
                              }
                            : {})}
                        className="premium-panel-body"
                        panelName={"pbg-map-map-style"}
                        initialOpen={USE_JS_API ? false : true}
                    >
                        <PBGShadowControl
                            value={mapBoxShadow}
                            onChange={(value) =>
                                setAttributes({ mapBoxShadow: value })
                            }
                            boxShadow={true}
                        />
                        <PBGBorderControl
                            value={mapBorder}
                            onChange={(value) =>
                                setAttributes({ mapBorder: value })
                            }
                        />
                        <PBGSpacingControl
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            value={mapMargin}
                            onChange={(value) =>
                                setAttributes({ mapMargin: value })
                            }
                            responsive={true}
                            showUnits={true}
                        />
                        <PBGSpacingControl
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={mapPadding}
                            onChange={(value) =>
                                setAttributes({ mapPadding: value })
                            }
                            responsive={true}
                            showUnits={true}
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"advance"}></InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
}

export default memo(Inspector);
