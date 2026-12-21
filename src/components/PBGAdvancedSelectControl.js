/**
 * External dependencies
 */
import AdvancedSelect from "react-select";
import clsx from "clsx";

/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useState, Fragment } from "@wordpress/element";

/**
 * Internal dependencies
 */
import Responsive from "./responsive";
import { filterEmptyAttributes } from "./HelperFunction";

function findNestedOptions(options, value) {
    return options.reduce((found, option) => {
        if (found) return found;
        if (option.value === value) return option;
        if (option.options) return findNestedOptions(option.options, value);
        return null;
    }, null);
}

export default function PBGAdvancedSelectControl({
    label,
    onChange,
    value,
    options,
    isResponsive = true,
    isMulti = false,
    isClearable = true,
    isBlock = true,
    help,
    components = {},
}) {
    const defaultValues = isResponsive
        ? { Desktop: "", Tablet: "", Mobile: "" }
        : "";

    const currentValue = value ? value : defaultValues;

    const [deviceType, setDeviceType] = useState("Desktop");

    const handleValueChange = (newOption, device) => {
        if (isResponsive) {
            if (isMulti) {
                const updatedOptions = newOption.map((option) => option?.value);

                const updatedValue = {
                    ...currentValue,
                    [device]: updatedOptions,
                };

                onChange(filterEmptyAttributes(updatedValue));
            } else {
                const updatedValue = {
                    ...currentValue,
                    [device]: newOption?.value || "",
                };
                onChange(filterEmptyAttributes(updatedValue));
            }
        } else {
            if (isMulti) {
                const updatedValues = newOption.map((option) => option?.value);

                onChange(updatedValues);
            } else {
                onChange(newOption?.value || "");
            }
        }
    };

    const getResponsiveValue = () => {
        const deviceValue =
            deviceType === "Mobile"
                ? currentValue.Mobile ||
                  currentValue.Tablet ||
                  currentValue.Desktop
                : deviceType === "Tablet"
                ? currentValue.Tablet || currentValue.Desktop
                : currentValue.Desktop;

        return getFinalValue(deviceValue);
    };

    const handleClearable = () => {
        if (deviceType === "Desktop") {
            return true;
        } else if (deviceType === "Tablet") {
            return currentValue?.Tablet || false;
        } else if (deviceType === "Mobile") {
            return currentValue?.Mobile || false;
        }
    };

    const getFinalValue = (newValue) => {
        if (isMulti) {
            return (newValue || [])
                ?.map((value) => findNestedOptions(options, value))
                .filter(Boolean);
        }

        return findNestedOptions(options, newValue);
    };

    // Render the Select component with appropriate props
    const renderSelectComponent = () => {
        if (!isResponsive) {
            return (
                <AdvancedSelect
                    isClearable={isClearable}
                    value={getFinalValue(currentValue)}
                    options={options}
                    onChange={handleValueChange}
                    isMulti={isMulti}
                    styles={{
                        menu: (baseStyles, state) => ({
                            ...baseStyles,
                            zIndex: "10",
                        }),
                    }}
                    components={components}
                />
            );
        }

        return (
            <AdvancedSelect
                isClearable={handleClearable()}
                value={getResponsiveValue()}
                options={options}
                onChange={(option) => handleValueChange(option, deviceType)}
                isMulti={isMulti}
                styles={{
                    menu: (baseStyles, state) => ({
                        ...baseStyles,
                        zIndex: "10",
                    }),
                }}
                components={components}
            />
        );
    };

    return (
        <Fragment>
            {onChange && (
                <div
                    className={clsx(
                        "pbg-advanced-select-control",
                        "premium-blocks__base-control",
                        {
                            "inline-control": !isBlock,
                        },
                    )}
                >
                    <header>
                        {label && (
                            <label className="premium-control-title">
                                {label}
                            </label>
                        )}
                        {isResponsive && (
                            <Responsive onChange={setDeviceType} />
                        )}
                    </header>
                    <div className="premium-blocks__base-control">
                        {renderSelectComponent()}
                    </div>
                    {help && <p className="pbg-help-message">{help}</p>}
                </div>
            )}
        </Fragment>
    );
}
