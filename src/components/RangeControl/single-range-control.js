/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";

/**
 * Internal dependencies
 */
import PremiumSizeUnits from "../premium-size-units";
import PremiumRange from "./range-control";
import Responsive from "../responsive";

export default function ResponsiveSingleRangeControl({
    device = "device",
    onChange,
    value,
    step = 1,
    max = 100,
    min = 0,
    unit = "",
    onChangeUnit,
    showUnit = false,
    units = ["px", "em", "rem"],
    className = "",
    label,
    help,
    defaultValue,
    responsive = false,
}) {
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
                        {responsive && <Responsive />}
                    </div>
                    {showUnit && (
                        <PremiumSizeUnits
                            units={units}
                            activeUnit={unit || "px"} // Ensure default unit
                            onChangeSizeUnit={(newValue) =>
                                onChangeUnit(newValue)
                            }
                        />
                    )}
                </header>
            )}
            <PremiumRange
                value={value !== undefined && value !== null ? value : ""}
                onChange={(size) => onChange(size)}
                min={min}
                max={max}
                step={step}
                defaultValue={defaultValue}
            />
        </div>
    );
}
