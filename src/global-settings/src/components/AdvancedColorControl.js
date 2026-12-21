/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import {
    Button,
    Popover,
    ColorIndicator,
    ColorPicker,
} from "@wordpress/components";
import { Icon, closeSmall } from "@wordpress/icons";
import { useState } from "@wordpress/element";

function AdvancedColorControl({
    skipModal,
    isDefault,
    onRemove,
    onChangeName,
    name,
    slug,
    resetPalette,
    handleColorReset,
    colorDefault,
    colorValue,
    onColorChange,
}) {
    const [isVisible, setIsVisible] = useState(false);

    const getDisplayColor = () => {
        return colorValue === "transparent" ||
            colorValue === "unset" ||
            colorValue === ""
            ? colorDefault === "transparent"
                ? ""
                : colorDefault
            : colorValue;
    };

    const toggleVisible = () => {
        if (skipModal) {
            return;
        }
        setIsVisible(true);
    };

    const toggleClose = () => {
        if (skipModal) {
            return;
        }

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

    const isNew = wp.components.GradientPicker;

    const buttonClassName = `premium-global-color-picker-single ${
        colorDefault === ""
            ? "premium-global-has-alpha"
            : "premium-global-no-alpha"
    }`;

    return (
        <div className="premium-global-color-Wrapper">
            <div className="premium-global-advanced-color-container">
                <div className="premium-global-color-wrapper">
                    {!skipModal && isVisible && (
                        <Popover
                            position="bottom left"
                            className="premium-global-popover-color"
                            onClose={toggleClose}
                        >
                            <div
                                className={
                                    isNew
                                        ? "premium-global-gutenberg-color-picker-new"
                                        : "premium-global-gutenberg-color-picker"
                                }
                            >
                                <ColorPicker
                                    color={getDisplayColor()}
                                    onChangeComplete={handleColorChange}
                                />
                            </div>
                            {!isDefault && (
                                <div className="premium-color-name-value">
                                    <label>
                                        {__(
                                            "Name",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                    </label>
                                    <input
                                        onChange={(event) => {
                                            onChangeName(event.target.value);
                                        }}
                                        value={name}
                                        type="text"
                                    />
                                </div>
                            )}
                            {resetPalette && (
                                <div className="premium-reset-palette__Wrapper">
                                    <button
                                        type="button"
                                        onClick={handleColorReset}
                                        className="premium-btn-reset__color is-secondary is-small"
                                    >
                                        {__(
                                            "Reset",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                    </button>
                                    <p className="premium-reset__description">
                                        {__(
                                            "This will reset the current color to the default one.",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                    </p>
                                </div>
                            )}
                        </Popover>
                    )}

                    <Button
                        className={buttonClassName}
                        onClick={isVisible ? toggleClose : toggleVisible}
                        data-tip={name}
                        data-for="pbg-color-preview"
                    >
                        <ColorIndicator
                            className="premium-global-advanced-color-indicate"
                            colorValue={getDisplayColor()}
                        />
                    </Button>
                </div>
                {!isDefault && (
                    <span
                        className="premium-remove-color"
                        onClick={() => {
                            onRemove(slug);
                        }}
                    >
                        <Icon icon={closeSmall} />
                    </span>
                )}
            </div>
        </div>
    );
}

export default AdvancedColorControl;
