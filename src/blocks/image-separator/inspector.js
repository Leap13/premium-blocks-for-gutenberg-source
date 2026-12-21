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
    PBGSelectControl,
    PBGToggleControl,
    PBGRangeControl,
    PBGResponsiveRadioControl,
    PBGFiltersControl,
    PBGLinkControl,
    PBGTextControl,
    PBGIconPicker,
    PremiumMediaUpload,
    PBGIconStyler,
} from "@pbg/components";
import { filterEmptyAttributes } from "@pbg/helpers";
import metadata from "../../../blocks-config/image-separator/block.json";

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
        iconAlign,
        imageURL,
        imageID,
        link,
        url,
        gutter,
        imgFilter,
        imgFilterHover,
        linkTarget,
        iconStyles,
        imgHeight,
        imgFit,
        imgMask,
        imgMaskID,
        imgMaskURL,
        maskSize,
        maskPosition,
        iconBorder,
        iconPadding,
        svgUrl,
        lottieURl,
        loop,
        reversedir,
        iconTypeSelect,
        selectedIcon,
        iconMargin,
        imgWidth,
        iconBG,
        iconColor,
        iconHoverBG,
        iconHoverColor,
        borderHoverColor,
        follow,
    } = attributes;

    const saveIconStyle = (value) => {
        const newUpdate = [{ ...iconStyles?.[0], ...value }];

        setAttributes({ iconStyles: filterEmptyAttributes(newUpdate) });
    };

    return (
        <InspectorControls>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-separator-layout"}
                    >
                        <PBGIconPicker
                            iconTypeSelect={iconTypeSelect}
                            imageID={imageID}
                            imageURL={imageURL}
                            selectedIcon={selectedIcon}
                            lottieURl={lottieURl}
                            loop={loop}
                            reversedir={reversedir}
                            svgUrl={svgUrl}
                            name="image-separator"
                            setAttributes={setAttributes}
                            iconTypes={iconTypes}
                            isDeselectable={false}
                        />
                        {iconTypeSelect === "img" && (
                            <Fragment>
                                <PBGSelectControl
                                    label={__(
                                        "Image Fit",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={imgFit}
                                    onChange={(newSelect) =>
                                        setAttributes({
                                            imgFit: newSelect,
                                        })
                                    }
                                    options={[
                                        {
                                            label: __(
                                                "Cover",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "cover",
                                        },
                                        {
                                            label: __(
                                                "Fill",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "fill",
                                        },
                                        {
                                            label: __(
                                                "Contain",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "contain",
                                        },
                                    ]}
                                />
                                <PBGToggleControl
                                    label={__(
                                        "Mask Image Shape",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    checked={imgMask}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            imgMask: newValue,
                                        })
                                    }
                                />
                                {imgMask && (
                                    <Fragment>
                                        <PremiumMediaUpload
                                            type="image"
                                            imageID={imgMaskID}
                                            imageURL={imgMaskURL}
                                            onSelectMedia={(media) => {
                                                setAttributes({
                                                    imgMaskID: media.id,
                                                    imgMaskURL: media.url,
                                                    imgTagWidth: media.width,
                                                    imgTagHeight: media.height,
                                                });
                                            }}
                                            onRemoveImage={() =>
                                                setAttributes({
                                                    imgMaskURL: undefined,
                                                    imgMaskID: undefined,
                                                    imgTagWidth: undefined,
                                                    imgTagHeight: undefined,
                                                })
                                            }
                                        />
                                        <PBGSelectControl
                                            label={__(
                                                "Mask Size",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={maskSize}
                                            onChange={(newSelect) =>
                                                setAttributes({
                                                    maskSize: newSelect,
                                                })
                                            }
                                            options={[
                                                {
                                                    label: __(
                                                        "Contain",
                                                        "premium-blocks-for-gutenberg",
                                                    ),
                                                    value: "contain",
                                                },
                                                {
                                                    label: __(
                                                        "Cover",
                                                        "premium-blocks-for-gutenberg",
                                                    ),
                                                    value: "cover",
                                                },
                                            ]}
                                        />
                                        <PBGSelectControl
                                            label={__(
                                                "Mask Position",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={maskPosition}
                                            onChange={(newSelect) =>
                                                setAttributes({
                                                    maskPosition: newSelect,
                                                })
                                            }
                                            options={[
                                                {
                                                    label: __(
                                                        "Center Center",
                                                        "premium-blocks-for-gutenberg",
                                                    ),
                                                    value: "center center",
                                                },
                                                {
                                                    label: __(
                                                        "Top Center",
                                                        "premium-blocks-for-gutenberg",
                                                    ),
                                                    value: "top center",
                                                },
                                                {
                                                    label: __(
                                                        "Bottom Center",
                                                        "premium-blocks-for-gutenberg",
                                                    ),
                                                    value: "bottom center",
                                                },
                                            ]}
                                        />
                                    </Fragment>
                                )}
                            </Fragment>
                        )}
                        <PBGRangeControl
                            label={__(
                                "Gutter (%)",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={gutter}
                            min={-500}
                            max={500}
                            onChange={(newValue) =>
                                setAttributes({
                                    gutter: newValue,
                                })
                            }
                            defaultValue={metadata.attributes.gutter.default}
                            help={__(
                                "-50% is default. Increase to push the image outside or decrease to pull the image inside.",
                                "premium-blocks-for-gutenberg",
                            )}
                        />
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
                        <PBGToggleControl
                            label={__("Link", "premium-blocks-for-gutenberg")}
                            checked={link}
                            onChange={(value) => setAttributes({ link: value })}
                        />
                        {link && (
                            <PBGLinkControl
                                value={url}
                                onChange={(newLink) =>
                                    setAttributes({ url: newLink })
                                }
                                target={linkTarget}
                                onChangeTarget={(newValue) =>
                                    setAttributes({
                                        linkTarget: newValue,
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
                        panelName={"pbg-separator-style"}
                    >
                        {iconTypeSelect === "img" && (
                            <InsideTabs>
                                <InsideTab
                                    tabTitle={__(
                                        "Normal",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <PBGFiltersControl
                                        value={imgFilter}
                                        onChange={(value) =>
                                            setAttributes({
                                                imgFilter: value,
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
                                    <PBGFiltersControl
                                        label={__(
                                            "Hover CSS Filters",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={imgFilterHover}
                                        onChange={(value) =>
                                            setAttributes({
                                                imgFilterHover: value,
                                            })
                                        }
                                    />
                                </InsideTab>
                            </InsideTabs>
                        )}
                        <PBGIconStyler
                            iconSize={imgWidth}
                            iconSetter="imgWidth"
                            iconPadding={iconPadding}
                            iconMargin={iconMargin}
                            iconBorder={iconBorder}
                            borderHoverColor={borderHoverColor}
                            imgWidth={imgWidth}
                            imgHeight={imgHeight}
                            iconTypeSelect={iconTypeSelect}
                            iconBG={iconBG}
                            iconColor={iconColor}
                            iconHoverBG={iconHoverBG}
                            iconHoverColor={iconHoverColor}
                            setAttributes={setAttributes}
                            advancedBorder={iconStyles?.[0]?.advancedBorder}
                        />
                        <PBGToggleControl
                            label={__(
                                "Advanced Border Radius",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={iconStyles?.[0]?.advancedBorder}
                            onChange={(value) =>
                                saveIconStyle({ advancedBorder: value })
                            }
                        />
                        <p className={"pbg-help-message"}>
                            {__(
                                "Apply custom radius values. Get the radius value from here ",
                                "premium-blocks-for-gutenberg",
                            )}
                            <a
                                target={"_blank"}
                                href={
                                    "https://9elements.github.io/fancy-border-radius/"
                                }
                            >
                                Here
                            </a>
                        </p>
                        {iconStyles?.[0]?.advancedBorder && (
                            <PBGTextControl
                                label={__(
                                    "Border Radius",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={iconStyles?.[0]?.advancedBorderValue}
                                onChange={(value) =>
                                    saveIconStyle({
                                        advancedBorderValue: value,
                                    })
                                }
                            />
                        )}
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"advance"}></InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
}

export default memo(Inspector);
