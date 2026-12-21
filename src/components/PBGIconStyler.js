/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { Fragment } from "@wordpress/element";

/**
 * Internal dependencies
 */
import PBGResponsiveRangeControl from "./PBGRangeControl/pbg-responsive-range-control";
import PBGBackgroundControl from "./PBGBackgroundControl/PBGBackgroundControl";
import PBGSpacingControl from "./PBGSpacingControl";
import PBGBorderControl from "./PBGBorderControl";
import PBGColorControl from "./PBGColorControl";

import InsideTabs from "./InsideTabs";
import InsideTab from "./InsideTab";

// Create our own variation picker
function PBGIconStyler({
    iconSize,
    iconSetter = "iconSize",
    iconPadding,
    iconMargin,
    iconBorder,
    borderHoverColor,
    imgWidth,
    imgHeight,
    imgSetter = "imgWidth",
    iconTypeSelect,
    iconBG,
    iconColor,
    iconHoverBG,
    iconHoverColor,
    setAttributes,
    advancedBorder,
}) {
    return (
        <Fragment>
            {("img" === iconTypeSelect || "lottie" === iconTypeSelect) && (
                <Fragment>
                    <PBGResponsiveRangeControl
                        label={__("Width", "premium-blocks-for-gutenberg")}
                        value={imgWidth}
                        onChange={(value) =>
                            setAttributes({ [imgSetter]: value })
                        }
                        min={1}
                        max={300}
                        showUnit={true}
                        units={["px", "%"]}
                    />
                    {iconTypeSelect === "img" && (
                        <PBGResponsiveRangeControl
                            label={__("Height", "premium-blocks-for-gutenberg")}
                            value={imgHeight}
                            onChange={(value) =>
                                setAttributes({ imgHeight: value })
                            }
                            min={1}
                            max={600}
                            showUnit={true}
                            units={["px", "em"]}
                        />
                    )}
                </Fragment>
            )}
            {("icon" === iconTypeSelect || "svg" === iconTypeSelect) && (
                <PBGResponsiveRangeControl
                    label={__("Size", "premium-blocks-for-gutenberg")}
                    value={iconSize}
                    onChange={(value) => setAttributes({ [iconSetter]: value })}
                    min={1}
                    max={300}
                    step={1}
                    showUnit={true}
                    units={["px", "em", "rem"]}
                />
            )}
            {"img" !== iconTypeSelect && (
                <InsideTabs>
                    <InsideTab
                        tabTitle={__("Normal", "premium-blocks-for-gutenberg")}
                    >
                        <Fragment>
                            {"lottie" !== iconTypeSelect && (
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
                            )}
                            <PBGBackgroundControl
                                label={__(
                                    "Background",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={iconBG}
                                onChange={(value) =>
                                    setAttributes({ iconBG: value })
                                }
                            />
                        </Fragment>
                    </InsideTab>
                    <InsideTab
                        tabTitle={__("Hover", "premium-blocks-for-gutenberg")}
                    >
                        <Fragment>
                            {"lottie" !== iconTypeSelect && (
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
                            )}
                            <PBGBackgroundControl
                                label={__(
                                    "Background",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={iconHoverBG}
                                onChange={(value) =>
                                    setAttributes({ iconHoverBG: value })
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
                                                borderHoverColor: newValue,
                                            })
                                        }
                                    />
                                )}
                        </Fragment>
                    </InsideTab>
                </InsideTabs>
            )}
            <PBGBorderControl
                label={__("Border", "premium-blocks-for-gutenberg")}
                value={iconBorder}
                onChange={(value) => setAttributes({ iconBorder: value })}
                disableBorderRadius={advancedBorder}
            />
            <PBGSpacingControl
                label={__("Margin", "premium-blocks-for-gutenberg")}
                value={iconMargin}
                onChange={(value) => setAttributes({ iconMargin: value })}
                showUnits={true}
                responsive={true}
            />
            <PBGSpacingControl
                label={__("Padding", "premium-blocks-for-gutenberg")}
                value={iconPadding}
                onChange={(value) => setAttributes({ iconPadding: value })}
                showUnits={true}
                responsive={true}
            />
        </Fragment>
    );
}

export default PBGIconStyler;
