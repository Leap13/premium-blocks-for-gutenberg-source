/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useState, Fragment, useEffect } from "@wordpress/element";

/**
 * Internal dependencies
 */
import { getPreviewDeviceType } from "../PreviewType";
import ResponsiveSingleRangeControl from "./single-range-control";

export default function ResponsiveRangeControl({
    label,
    onChange,
    value,
    step = 1,
    max = 100,
    min = 0,
    unit = "",
    showUnit = false,
    units = ["px", "em", "rem"],
    defaultValue,
}) {
    let defaultValues = showUnit
        ? {
              Desktop: "",
              Tablet: "",
              Mobile: "",
              unit: {
                  Desktop: "px",
                  Tablet: "px",
                  Mobile: "px",
              },
          }
        : {
              Desktop: "",
              Tablet: "",
              Mobile: "",
          };
    value = value ? { ...defaultValues, ...value } : defaultValues;

    const [state, setState] = useState(value);
    const [deviceType, setDeviceType] = useState("Desktop");

    const theDevice = getPreviewDeviceType();

    useEffect(() => {
        setDeviceType(theDevice);
    }, [theDevice]);

    const onChangeValue = (value, device) => {
        const updatedState = { ...state };

        if (value === "" || value === null) {
            // Reset the value if cleared
            updatedState[device] = "";
        } else {
            updatedState[device] = value;
        }

        onChange(updatedState); // Trigger the parent's onChange
        setState(updatedState); // Update local state
    };

    const onChangeUnit = (value, device) => {
        const updatedState = { ...state["unit"] };

        // Handle unit reset logic if necessary
        updatedState[device] = value ? value : "px"; // Reset to default unit if cleared

        onChange({ ...state, unit: { ...updatedState } });
        setState({ ...state, unit: { ...updatedState } });
    };
    const output = {};
    output.Mobile = (
        <ResponsiveSingleRangeControl
            device={"mobile"}
            value={state["Mobile"]}
            onChange={(size) => onChangeValue(size, "Mobile")}
            min={min}
            max={
                state["unit"] &&
                (state["unit"]["Mobile"] === "%" ||
                    state["unit"]["Mobile"] === "vw")
                    ? 100
                    : max
            }
            step={
                state["unit"] &&
                (state["unit"]["Mobile"] === "em" ||
                    state["unit"]["Mobile"] === "rem")
                    ? 0.1
                    : 1
            }
            showUnit={showUnit}
            unit={showUnit ? unit["Mobile"] : "px"}
            defaultValue={defaultValues["Mobile"]}
            responsive={true}
            onChangeUnit={(val) => onChangeUnit(val, "Mobile")}
            label={label}
            units={units}
        />
    );
    output.Tablet = (
        <ResponsiveSingleRangeControl
            device={"tablet"}
            value={state["Tablet"]}
            onChange={(size) => onChangeValue(size, "Tablet")}
            min={min}
            max={
                state["unit"] &&
                (state["unit"]["Tablet"] === "%" ||
                    state["unit"]["Tablet"] === "vw")
                    ? 100
                    : max
            }
            step={
                state["unit"] &&
                (state["unit"]["Tablet"] === "em" ||
                    state["unit"]["Tablet"] === "rem")
                    ? 0.1
                    : 1
            }
            showUnit={showUnit}
            unit={showUnit ? unit["Tablet"] : "px"}
            defaultValue={defaultValues["Tablet"]}
            responsive={true}
            onChangeUnit={(val) => onChangeUnit(val, "Tablet")}
            label={label}
            units={units}
        />
    );
    output.Desktop = (
        <ResponsiveSingleRangeControl
            device={"desktop"}
            value={state["Desktop"]}
            onChange={(size) => onChangeValue(size, "Desktop")}
            min={min}
            max={
                state["unit"] &&
                (state["unit"]["Desktop"] === "%" ||
                    state["unit"]["Desktop"] === "vw")
                    ? 100
                    : max
            }
            step={
                state["unit"] &&
                (state["unit"]["Desktop"] === "em" ||
                    state["unit"]["Desktop"] === "rem")
                    ? 0.1
                    : 1
            }
            showUnit={showUnit}
            unit={showUnit ? unit["Desktop"] : "px"}
            defaultValue={defaultValues["Desktop"]}
            responsive={true}
            onChangeUnit={(val) => onChangeUnit(val, "Desktop")}
            label={label}
            units={units}
        />
    );
    return (
        <Fragment>
            {onChange && (
                <div
                    className={`premium-blocks-range-control premium-blocks__base-control`}
                >
                    {output[deviceType] ? output[deviceType] : output.Desktop}
                </div>
            )}
        </Fragment>
    );
}
