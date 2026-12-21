/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { Fragment } from "@wordpress/element";

/**
 * Internal dependencies
 */
import ResponsiveRangeControl from "./RangeControl/responsive-range-control";
import PremiumBorder from "./premium-border";
import InsideTabs from "./InsideTabs";
import InsideTab from "./InsideTab";
import SpacingComponent from "./premium-responsive-spacing";
import AdvancedColorControl from "./Color Control/ColorComponent";
import PremiumBackgroundControl from "./Premium-Background-Control";

// Create our own variation picker
const IconControls = (props) => {
    const {
        iconSize,
        iconPadding,
        iconMargin,
        iconBorder,
        borderHoverColor,
        imgWidth,
        iconTypeSelect,
        iconBG,
        iconColor,
        iconHoverBG,
        iconHoverColor,
        setAttributes,
        advancedBorder,
    } = props;

    return (
        <Fragment>
            {("img" === iconTypeSelect || "lottie" === iconTypeSelect) &&
                imgWidth && (
                    <ResponsiveRangeControl
                        label={__("Width", "premium-blocks-for-gutenberg")}
                        value={imgWidth}
                        onChange={(value) => setAttributes({ imgWidth: value })}
                        min={0}
                        max={300}
                        step={1}
                        showUnit={true}
                        units={["px", "%"]}
                        defaultValue={100}
                        responsive={true}
                        unit={imgWidth["unit"]}
                    />
                )}
            {("icon" === iconTypeSelect ||
                "svg" === iconTypeSelect ||
                (iconTypeSelect === "img" && !imgWidth) ||
                (iconTypeSelect === "lottie" && !imgWidth)) && (
                <ResponsiveRangeControl
                    label={__("Size", "premium-blocks-for-gutenberg")}
                    value={iconSize}
                    onChange={(value) => setAttributes({ iconSize: value })}
                    min={0}
                    max={1000}
                    step={1}
                    showUnit={true}
                    units={["px", "em", "rem"]}
                    defaultValue={50}
                    responsive={true}
                    unit={iconSize["unit"]}
                />
            )}
            {"img" !== iconTypeSelect && (
                <InsideTabs>
                    <InsideTab
                        tabTitle={__("Normal", "premium-blocks-for-gutenberg")}
                    >
                        <Fragment>
                            {"lottie" !== iconTypeSelect && (
                                <AdvancedColorControl
                                    label={__(
                                        "Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={iconColor}
                                    colorDefault={""}
                                    onColorChange={(value) =>
                                        setAttributes({
                                            iconColor: value,
                                        })
                                    }
                                />
                            )}
                            <PremiumBackgroundControl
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
                                <AdvancedColorControl
                                    label={__(
                                        "Hover Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={iconHoverColor}
                                    colorDefault={""}
                                    onColorChange={(value) =>
                                        setAttributes({
                                            iconHoverColor: value,
                                        })
                                    }
                                />
                            )}
                            <PremiumBackgroundControl
                                label={__(
                                    "Background",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={iconHoverBG}
                                onChange={(value) =>
                                    setAttributes({ iconHoverBG: value })
                                }
                            />
                            {(iconBorder.borderType != "none" ||
                                iconBorder.borderType != "") && (
                                <AdvancedColorControl
                                    label={__(
                                        "Border Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={borderHoverColor}
                                    colorDefault={""}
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
            {!advancedBorder && (
                <PremiumBorder
                    label={__("Border", "premium-blocks-for-gutenberg")}
                    value={iconBorder}
                    onChange={(value) => setAttributes({ iconBorder: value })}
                />
            )}
            <hr />
            <SpacingComponent
                label={__("Margin", "premium-blocks-for-gutenberg")}
                value={iconMargin}
                onChange={(value) => setAttributes({ iconMargin: value })}
                showUnits={true}
                responsive={true}
            />
            <SpacingComponent
                label={__("Padding", "premium-blocks-for-gutenberg")}
                value={iconPadding}
                onChange={(value) => setAttributes({ iconPadding: value })}
                showUnits={true}
                responsive={true}
            />
        </Fragment>
    );
};

export default IconControls;
