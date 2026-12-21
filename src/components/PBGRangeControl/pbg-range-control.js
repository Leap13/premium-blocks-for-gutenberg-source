/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";

/**
 * Internal dependencies
 */
import RangeComponent from "./RangeComponent";
import PremiumSizeUnits from "../premium-size-units";
import Responsive from "../responsive";

export default function PBGRangeControl({
    label,
    onChange,
    value,
    step = 1,
    max = 100,
    min = 0,
    showUnit = false,
    unit = "",
    onChangeUnit,
    units = ["px", "em", "rem"],
    help = "",
    defaultValue,
    responsive = false,
    onDeviceChange,
}) {
    const handleUnitChange = (newUnit) => {
        if (onChangeUnit) {
            onChangeUnit(newUnit);
        } else {
            const updatedUnit = newUnit; // Default to "px" if value is falsy
            const updatedValue = { ...value, unit: updatedUnit }; // Ensure value is an object
            onChange(updatedValue);
        }
    };

    return (
        // Removed conditional check on onChange
        <div
            className={`premium-blocks-range-control premium-blocks__base-control`}
        >
            {label && (
                <header>
                    <div
                        className={`premium-slider-title-wrap`}
                        style={{ display: "flex", alignItems: "center" }}
                    >
                        <span className="customize-control-title premium-control-title">
                            {label}
                        </span>
                        {responsive && (
                            <Responsive
                                onChange={(newDevice) =>
                                    onDeviceChange
                                        ? onDeviceChange(newDevice)
                                        : null
                                }
                            />
                        )}
                    </div>
                    {showUnit && (
                        <PremiumSizeUnits
                            units={units}
                            activeUnit={unit || units[0]} // Ensure default unit
                            onChangeSizeUnit={(newValue) =>
                                handleUnitChange(newValue)
                            }
                        />
                    )}
                </header>
            )}
            <RangeComponent
                value={value !== undefined && value !== null ? value : ""}
                onChange={(size) => onChange(size)}
                step={step}
                max={max}
                min={min}
                defaultValue={defaultValue}
            />
            {help && <p className="pbg-help-message">{help}</p>}
        </div>
    );
}
