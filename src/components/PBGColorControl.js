/**
 * External dependencies
 */
import get from "lodash/get";
import map from "lodash/map";
import clsx from "clsx";

/**
 * Wordpress dependencies
 */
import { __, sprintf } from "@wordpress/i18n";
import {
    Button,
    Popover,
    ColorIndicator,
    ColorPicker,
    Tooltip,
} from "@wordpress/components";
import { useSelect } from "@wordpress/data";
import { useState } from "@wordpress/element";

const PBGColorControl = ({
    label,
    colorValue,
    colorDefault = "",
    onColorChange,
    disableCustomColors: disableCustomColorsProp,
    disableReset = false,
}) => {
    // Get settings from the block editor store
    const { colors, disableCustomColors } = useSelect(
        (select) => {
            const settings = select("core/block-editor").getSettings();
            return {
                colors: get(settings, ["colors"], []),
                disableCustomColors:
                    disableCustomColorsProp === undefined
                        ? settings.disableCustomColors
                        : disableCustomColorsProp,
            };
        },
        [disableCustomColorsProp],
    );

    const [isVisible, setIsVisible] = useState(false);

    const toggleVisible = () => {
        setIsVisible(true);
    };

    const toggleClose = () => {
        if (isVisible) {
            setIsVisible(false);
        }
    };

    const handleColorChange = (color) => {
        if (color.rgb) {
            const formattedColor =
                color.rgb.a !== 1
                    ? `rgba(${color.rgb.r},${color.rgb.g},${color.rgb.b},${color.rgb.a})`
                    : color.hex;

            onColorChange(formattedColor);
        }
    };

    const getDisplayColor = () => {
        return colorValue === "transparent" ||
            colorValue === "unset" ||
            colorValue === ""
            ? colorDefault === "transparent"
                ? ""
                : colorDefault
            : colorValue;
    };

    const isNew = wp.components.GradientPicker;

    return (
        <div className="premium-color-popover-container premium-blocks__base-control">
            <div className="premium-advanced-color-container">
                {label && <span className="premium-color-label">{label}</span>}
                <div className="premium-color-wrapper">
                    {isVisible && (
                        <Popover
                            position="bottom left"
                            className="premium-popover-color"
                            onClose={toggleClose}
                        >
                            <div
                                className={
                                    isNew
                                        ? "premium-gutenberg-color-picker-new"
                                        : "premium-gutenberg-color-picker"
                                }
                            >
                                {!disableCustomColors && (
                                    <ColorPicker
                                        color={getDisplayColor()}
                                        onChangeComplete={handleColorChange}
                                    />
                                )}
                            </div>
                            {colors && (
                                <div className="premium-color-picker-top">
                                    <ul className="premium-color-picker-skins">
                                        {map(
                                            colors,
                                            ({ color, slug, name }) => (
                                                <li
                                                    key={color}
                                                    className={clsx(
                                                        "premium-color-picker-single",
                                                        {
                                                            active:
                                                                colorValue ===
                                                                color,
                                                        },
                                                    )}
                                                    style={{
                                                        backgroundColor: color,
                                                    }}
                                                    onClick={() => {
                                                        onColorChange(color);
                                                    }}
                                                >
                                                    <div className="premium-tooltip-top">
                                                        {name ||
                                                            sprintf(
                                                                __(
                                                                    "Color code: %s",
                                                                ),
                                                                color,
                                                            )}
                                                    </div>
                                                </li>
                                            ),
                                        )}
                                    </ul>
                                </div>
                            )}
                        </Popover>
                    )}
                    <Tooltip text={__("Select Color")}>
                        <Button
                            className={`premium-color-picker-single ${
                                colorDefault === ""
                                    ? "Premium-has-alpha"
                                    : "Premium-no-alpha"
                            }`}
                            onClick={isVisible ? toggleClose : toggleVisible}
                        >
                            <ColorIndicator
                                className="premium-advanced-color-indicate"
                                colorValue={getDisplayColor()}
                            />
                        </Button>
                    </Tooltip>
                </div>
                {!disableReset && (
                    <div className="premium-color-btn-reset-wrap">
                        <button
                            className="premium-reset-btn"
                            disabled={(colorValue || "") === colorDefault}
                            onClick={(e) => {
                                e.preventDefault();
                                onColorChange(colorDefault);
                            }}
                            onMouseDown={(e) => e.preventDefault()}
                        ></button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PBGColorControl;
