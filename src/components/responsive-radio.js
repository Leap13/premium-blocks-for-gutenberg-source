/**
 * Wordpress dependencies
 */
import { useState, memo } from "@wordpress/element";

/**
 * Internal dependencies
 */
import RadioComponent from "./radio-control";
import Responsive from "./responsive";

const ResponsiveRadio = ({
    choices,
    label,
    showIcons,
    onChange,
    value,
    defaultValue,
}) => {
    let defaultVal = defaultValue
        ? defaultValue
        : {
              Desktop: "",
              Tablet: "",
              Mobile: "",
          };
    const [state, setState] = useState(
        value ? { ...defaultVal, ...value } : defaultVal,
    );
    const [device, setDevice] = useState("Desktop");

    const output = {};

    const handleChange = (val, dev) => {
        const updatedState = { ...state };
        updatedState[dev] = updatedState[dev] === val ? defaultVal[dev] : val;
        setState(updatedState);
        onChange(updatedState);
    };

    output.Desktop = (
        <RadioComponent
            choices={choices}
            showIcons={showIcons}
            label={false}
            onChange={(newValue) => handleChange(newValue, "Desktop")}
            value={state["Desktop"]}
            defaultValue={defaultVal["Desktop"]}
        />
    );
    output.Tablet = (
        <RadioComponent
            choices={choices}
            showIcons={showIcons}
            label={false}
            onChange={(newValue) => handleChange(newValue, "Tablet")}
            value={state["Tablet"]}
            defaultValue={defaultVal["Tablet"]}
        />
    );
    output.Mobile = (
        <RadioComponent
            choices={choices}
            showIcons={showIcons}
            label={false}
            onChange={(newValue) => handleChange(newValue, "Mobile")}
            value={state["Mobile"]}
            defaultValue={defaultVal["Mobile"]}
        />
    );

    return (
        <div
            className={`premium-blocks-responsive-radio components-base-control premium-blocks__base-control `}
        >
            <header>
                {label && (
                    <span className="premium-control-title">{label}</span>
                )}
                <Responsive onChange={(newDevice) => setDevice(newDevice)} />
            </header>
            {output[device] ? output[device] : output.Desktop}
        </div>
    );
};

export default memo(ResponsiveRadio);
