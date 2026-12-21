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
    PremiumMediaUpload,
    InsideTab,
    InsideTabs,
    AdvancedPanel,
    PBGRadioControl,
    PBGResponsiveRadioControl,
    PBGRangeControl,
    PBGResponsiveRangeControl,
    PBGSortControl,
    PBGTypoControl,
    PBGSelectControl,
    PBGTextControl,
    PBGColorControl,
    PBGBackgroundControl,
    PBGBorderControl,
    PBGSpacingControl,
    PBGShadowControl,
    PBGToggleControl,
    PBGIconPicker,
    PBGAdvancedSelectControl,
    PBGLinkControl,
    PBGFiltersControl,
} from "@pbg/components";
import { filterEmptyAttributes } from "@pbg/helpers";
import metadata from "../../../blocks-config/gallery/block.json";
import { getRelevantImageProps } from "./edit";

const Grid_Layout_Options = [
    {
        value: "fitRows",
        label: __("Even", "premium-blocks-for-gutenberg"),
    },
    {
        value: "masonry",
        label: __("Masonry", "premium-blocks-for-gutenberg"),
    },
    {
        value: "metro",
        label: __("Metro", "premium-blocks-for-gutenberg"),
    },
];

const Images_Fit_Options = [
    {
        value: "fill",
        label: __("Fill", "premium-blocks-for-gutenberg"),
    },
    {
        value: "cover",
        label: __("Cover", "premium-blocks-for-gutenberg"),
    },
];

const EFFECTS = [
    {
        value: "default",
        label: __("Style 1", "premium-blocks-for-gutenberg"),
    },
    {
        value: "style1",
        label: __("Style 2", "premium-blocks-for-gutenberg"),
    },
    {
        value: "style2",
        label: __("Style 3", "premium-blocks-for-gutenberg"),
    },
    {
        value: "style3",
        label: __("Style 4", "premium-blocks-for-gutenberg"),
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

const gradTypes = [
    {
        value: "linear",
        label: __("Linear", "premium-blocks-for-gutenberg"),
    },
    {
        value: "radial",
        label: __("Radial", "premium-blocks-for-gutenberg"),
    },
];

function Inspector({ attributes, setAttributes, setLoadMoreNum }) {
    const {
        repeaterCategory,
        repeaterMedia,
        layout,
        Height,
        columns,
        moreButton,
        moreButtonText,
        initalNumImg,
        btnAlign,
        imgToShow,
        thumbnail,
        imageSize,
        gradientLayer,
        backgroundColor,
        gradientLocationOne,
        gradientColorTwo,
        gradientLocationTwo,
        gradientPosition,
        gradientAngle,
        gradientType,
        gradientHeight,
        gradientPos,
        filterTab,
        firstFilter,
        firstCatLabel,
        shuffleImages,
        catAlign,
        imgSkin,
        imgGap,
        hoverEffect,
        linksIcon,
        contentAlign,
        generalBG,
        generalBorder,
        generalShadow,
        generalMargin,
        generalPadding,
        imgfilter,
        imgHoverfilter,
        imgBorder,
        imgShadow,
        imgMargin,
        imgPadding,
        titleTypography,
        titleColor,
        titleSpacing,
        descColor,
        descTypography,
        contentBG,
        contentBorder,
        contentShadow,
        contentBoxShadow,
        contentMargin,
        contentPadding,
        iconPosition,
        iconSize,
        iconColor,
        iconBG,
        iconBorder,
        iconShadow,
        iconMargin,
        iconPadding,
        iconColorHover,
        iconBGHover,
        iconBorderHover,
        iconShadowHover,
        iconMarginHover,
        iconPaddingHover,
        filterTypography,
        filterColor,
        filterBG,
        filterBorder,
        filterColorHover,
        filterBGHover,
        filterBorderHover,
        filterColorActive,
        filterBGActive,
        filterBorderActive,
        filterShadow,
        filterMargin,
        filterPadding,
        enableLightbox,
        skinHeight,
        lightBoxIcon,
        shuffleImagesLoad,
        btnTypography,
        btnColor,
        btnTextShadow,
        btnBG,
        btnBorder,
        btnBoxShadow,
        btnMargin,
        btnPadding,
        btnColorHover,
        btnBGHover,
        btnBorderHover,
        btnBoxShadowHover,
        btnMarginHover,
        btnPaddingHover,
        overlayColor,
    } = attributes;

    const renderCategoryTitle = () => {
        return repeaterCategory.map((item) =>
            item.label ? item.label : "Category",
        );
    };

    const renderCategorySettings = () => {
        return repeaterCategory.map((item, index) => (
            <PBGTextControl
                label={__("Category", "premium-blocks-for-gutenberg")}
                value={item.label}
                onChange={(value) => onFeatureChange("label", value, index)}
            />
        ));
    };

    const renderImageTitle = () => {
        return repeaterMedia.map((item) =>
            item.imgTitle ? item.imgTitle : "Image",
        );
    };

    const renderImageSettings = () => {
        return repeaterMedia.map((value, newIndex) => (
            <Fragment>
                <PremiumMediaUpload
                    type="image"
                    imageID={value.media?.id}
                    imageURL={value.media?.url}
                    onSelectMedia={(media) => {
                        onRepeaterChange(
                            "repeaterMedia",
                            "media",
                            media,
                            newIndex,
                        );
                    }}
                    onRemoveImage={() => {
                        onRepeaterChange(
                            "repeaterMedia",
                            "media",
                            {},
                            newIndex,
                        );
                    }}
                />
                {layout === "metro" && (
                    <Fragment>
                        <PBGResponsiveRangeControl
                            label={__("Width", "premium-blocks-for-gutenberg")}
                            value={value.width}
                            onChange={(value) =>
                                onRepeaterChange(
                                    "repeaterMedia",
                                    "width",
                                    value,
                                    newIndex,
                                )
                            }
                            min={1}
                            max={12}
                            step={1}
                            defaultValue={{
                                Desktop: 4,
                                Tablet: undefined,
                                Mobile: undefined,
                            }}
                        />
                        <PBGResponsiveRangeControl
                            label={__("Height", "premium-blocks-for-gutenberg")}
                            value={value.height}
                            onChange={(value) =>
                                onRepeaterChange(
                                    "repeaterMedia",
                                    "height",
                                    value,
                                    newIndex,
                                )
                            }
                            min={1}
                            max={12}
                            step={1}
                            defaultValue={{
                                Desktop: 4,
                                Tablet: undefined,
                                Mobile: undefined,
                            }}
                        />
                    </Fragment>
                )}
                <PBGToggleControl
                    label={__(
                        "Get Title/Description From Media Library",
                        "premium-blocks-for-gutenberg",
                    )}
                    checked={value.getFromMedia}
                    onChange={(value) =>
                        onRepeaterChange(
                            "repeaterMedia",
                            "getFromMedia",
                            value,
                            newIndex,
                        )
                    }
                />
                {!value.getFromMedia && (
                    <Fragment>
                        <PBGTextControl
                            label={__("Title", "premium-blocks-for-gutenberg")}
                            value={value.imgTitle}
                            onChange={(value) =>
                                onRepeaterChange(
                                    "repeaterMedia",
                                    "imgTitle",
                                    value,
                                    newIndex,
                                )
                            }
                        />
                        <PBGTextControl
                            label={__(
                                "Description",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={value.imgDesc}
                            onChange={(value) =>
                                onRepeaterChange(
                                    "repeaterMedia",
                                    "imgDesc",
                                    value,
                                    newIndex,
                                )
                            }
                        />
                    </Fragment>
                )}

                {filterTab && (
                    <Fragment>
                        <PBGAdvancedSelectControl
                            value={
                                value.Category && value.Category.length > 0
                                    ? JSON.parse(value.Category)
                                    : ""
                            }
                            options={repeaterCategory}
                            label={__(
                                "Select Category",
                                "premium-blocks-for-gutenberg",
                            )}
                            onChange={(option) =>
                                onRepeaterChange(
                                    "repeaterMedia",
                                    "Category",
                                    JSON.stringify(option),
                                    newIndex,
                                )
                            }
                            isMulti={true}
                            isResponsive={false}
                        />
                    </Fragment>
                )}
                <Fragment>
                    <PBGLinkControl
                        value={value.imageLinkUrl}
                        onChange={(value) =>
                            onRepeaterChange(
                                "repeaterMedia",
                                "imageLinkUrl",
                                value,
                                newIndex,
                            )
                        }
                        target={value.imageLinkTarget}
                        onChangeTarget={(value) =>
                            onRepeaterChange(
                                "repeaterMedia",
                                "imageLinkTarget",
                                value,
                                newIndex,
                            )
                        }
                        follow={value.imageLinkFollow}
                        onChangeFollow={(value) =>
                            onRepeaterChange(
                                "repeaterMedia",
                                "imageLinkFollow",
                                value,
                                newIndex,
                            )
                        }
                        help={__(
                            "This option works only in the 'Live Preview'.",
                            "premium-blocks-for-gutenberg",
                        )}
                    />
                    <PBGToggleControl
                        label={__(
                            "Whole Image Link",
                            "premium-blocks-for-gutenberg",
                        )}
                        checked={value.imageLink ?? false}
                        onChange={(value) =>
                            onRepeaterChange(
                                "repeaterMedia",
                                "imageLink",
                                value,
                                newIndex,
                            )
                        }
                        help={__(
                            "This option works only in the 'Live Preview'.",
                            "premium-blocks-for-gutenberg",
                        )}
                    />
                    <PBGToggleControl
                        label={__(
                            "Whole Image Lightbox",
                            "premium-blocks-for-gutenberg",
                        )}
                        checked={value.wholeLightbox ?? false}
                        onChange={(value) =>
                            onRepeaterChange(
                                "repeaterMedia",
                                "wholeLightbox",
                                value,
                                newIndex,
                            )
                        }
                        help={__(
                            "This option works only in the 'Live Preview'.",
                            "premium-blocks-for-gutenberg",
                        )}
                    />
                </Fragment>
            </Fragment>
        ));
    };

    const onRepeaterChange = (itemsArrayName, attr, newValue, index) => {
        let finalValue =
            newValue === null
                ? !attributes[itemsArrayName][index]?.[attr]
                : newValue;

        if (attr === "media" && finalValue?.url) {
            finalValue = getRelevantImageProps(finalValue, imageSize);
        }

        const updatedItems = [...attributes[itemsArrayName]];
        updatedItems[index] = { ...updatedItems[index], [attr]: finalValue };

        setAttributes({
            [itemsArrayName]: filterEmptyAttributes(updatedItems),
        });
    };

    const onFeatureChange = (key, value, position) => {
        const newItems = [...attributes.repeaterCategory];

        newItems[position][key] = value;
        let newValue = value.toLowerCase();
        newValue = value.replaceAll(" ", "-");
        newValue = newValue.replaceAll(",-", " eb-filter-img-");
        newValue = newValue.replaceAll(",", "comma");
        newValue = newValue.replaceAll("&", "and");
        newValue = newValue.replaceAll("+", "plus");
        newValue = newValue.replaceAll("amp;", "");
        newValue = newValue.replaceAll("/", "slash");
        newValue = newValue.replaceAll("'", "apostrophe");
        newValue = newValue.replaceAll('"', "apostrophe");
        newValue = newValue.replaceAll(".", "-");
        newValue = newValue.replaceAll("~", "tilde");
        newValue = newValue.replaceAll("!", "exclamation");
        newValue = newValue.replaceAll("@", "at");
        newValue = newValue.replaceAll("#", "hash");
        newValue = newValue.replaceAll("(", "parenthesis");
        newValue = newValue.replaceAll(")", "parenthesis");
        newValue = newValue.replaceAll("=", "equal");
        newValue = newValue.replaceAll(";", "semicolon");
        newValue = newValue.replaceAll(":", "colon");
        newValue = newValue.replaceAll("<", "lessthan");
        newValue = newValue.replaceAll(">", "greaterthan");
        newValue = newValue.replaceAll("|", "pipe");
        newValue = newValue.replaceAll("\\", "backslash");
        newValue = newValue.replaceAll("^", "caret");
        newValue = newValue.replaceAll("*", "asterisk");
        newValue = newValue.replaceAll("$", "dollar");
        newValue = newValue.replaceAll("`", "backtick");
        newValue = newValue.replaceAll("[", "bracket");
        newValue = newValue.replaceAll("]", "bracket");
        newValue = newValue.replaceAll("{", "curlybracket");
        newValue = newValue.replaceAll("}", "curlybracket");
        newValue = newValue.replaceAll("?", "questionmark");

        newItems[position]["value"] = newValue;

        setAttributes({ repeaterCategory: newItems });
    };

    const removeItem = (index, repeater, label) => {
        const updatedItems = repeater.filter((_, i) => i !== index);
        setAttributes({ [label]: updatedItems });
    };

    const addNewItem = () => {
        const items = [
            ...repeaterMedia,
            {
                media: {
                    id: repeaterMedia.length + 1,
                    url: PremiumBlocksSettings.defaultAuthImg,
                },
                width: {
                    Desktop: 4,
                    Tablet: undefined,
                    Mobile: undefined,
                },
                height: {
                    Desktop: 4,
                    Tablet: undefined,
                    Mobile: undefined,
                },
                getFromMedia: false,
                imgTitle: `Image #${repeaterMedia.length + 1}`,
                imgDesc: undefined,
                imageLink: false,
                wholeLightbox: false,
                imageLinkUrl: undefined,
                imageLinkTarget: false,
                imageLinkFollow: false,
                Category: "[]",
            },
        ];
        setAttributes({ repeaterMedia: items });
    };

    // add filter item
    const onFilterAdd = () => {
        const filterItems = [
            ...repeaterCategory,
            {
                value: `filter-item`,
                label: `Filter Item #${repeaterCategory.length + 1}`,
            },
        ];

        setAttributes({ repeaterCategory: filterItems });
    };

    return (
        <InspectorControls key="inspector">
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        title={__(
                            "General Settings",
                            "premium-blocks-for-gutenberg",
                        )}
                        className={`premium-panel-body premium-stretch-section`}
                        panelName={"pbg-gallery-general-settings"}
                    >
                        <PBGSelectControl
                            label={__("Layout", "premium-blocks-for-gutenberg")}
                            value={layout}
                            options={Grid_Layout_Options}
                            onChange={(value) =>
                                setAttributes({ layout: value })
                            }
                        />
                        {layout === "fitRows" && (
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Height",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={Height}
                                min={0}
                                max={1600}
                                onChange={(newValue) =>
                                    setAttributes({
                                        Height: newValue,
                                    })
                                }
                                defaultValue={
                                    metadata.attributes.Height.default
                                }
                                showUnit={true}
                                units={["px", "%", "vw"]}
                            />
                        )}
                        {(layout === "fitRows" || layout === "metro") && (
                            <PBGSelectControl
                                label={__(
                                    "Image Fit",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={thumbnail}
                                options={Images_Fit_Options}
                                onChange={(value) =>
                                    setAttributes({ thumbnail: value })
                                }
                            />
                        )}
                        <PBGSelectControl
                            label={__(
                                "Image Size",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={imageSize}
                            options={PremiumBlocksSettings.image_sizes}
                            onChange={(value) =>
                                setAttributes({ imageSize: value })
                            }
                        />
                        {layout !== "metro" && (
                            <PBGAdvancedSelectControl
                                value={columns}
                                label={__(
                                    "Columns",
                                    "premium-blocks-for-gutenberg",
                                )}
                                options={[
                                    {
                                        value: "100%",
                                        label: __(
                                            "1 Column",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                    },
                                    {
                                        value: "50%",
                                        label: __(
                                            "2 Column",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                    },
                                    {
                                        value: "33.33%",
                                        label: __(
                                            "3 Column",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                    },
                                    {
                                        value: "25%",
                                        label: __(
                                            "4 Column",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                    },
                                    {
                                        value: "20%",
                                        label: __(
                                            "5 Column",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                    },
                                    {
                                        value: "16.66%",
                                        label: __(
                                            "6 Column",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                    },
                                    {
                                        value: "8.33%",
                                        label: __(
                                            "12 Column",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                    },
                                ]}
                                onChange={(variable) =>
                                    setAttributes({ columns: variable })
                                }
                            />
                        )}
                        {!shuffleImagesLoad && (
                            <PBGToggleControl
                                label={__("Show More Button")}
                                checked={moreButton}
                                onChange={(value) =>
                                    setAttributes({ moreButton: value })
                                }
                                {...(moreButton
                                    ? {
                                          help: __(
                                              `Requires number of images greater than ${initalNumImg}`,
                                              "premium-blocks-for-gutenberg",
                                          ),
                                      }
                                    : {})}
                            />
                        )}
                        {moreButton && (
                            <Fragment>
                                <PBGTextControl
                                    label={__(
                                        "Button Text",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={moreButtonText}
                                    onChange={(value) =>
                                        setAttributes({
                                            moreButtonText: value,
                                        })
                                    }
                                />
                                <PBGRangeControl
                                    label={__("Initial Number Of Images")}
                                    value={initalNumImg}
                                    onChange={(value) => {
                                        setAttributes({
                                            initalNumImg: value,
                                        });
                                        setLoadMoreNum(0);
                                    }}
                                    min={1}
                                    defaultValue={
                                        metadata.attributes.initalNumImg.default
                                    }
                                    help={__(
                                        "Set the minimum number of images before showing load more button ",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                />
                                <PBGRangeControl
                                    label={__("Images To Show")}
                                    value={imgToShow}
                                    onChange={(value) =>
                                        setAttributes({
                                            imgToShow: value,
                                        })
                                    }
                                    defaultValue={
                                        metadata.attributes.imgToShow.default
                                    }
                                    help={__(
                                        "Set the minimum number of images to show with each click ",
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
                                    value={btnAlign}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            btnAlign: newValue,
                                        })
                                    }
                                    showIcons={true}
                                />
                                <PBGToggleControl
                                    label={__("Gradient Layer")}
                                    checked={gradientLayer}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            gradientLayer: newValue,
                                        })
                                    }
                                    help={__(
                                        "Adds a gradient color on top of the grid container.",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                />
                                {gradientLayer && (
                                    <Fragment>
                                        <PBGColorControl
                                            label={__(
                                                "Gradient Color 1",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            colorValue={backgroundColor}
                                            colorDefault={
                                                metadata.attributes
                                                    .backgroundColor.default
                                            }
                                            onColorChange={(value) =>
                                                setAttributes({
                                                    backgroundColor: value,
                                                })
                                            }
                                        />
                                        <PBGRangeControl
                                            label={__(
                                                "Location",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={gradientLocationOne}
                                            onChange={(value) =>
                                                setAttributes({
                                                    gradientLocationOne: value,
                                                })
                                            }
                                            defaultValue={
                                                metadata.attributes
                                                    .gradientLocationOne.default
                                            }
                                        />
                                        <PBGColorControl
                                            label={__(
                                                "Gradient Color 2",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            colorValue={gradientColorTwo}
                                            colorDefault={
                                                metadata.attributes
                                                    .gradientColorTwo.default
                                            }
                                            onColorChange={(value) =>
                                                setAttributes({
                                                    gradientColorTwo: value,
                                                })
                                            }
                                        />
                                        <PBGRangeControl
                                            label={__(
                                                "Location",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={gradientLocationTwo}
                                            onChange={(value) =>
                                                setAttributes({
                                                    gradientLocationTwo: value,
                                                })
                                            }
                                            defaultValue={
                                                metadata.attributes
                                                    .gradientLocationTwo.default
                                            }
                                        />
                                        <PBGRadioControl
                                            label={__(
                                                "Gradient Type",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={gradientType}
                                            onChange={(value) =>
                                                setAttributes({
                                                    gradientType: value,
                                                })
                                            }
                                            choices={gradTypes}
                                            isDeselectable={false}
                                            isBlock={false}
                                            isSmall={true}
                                        />
                                        {"radial" !== gradientType && (
                                            <PBGRangeControl
                                                label={__(
                                                    "Gradient Angle",
                                                    "premium-blocks-for-gutenberg",
                                                )}
                                                value={gradientAngle}
                                                onChange={(value) =>
                                                    setAttributes({
                                                        gradientAngle: value,
                                                    })
                                                }
                                                defaultValue={
                                                    metadata.attributes
                                                        .gradientAngle.default
                                                }
                                                min={0}
                                                max={360}
                                            />
                                        )}
                                        {"radial" === gradientType && (
                                            <PBGSelectControl
                                                label={__(
                                                    "Gradient Position",
                                                    "premium-blocks-for-gutenberg",
                                                )}
                                                value={gradientPosition}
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
                                                    setAttributes({
                                                        gradientPosition: value,
                                                    })
                                                }
                                            />
                                        )}
                                        <PBGResponsiveRangeControl
                                            label={__(
                                                "Height",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={gradientHeight}
                                            min={0}
                                            max={1600}
                                            onChange={(newValue) =>
                                                setAttributes({
                                                    gradientHeight: newValue,
                                                })
                                            }
                                            defaultValue={
                                                metadata.attributes
                                                    .gradientHeight.default
                                            }
                                            showUnit={true}
                                            units={["px", "%", "vw"]}
                                        />
                                        <PBGResponsiveRangeControl
                                            label={__(
                                                "Position",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={gradientPos}
                                            min={0}
                                            max={1600}
                                            onChange={(newValue) =>
                                                setAttributes({
                                                    gradientPos: newValue,
                                                })
                                            }
                                            defaultValue={
                                                metadata.attributes.gradientPos
                                                    .default
                                            }
                                            showUnit={true}
                                            units={["px", "%", "vw"]}
                                        />
                                    </Fragment>
                                )}
                            </Fragment>
                        )}
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Categories", "premium-blocks-for-gutenberg")}
                        className={`premium-panel-body premium-stretch-section`}
                        panelName={"pbg-gallery-categories"}
                    >
                        <PBGToggleControl
                            label={__(
                                "Filter Tabs",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={filterTab}
                            onChange={(value) =>
                                setAttributes({
                                    filterTab: value,
                                })
                            }
                        />
                        {filterTab && (
                            <Fragment>
                                <PBGToggleControl
                                    label={__(
                                        "First Filter",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    checked={firstFilter}
                                    onChange={(value) =>
                                        setAttributes({
                                            firstFilter: value,
                                        })
                                    }
                                />
                                {firstFilter && (
                                    <PBGTextControl
                                        label={__(
                                            "First Filter Label",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={firstCatLabel}
                                        onChange={(value) =>
                                            setAttributes({
                                                firstCatLabel: value,
                                            })
                                        }
                                    />
                                )}
                                <PBGSortControl
                                    items={repeaterCategory}
                                    itemTitle={renderCategoryTitle()}
                                    itemSettings={renderCategorySettings()}
                                    onAddItem={onFilterAdd}
                                    onDeleteItem={(index) =>
                                        removeItem(
                                            index,
                                            repeaterCategory,
                                            "repeaterCategory",
                                        )
                                    }
                                    onSortEnd={(sorted) =>
                                        setAttributes({
                                            repeaterCategory: sorted,
                                        })
                                    }
                                    showDuplicate={false}
                                />
                                <PBGToggleControl
                                    label={__(
                                        "Shuffle Images on Filter Click",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    checked={shuffleImages}
                                    onChange={(value) =>
                                        setAttributes({ shuffleImages: value })
                                    }
                                    help={__(
                                        "This option works only in the 'Live Preview'.",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                />
                                <PBGResponsiveRadioControl
                                    label={__(
                                        "Category Alignment",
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
                                    value={catAlign}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            catAlign: newValue,
                                        })
                                    }
                                    showIcons={true}
                                />
                            </Fragment>
                        )}
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Images", "premium-blocks-for-gutenberg")}
                        className={`premium-panel-body premium-stretch-section`}
                        panelName={"pbg-gallery-images"}
                    >
                        <PBGSortControl
                            items={repeaterMedia}
                            itemTitle={renderImageTitle()}
                            itemSettings={renderImageSettings()}
                            onAddItem={addNewItem}
                            onDeleteItem={(index) =>
                                removeItem(
                                    index,
                                    repeaterMedia,
                                    "repeaterMedia",
                                )
                            }
                            onSortEnd={(sorted) =>
                                setAttributes({
                                    repeaterMedia: sorted,
                                })
                            }
                            showDuplicate={false}
                        />
                        {!moreButton && (
                            <PBGToggleControl
                                label={__(
                                    "Shuffle Images on Page Load",
                                    "premium-blocks-for-gutenberg",
                                )}
                                checked={shuffleImagesLoad}
                                onChange={(value) =>
                                    setAttributes({ shuffleImagesLoad: value })
                                }
                                help={__(
                                    "This option works only in the 'Live Preview'.",
                                    "premium-blocks-for-gutenberg",
                                )}
                            />
                        )}
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__(
                            "Display Options",
                            "premium-blocks-for-gutenberg",
                        )}
                        className={`premium-panel-body premium-stretch-section`}
                        panelName={"pbg-gallery-display-options"}
                    >
                        <PBGResponsiveRangeControl
                            label={__(
                                "Image Gap",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={imgGap}
                            min={0}
                            max={100}
                            onChange={(newValue) =>
                                setAttributes({ imgGap: newValue })
                            }
                            showUnit={true}
                            defaultValue={metadata.attributes.imgGap.default}
                        />
                        <PBGSelectControl
                            label={__(
                                "Image Style",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={imgSkin}
                            onChange={(newEffect) =>
                                setAttributes({ imgSkin: newEffect })
                            }
                            options={EFFECTS}
                        />
                        {imgSkin === "style1" && (
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Caption Offset",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={skinHeight}
                                min={0}
                                max={700}
                                onChange={(newValue) =>
                                    setAttributes({ skinHeight: newValue })
                                }
                                showUnit={true}
                                units={["px", "em", "%"]}
                                defaultValue={
                                    metadata.attributes.skinHeight.default
                                }
                            />
                        )}
                        <PBGSelectControl
                            label={__(
                                "Image Effect",
                                "premium-blocks-for-gutenberg",
                            )}
                            options={HOVER}
                            value={hoverEffect}
                            onChange={(newEffect) =>
                                setAttributes({
                                    hoverEffect: newEffect,
                                })
                            }
                        />
                        <PBGIconPicker
                            label={__(
                                "Link Icon",
                                "premium-blocks-for-gutenberg",
                            )}
                            iconTypeSelect={"icon"}
                            selectedIconSetter={"linksIcon"}
                            selectedIcon={linksIcon}
                            setAttributes={setAttributes}
                        />
                        <p className="pbg-help-message">
                            {__(
                                "The icon appears on hover when the image has 'URL' set in its settings.",
                                "premium-blocks-for-gutenberg",
                            )}
                        </p>
                        <PBGResponsiveRadioControl
                            label={__(
                                "Content Alignment",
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
                            value={contentAlign}
                            onChange={(newValue) =>
                                setAttributes({
                                    contentAlign: newValue,
                                })
                            }
                            showIcons={true}
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Lightbox", "premium-blocks-for-gutenberg")}
                        className={`premium-panel-body premium-stretch-section`}
                        panelName={"pbg-gallery-lightbox"}
                    >
                        <PBGToggleControl
                            label={__(
                                "Lightbox",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={enableLightbox}
                            onChange={(value) =>
                                setAttributes({ enableLightbox: value })
                            }
                            help={__(
                                "This option works only in the 'Live Preview'.",
                                "premium-blocks-for-gutenberg",
                            )}
                        />
                        {enableLightbox && (
                            <PBGIconPicker
                                label={__(
                                    "Lightbox Icon",
                                    "premium-blocks-for-gutenberg",
                                )}
                                iconTypeSelect={"icon"}
                                selectedIconSetter={"lightBoxIcon"}
                                selectedIcon={lightBoxIcon}
                                setAttributes={setAttributes}
                            />
                        )}
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"style"}>
                    <AdvancedPanel
                        title={__("General", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-gallery-general-style"}
                    >
                        <PBGBackgroundControl
                            value={generalBG}
                            onChange={(value) =>
                                setAttributes({ generalBG: value })
                            }
                            defaultValue={metadata.attributes.generalBG.default}
                        />
                        <PBGBorderControl
                            label={__("Border", "premium-blocks-for-gutenberg")}
                            value={generalBorder}
                            onChange={(value) =>
                                setAttributes({ generalBorder: value })
                            }
                        />
                        <PBGShadowControl
                            boxShadow={true}
                            value={generalShadow}
                            onChange={(value) =>
                                setAttributes({ generalShadow: value })
                            }
                        />
                        <PBGSpacingControl
                            value={generalMargin}
                            responsive={true}
                            showUnits={true}
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            onChange={(value) =>
                                setAttributes({ generalMargin: value })
                            }
                        />
                        <PBGSpacingControl
                            value={generalPadding}
                            responsive={true}
                            showUnits={true}
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            onChange={(value) =>
                                setAttributes({ generalPadding: value })
                            }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Image", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-gallery-image-style"}
                    >
                        <PBGColorControl
                            label={__(
                                "Hover Overlay Color",
                                "premium-blocks-for-gutenberg",
                            )}
                            colorValue={overlayColor}
                            onColorChange={(newValue) =>
                                setAttributes({
                                    overlayColor: newValue,
                                })
                            }
                        />
                        <InsideTabs>
                            <InsideTab
                                tabTitle={__(
                                    "Normal",
                                    "premium-blocks-for-gutenberg",
                                )}
                            >
                                <PBGFiltersControl
                                    value={imgfilter}
                                    onChange={(value) =>
                                        setAttributes({
                                            imgfilter: value,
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
                                    value={imgHoverfilter}
                                    onChange={(value) =>
                                        setAttributes({
                                            imgHoverfilter: value,
                                        })
                                    }
                                />
                            </InsideTab>
                        </InsideTabs>
                        <PBGBorderControl
                            label={__("Border", "premium-blocks-for-gutenberg")}
                            value={imgBorder}
                            onChange={(value) =>
                                setAttributes({ imgBorder: value })
                            }
                        />
                        <PBGShadowControl
                            boxShadow={true}
                            value={imgShadow}
                            onChange={(value) =>
                                setAttributes({ imgShadow: value })
                            }
                        />
                        <PBGSpacingControl
                            value={imgMargin}
                            responsive={true}
                            showUnits={true}
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            onChange={(value) =>
                                setAttributes({ imgMargin: value })
                            }
                        />
                        <PBGSpacingControl
                            value={imgPadding}
                            responsive={true}
                            showUnits={true}
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            onChange={(value) =>
                                setAttributes({ imgPadding: value })
                            }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__(
                            "Title / Description",
                            "premium-blocks-for-gutenberg",
                        )}
                        className="premium-panel-body"
                        panelName={"pbg-gallery-title-style"}
                    >
                        <InsideTabs>
                            <InsideTab
                                tabTitle={__(
                                    "Title",
                                    "premium-blocks-for-gutenberg",
                                )}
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
                                        "Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={titleColor}
                                    onColorChange={(newValue) =>
                                        setAttributes({ titleColor: newValue })
                                    }
                                />
                                <PBGResponsiveRangeControl
                                    label={__(
                                        "Spacing",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={titleSpacing}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            titleSpacing: newValue,
                                        })
                                    }
                                    min={0}
                                    max={360}
                                    step={1}
                                    defaultValue={
                                        metadata.attributes.titleSpacing.default
                                    }
                                />
                            </InsideTab>
                            <InsideTab
                                tabTitle={__(
                                    "Description",
                                    "premium-blocks-for-gutenberg",
                                )}
                            >
                                <PBGColorControl
                                    label={__(
                                        "Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={descColor}
                                    onColorChange={(newValue) =>
                                        setAttributes({ descColor: newValue })
                                    }
                                />
                                <PBGTypoControl
                                    value={descTypography}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            descTypography: newValue,
                                        })
                                    }
                                />
                            </InsideTab>
                            <InsideTab
                                tabTitle={__(
                                    "Container",
                                    "premium-blocks-for-gutenberg",
                                )}
                            >
                                <PBGBackgroundControl
                                    value={contentBG}
                                    onChange={(value) =>
                                        setAttributes({ contentBG: value })
                                    }
                                    defaultValue={
                                        metadata.attributes.contentBG.default
                                    }
                                />
                                <PBGBorderControl
                                    label={__(
                                        "Border",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={contentBorder}
                                    onChange={(value) =>
                                        setAttributes({ contentBorder: value })
                                    }
                                />
                                <PBGShadowControl
                                    label={__(
                                        "Text Shadow",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={contentShadow}
                                    onChange={(value) =>
                                        setAttributes({ contentShadow: value })
                                    }
                                />
                                <PBGShadowControl
                                    boxShadow={true}
                                    value={contentBoxShadow}
                                    onChange={(value) =>
                                        setAttributes({
                                            contentBoxShadow: value,
                                        })
                                    }
                                />
                                <PBGSpacingControl
                                    value={contentMargin}
                                    responsive={true}
                                    showUnits={true}
                                    label={__(
                                        "Margin",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    onChange={(value) =>
                                        setAttributes({ contentMargin: value })
                                    }
                                />
                                <PBGSpacingControl
                                    value={contentPadding}
                                    responsive={true}
                                    showUnits={true}
                                    label={__(
                                        "Padding",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    onChange={(value) =>
                                        setAttributes({ contentPadding: value })
                                    }
                                />
                            </InsideTab>
                        </InsideTabs>
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Icons", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-gallery-icon-style"}
                    >
                        {imgSkin !== "style2" && (
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Position",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={iconPosition}
                                onChange={(newValue) =>
                                    setAttributes({ iconPosition: newValue })
                                }
                                showUnit={true}
                                units={["px", "em", "%"]}
                                min={0}
                                max={360}
                                step={1}
                                defaultValue={
                                    metadata.attributes.iconPosition.default
                                }
                            />
                        )}

                        <PBGResponsiveRangeControl
                            label={__("Size", "premium-blocks-for-gutenberg")}
                            value={iconSize}
                            onChange={(newValue) =>
                                setAttributes({ iconSize: newValue })
                            }
                            showUnit={true}
                            units={["px", "em", "%"]}
                            min={0}
                            max={360}
                            step={1}
                            defaultValue={metadata.attributes.iconSize.default}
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
                                        "Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={iconColor}
                                    onColorChange={(newValue) =>
                                        setAttributes({
                                            iconColor: newValue,
                                        })
                                    }
                                />
                                <PBGColorControl
                                    label={__(
                                        "Background Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={iconBG}
                                    onColorChange={(newValue) =>
                                        setAttributes({
                                            iconBG: newValue,
                                        })
                                    }
                                />
                                <PBGBorderControl
                                    label={__(
                                        "Border",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={iconBorder}
                                    onChange={(value) =>
                                        setAttributes({ iconBorder: value })
                                    }
                                />

                                <PBGShadowControl
                                    boxShadow={true}
                                    value={iconShadow}
                                    onChange={(value) =>
                                        setAttributes({ iconShadow: value })
                                    }
                                />
                                <PBGSpacingControl
                                    value={iconMargin}
                                    responsive={true}
                                    showUnits={true}
                                    label={__(
                                        "Margin",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    onChange={(value) =>
                                        setAttributes({ iconMargin: value })
                                    }
                                />
                                <PBGSpacingControl
                                    value={iconPadding}
                                    responsive={true}
                                    showUnits={true}
                                    label={__(
                                        "Padding",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    onChange={(value) =>
                                        setAttributes({
                                            iconPadding: value,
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
                                        "Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={iconColorHover}
                                    onColorChange={(newValue) =>
                                        setAttributes({
                                            iconColorHover: newValue,
                                        })
                                    }
                                />
                                <PBGColorControl
                                    label={__(
                                        "Background Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={iconBGHover}
                                    onColorChange={(newValue) =>
                                        setAttributes({
                                            iconBGHover: newValue,
                                        })
                                    }
                                />
                                <PBGBorderControl
                                    label={__(
                                        "Border",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={iconBorderHover}
                                    onChange={(value) =>
                                        setAttributes({
                                            iconBorderHover: value,
                                        })
                                    }
                                />
                                <PBGShadowControl
                                    boxShadow={true}
                                    value={iconShadowHover}
                                    onChange={(value) =>
                                        setAttributes({
                                            iconShadowHover: value,
                                        })
                                    }
                                />
                                <PBGSpacingControl
                                    value={iconMarginHover}
                                    responsive={true}
                                    showUnits={true}
                                    label={__(
                                        "Margin",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    onChange={(value) =>
                                        setAttributes({
                                            iconMarginHover: value,
                                        })
                                    }
                                />
                                <PBGSpacingControl
                                    value={iconPaddingHover}
                                    responsive={true}
                                    showUnits={true}
                                    label={__(
                                        "Padding",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    onChange={(value) =>
                                        setAttributes({
                                            iconPaddingHover: value,
                                        })
                                    }
                                />
                            </InsideTab>
                        </InsideTabs>
                    </AdvancedPanel>
                    {filterTab && (
                        <AdvancedPanel
                            title={__("Filter", "premium-blocks-for-gutenberg")}
                            className="premium-panel-body"
                            panelName={"pbg-gallery-filter-style"}
                        >
                            <PBGTypoControl
                                value={filterTypography}
                                onChange={(newValue) =>
                                    setAttributes({
                                        filterTypography: newValue,
                                    })
                                }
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
                                            "Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={filterColor}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                filterColor: newValue,
                                            })
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            "Background Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={filterBG}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                filterBG: newValue,
                                            })
                                        }
                                    />
                                    <PBGBorderControl
                                        label={__(
                                            "Border",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={filterBorder}
                                        onChange={(value) =>
                                            setAttributes({
                                                filterBorder: value,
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
                                            "Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={filterColorHover}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                filterColorHover: newValue,
                                            })
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            "Background Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={filterBGHover}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                filterBGHover: newValue,
                                            })
                                        }
                                    />
                                    <PBGBorderControl
                                        label={__(
                                            "Border",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={filterBorderHover}
                                        onChange={(value) =>
                                            setAttributes({
                                                filterBorderHover: value,
                                            })
                                        }
                                    />
                                </InsideTab>
                                <InsideTab
                                    tabTitle={__(
                                        "Active",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <PBGColorControl
                                        label={__(
                                            "Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={filterColorActive}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                filterColorActive: newValue,
                                            })
                                        }
                                    />
                                    <PBGColorControl
                                        label={__(
                                            "Background Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={filterBGActive}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                filterBGActive: newValue,
                                            })
                                        }
                                    />
                                    <PBGBorderControl
                                        label={__(
                                            "Border",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={filterBorderActive}
                                        onChange={(value) =>
                                            setAttributes({
                                                filterBorderActive: value,
                                            })
                                        }
                                    />
                                </InsideTab>
                            </InsideTabs>
                            <PBGShadowControl
                                boxShadow={true}
                                value={filterShadow}
                                onChange={(value) =>
                                    setAttributes({ filterShadow: value })
                                }
                            />
                            <PBGSpacingControl
                                value={filterMargin}
                                responsive={true}
                                showUnits={true}
                                label={__(
                                    "Margin",
                                    "premium-blocks-for-gutenberg",
                                )}
                                onChange={(value) =>
                                    setAttributes({ filterMargin: value })
                                }
                            />
                            <PBGSpacingControl
                                value={filterPadding}
                                responsive={true}
                                showUnits={true}
                                label={__(
                                    "Padding",
                                    "premium-blocks-for-gutenberg",
                                )}
                                onChange={(value) =>
                                    setAttributes({ filterPadding: value })
                                }
                            />
                        </AdvancedPanel>
                    )}
                    {moreButton && (
                        <AdvancedPanel
                            title={__("Button", "premium-blocks-for-gutenberg")}
                            className="premium-panel-body"
                            panelName={"pbg-gallery-button-style"}
                        >
                            <PBGTypoControl
                                value={btnTypography}
                                onChange={(newValue) =>
                                    setAttributes({
                                        btnTypography: newValue,
                                    })
                                }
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
                                            "Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={btnColor}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                btnColor: newValue,
                                            })
                                        }
                                    />

                                    <PBGBackgroundControl
                                        value={btnBG}
                                        onChange={(value) =>
                                            setAttributes({ btnBG: value })
                                        }
                                        defaultValue={
                                            metadata.attributes.btnBG.default
                                        }
                                    />
                                    <PBGBorderControl
                                        label={__(
                                            "Border",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={btnBorder}
                                        onChange={(value) =>
                                            setAttributes({
                                                btnBorder: value,
                                            })
                                        }
                                    />
                                    <PBGShadowControl
                                        label={__(
                                            "Text Shadow",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={btnTextShadow}
                                        onChange={(value) =>
                                            setAttributes({
                                                btnTextShadow: value,
                                            })
                                        }
                                    />
                                    <PBGShadowControl
                                        boxShadow={true}
                                        value={btnBoxShadow}
                                        onChange={(value) =>
                                            setAttributes({
                                                btnBoxShadow: value,
                                            })
                                        }
                                    />
                                    <PBGSpacingControl
                                        value={btnMargin}
                                        responsive={true}
                                        showUnits={true}
                                        label={__(
                                            "Margin",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        onChange={(value) =>
                                            setAttributes({
                                                btnMargin: value,
                                            })
                                        }
                                    />
                                    <PBGSpacingControl
                                        value={btnPadding}
                                        responsive={true}
                                        showUnits={true}
                                        label={__(
                                            "Padding",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        onChange={(value) =>
                                            setAttributes({
                                                btnPadding: value,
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
                                            "Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={btnColorHover}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                btnColorHover: newValue,
                                            })
                                        }
                                    />
                                    <PBGBackgroundControl
                                        value={btnBGHover}
                                        onChange={(value) =>
                                            setAttributes({ btnBGHover: value })
                                        }
                                        defaultValue={
                                            metadata.attributes.btnBGHover
                                                .default
                                        }
                                    />
                                    <PBGBorderControl
                                        label={__(
                                            "Border",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={btnBorderHover}
                                        onChange={(value) =>
                                            setAttributes({
                                                btnBorderHover: value,
                                            })
                                        }
                                    />
                                    <PBGShadowControl
                                        boxShadow={true}
                                        value={btnBoxShadowHover}
                                        onChange={(value) =>
                                            setAttributes({
                                                btnBoxShadowHover: value,
                                            })
                                        }
                                    />
                                    <PBGSpacingControl
                                        value={btnMarginHover}
                                        responsive={true}
                                        showUnits={true}
                                        label={__(
                                            "Margin",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        onChange={(value) =>
                                            setAttributes({
                                                btnMarginHover: value,
                                            })
                                        }
                                    />
                                    <PBGSpacingControl
                                        value={btnPaddingHover}
                                        responsive={true}
                                        showUnits={true}
                                        label={__(
                                            "Padding",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        onChange={(value) =>
                                            setAttributes({
                                                btnPaddingHover: value,
                                            })
                                        }
                                    />
                                </InsideTab>
                            </InsideTabs>
                        </AdvancedPanel>
                    )}
                </InspectorTab>
                <InspectorTab key={"advance"}></InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
}

export default memo(Inspector);
