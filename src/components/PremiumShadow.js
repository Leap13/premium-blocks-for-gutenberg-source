/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { Dropdown, Button } from "@wordpress/components";
import { Fragment, useState } from "@wordpress/element";

/**
 * Internal dependencies
 */
import ResponsiveSingleRangeControl from "./RangeControl/single-range-control";
import AdvancedColorControl from "./Color Control/ColorComponent";
import PBGSelectControl from "./PBGSelectControl";

export default function PremiumShadow({
    label,
    value,
    onChange,
    boxShadow = false,
}) {
    let defaultOject = {
        color: "transparent",
        blur: "10",
        horizontal: "0",
        vertical: "0",
    };
    let defaultValues;
    if (boxShadow) {
        defaultValues = { ...defaultOject, position: "" };
    } else {
        defaultValues = defaultOject;
    }
    value = value ? { ...defaultValues, ...value } : defaultValues;
    const [state, setState] = useState(value);
    const onChangeShadow = (item, value) => {
        const updatedState = { ...state };
        updatedState[item] = value;
        setState(updatedState);
        onChange(updatedState);
    };

    const POSITION = [
        { value: "inset", label: __("Inset", "premium-blocks-for-gutenberg") },
        { value: "", label: __("Outline", "premium-blocks-for-gutenberg") },
    ];

    const { color, blur, horizontal, vertical, position } = state;

    return (
        <div className="premium-shadow-control__container premium-blocks__base-control">
            <span className="premium-control-title">
                {__(label || "Box Shadow", "premium-blocks-for-gutenberg")}
            </span>
            <div className={`premium-shadow-control__wrapper`}>
                <AdvancedColorControl
                    colorValue={color}
                    colorDefault={""}
                    onColorChange={(value) => onChangeShadow("color", value)}
                    disableReset={true}
                />
                <Dropdown
                    className="premium-control-toggle-btn"
                    contentClassName="premium-control-toggle-content"
                    popoverProps={{ placement: "bottom-end" }}
                    renderToggle={({ isOpen, onToggle }) => (
                        <Button
                            size={"small"}
                            onClick={onToggle}
                            aria-expanded={isOpen}
                        >
                            <i className="dashicons dashicons-edit" />
                        </Button>
                    )}
                    renderContent={() => (
                        <Fragment>
                            <ResponsiveSingleRangeControl
                                label={__("Horizontal")}
                                value={horizontal}
                                onChange={(value) =>
                                    onChangeShadow("horizontal", value)
                                }
                                showUnit={false}
                                defaultValue={0}
                                min={-100}
                                max={100}
                            />
                            <ResponsiveSingleRangeControl
                                label={__("Vertical")}
                                value={vertical}
                                onChange={(value) =>
                                    onChangeShadow("vertical", value)
                                }
                                showUnit={false}
                                defaultValue={0}
                                min={-100}
                                max={100}
                            />
                            <ResponsiveSingleRangeControl
                                label={__("Blur")}
                                value={blur}
                                onChange={(value) =>
                                    onChangeShadow("blur", value)
                                }
                                showUnit={false}
                                defaultValue={0}
                            />
                            {boxShadow && (
                                <PBGSelectControl
                                    label={__("Position")}
                                    options={POSITION}
                                    value={position}
                                    onChange={(value) =>
                                        onChangeShadow("position", value)
                                    }
                                    __nextHasNoMarginBottom={true}
                                />
                            )}
                        </Fragment>
                    )}
                />
                <div className="premium-btn-reset-wrap">
                    <button
                        className="premium-reset-btn "
                        disabled={
                            JSON.stringify(state) ===
                            JSON.stringify(defaultValues)
                        }
                        onClick={(e) => {
                            e.preventDefault();
                            setState(defaultValues);
                            onChange(defaultValues);
                        }}
                    ></button>
                </div>
            </div>
        </div>
    );
}
