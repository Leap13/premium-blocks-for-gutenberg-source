/**
 * External dependencies
 */
import isEqual from "lodash/isEqual";
/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useState, Fragment } from "@wordpress/element";

/**
 * Internal dependencies
 */
import PBGRangeControl from "./pbg-range-control";
import { filterEmptyAttributes } from "../HelperFunction";

export default function PBGResponsiveRangeControl({
    label,
    onChange,
    value,
    step = 1,
    max = 100,
    min = 0,
    showUnit = false,
    units = ["px", "em", "rem"],
    unit = "px",
    defaultValue,
}) {
    const defaultValues = defaultValue
        ? defaultValue
        : showUnit && units.length > 1
        ? {
              Desktop: undefined,
              Tablet: undefined,
              Mobile: undefined,
              unit: {
                  Desktop: "px",
                  Tablet: "px",
                  Mobile: "px",
              },
          }
        : {
              Desktop: undefined,
              Tablet: undefined,
              Mobile: undefined,
              unit: "px",
          };

    const currentValue = {
        ...value,
        unit:
            showUnit && units.length > 1
                ? { ...defaultValues?.unit, ...value?.unit }
                : defaultValues?.unit || value?.unit || unit,
    };

    const [deviceType, setDeviceType] = useState("Desktop");

    const onChangeValue = (value, device) => {
        const updatedState = { ...currentValue, [device]: value ?? "" };
        if (
            defaultValue &&
            isEqual(
                filterEmptyAttributes(updatedState),
                filterEmptyAttributes(defaultValue),
            )
        ) {
            onChange(defaultValue);
            return;
        }
        const filteredValue = filterEmptyAttributes(updatedState);
        onChange(filteredValue);
    };

    const onChangeUnit = (value, device) => {
        const filteredCurrentValue = filterEmptyAttributes(currentValue);

        const updatedUnit = {
            ...filteredCurrentValue?.unit,
            [device]: value || unit,
        };

        const updatedState = { ...filteredCurrentValue, unit: updatedUnit };

        onChange(updatedState);
    };

    const renderRangeControl = (device) => {
        const unitValue =
            showUnit && units.length > 1
                ? currentValue?.unit?.[device]
                : currentValue?.unit;
        return (
            <PBGRangeControl
                value={currentValue?.[device]}
                onChange={(size) => onChangeValue(size, device)}
                min={min}
                max={
                    showUnit &&
                    (unitValue === "%" ||
                        unitValue === "vw" ||
                        unitValue === "vh" ||
                        unitValue === "em" ||
                        unitValue === "rem")
                        ? 100
                        : max
                }
                step={unitValue === "em" || unitValue === "rem" ? 0.1 : step}
                showUnit={showUnit}
                unit={unitValue}
                defaultValue={defaultValues?.[device]}
                responsive={true}
                onChangeUnit={(val) => onChangeUnit(val, device)}
                label={label}
                units={units}
                onDeviceChange={(newDevice) => setDeviceType(newDevice)}
            />
        );
    };

    return (
        <Fragment>
            {onChange && (
                <div className="premium-blocks-range-control premium-blocks__base-control">
                    {renderRangeControl(deviceType) ||
                        renderRangeControl("Desktop")}
                </div>
            )}
        </Fragment>
    );
}
