/**
 * External dependencies
 */
import isEqual from "lodash/isEqual";
/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { Dropdown, Button } from "@wordpress/components";
import { Fragment } from "@wordpress/element";

/**
 * Internal dependencies
 */

import PBGSelectControl from "./PBGSelectControl";
import PBGRangeControl from "./PBGRangeControl/pbg-range-control";
import PBGColorControl from "./PBGColorControl";
import { filterEmptyAttributes } from "./HelperFunction";

export default function PBGShadowControl({
    label,
    value,
    onChange,
    boxShadow = false,
}) {
    let defaultObject = {
        color: "transparent",
        blur: "10",
        horizontal: "0",
        vertical: "0",
    };

    let defaultValues;

    if (boxShadow) {
        defaultValues = { ...defaultObject, position: "" };
    } else {
        defaultValues = defaultObject;
    }

    value = value || defaultValues;

    const isEqualDefault = isEqual(
        filterEmptyAttributes(value),
        filterEmptyAttributes(defaultValues),
    );

    const onChangeShadow = (item, newValue) => {
        const updatedState = { ...value };
        updatedState[item] = newValue;

        const filteredState = filterEmptyAttributes(updatedState);
        onChange(filteredState);
    };

    const POSITION = [
        { value: "inset", label: __("Inset", "premium-blocks-for-gutenberg") },
        { value: "", label: __("Outline", "premium-blocks-for-gutenberg") },
    ];

    const { color, blur, horizontal, vertical, position } = value;

    return (
        <div className="pbg-shadow-control premium-blocks__base-control">
            <header>
                <span className="premium-control-title">
                    {__(label || "Box Shadow", "premium-blocks-for-gutenberg")}
                </span>

                {!isEqualDefault ? (
                    <span className="pbg-change-indicator"></span>
                ) : (
                    ""
                )}
            </header>
            <div className={`pbg-shadow-inputs__wrapper`}>
                <Dropdown
                    className="pbg-dropdown-toggle-btn"
                    contentClassName="pbg-dropdown-content pbg-shadow-dropdown-content"
                    popoverProps={{ placement: "bottom-end" }}
                    renderToggle={({ isOpen, onToggle }) => (
                        <Button onClick={onToggle} aria-expanded={isOpen}>
                            <i className="dashicons dashicons-edit" />
                        </Button>
                    )}
                    onToggle={(willOpen) => {
                        if (willOpen && isEqualDefault)
                            onChangeShadow("color", "#00000080");
                    }}
                    renderContent={() => {
                        return (
                            <Fragment>
                                <PBGColorControl
                                    label={__(
                                        "Color",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    colorValue={color}
                                    colorDefault={defaultValues.color}
                                    onColorChange={(value) =>
                                        onChangeShadow("color", value)
                                    }
                                />
                                <PBGRangeControl
                                    label={__(
                                        "Horizontal",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={horizontal}
                                    onChange={(value) =>
                                        onChangeShadow("horizontal", value)
                                    }
                                    defaultValue={0}
                                    min={-100}
                                    max={100}
                                />
                                <PBGRangeControl
                                    label={__(
                                        "Vertical",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={vertical}
                                    onChange={(value) =>
                                        onChangeShadow("vertical", value)
                                    }
                                    defaultValue={0}
                                    min={-100}
                                    max={100}
                                />
                                <PBGRangeControl
                                    label={__(
                                        "Blur",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={blur}
                                    onChange={(value) =>
                                        onChangeShadow("blur", value)
                                    }
                                    defaultValue={10}
                                />
                                {boxShadow && (
                                    <PBGSelectControl
                                        label={__(
                                            "Position",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        options={POSITION}
                                        value={position || ""}
                                        onChange={(value) =>
                                            onChangeShadow("position", value)
                                        }
                                    />
                                )}
                            </Fragment>
                        );
                    }}
                />
                <div className="premium-btn-reset-wrap">
                    <button
                        className="premium-reset-btn "
                        disabled={isEqualDefault}
                        onClick={(e) => {
                            e.preventDefault();
                            onChange(defaultValues);
                        }}
                    ></button>
                </div>
            </div>
        </div>
    );
}
