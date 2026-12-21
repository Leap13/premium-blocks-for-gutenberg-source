import { RangeControl } from "@wordpress/components";

export default function PremiumRange({
    onChange,
    value = "",
    step = 1,
    max = 100,
    min = 0,
    beforeIcon = "",
    help = "",
    defaultValue,
}) {
    const onChangInput = (event) => {
        const inputValue = event.target.value;

        // If input is empty, reset
        if (inputValue === "" || isNaN(inputValue)) {
            onChange(undefined); // Optionally set to defaultValue instead of undefined
            return;
        }

        const newValue = Number(inputValue);

        // Handle range limits based on min and max
        if (newValue > max) {
            onChange(max);
        } else if (newValue < min) {
            onChange(min);
        } else {
            onChange(newValue);
        }
    };

    const handleRangeChange = (newVal) => {
        if (newVal > max) {
            onChange(max);
        } else if (newVal < min) {
            onChange(min);
        } else {
            onChange(newVal);
        }
    };

    return (
        <div className={"wrapper"}>
            <div className={`input-field-wrapper active`}>
                <RangeControl
                    className={"premium-range-value-input"}
                    beforeIcon={beforeIcon}
                    value={value}
                    onChange={handleRangeChange}
                    min={min}
                    max={max}
                    step={step}
                    help={help}
                    withInputField={false}
                    __next40pxDefaultSize={true}
                    __nextHasNoMarginBottom={true}
                />
                <div className="premium_range_value">
                    <input
                        value={value}
                        onChange={onChangInput}
                        min={min}
                        max={max}
                        step={step}
                        type="number"
                        className="components-text-control__input"
                    />
                </div>
            </div>
            <button
                className="premium-slider-reset"
                disabled={value === defaultValue || value === ""}
                onClick={(e) => {
                    e.preventDefault();
                    onChange(defaultValue);
                }}
            ></button>
        </div>
    );
}
