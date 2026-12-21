/**
 * External dependencies
 */
import isEqual from "lodash/isEqual";
/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { Fragment } from "@wordpress/element";
import { Dropdown, Button } from "@wordpress/components";

/**
 * Internal dependencies
 */
import PBGRangeControl from "./PBGRangeControl/pbg-range-control";
import { filterEmptyAttributes } from "./HelperFunction";

export default function PremiumFilters({ label, value, onChange }) {
    let defaultValues = {
        contrast: "100",
        blur: "0",
        bright: "100",
        saturation: "100",
        hue: "0",
    };

    value = value || defaultValues;

    const isEqualDefault = isEqual(value, defaultValues);

    const onChangeFilter = (item, newValue) => {
        const updatedState = { ...value };
        updatedState[item] = newValue;
        const filteredState = filterEmptyAttributes(updatedState);
        onChange(filteredState);
    };

    const { contrast, blur, bright, saturation, hue } = value;

    return (
        <div className="pbg-filters-control premium-blocks__base-control">
            <header>
                <span className="premium-control-title">
                    {__(label || "CSS Filters", "premium-blocks-for-gutenberg")}
                </span>

                {!isEqualDefault ? (
                    <span className="pbg-change-indicator"></span>
                ) : (
                    ""
                )}
            </header>
            <div className="pbg-filters-inputs__wrapper">
                <Dropdown
                    className="pbg-dropdown-toggle-btn"
                    contentClassName="pbg-dropdown-content pbg-filters-dropdown-content"
                    popoverProps={{ placement: "bottom-end" }}
                    renderToggle={({ isOpen, onToggle }) => (
                        <Button onClick={onToggle} aria-expanded={isOpen}>
                            <i className="dashicons dashicons-edit" />
                        </Button>
                    )}
                    onToggle={(willOpen) => {
                        if (willOpen && isEqualDefault)
                            onChangeFilter("blur", 1);
                    }}
                    renderContent={() => (
                        <Fragment>
                            <PBGRangeControl
                                label={__(
                                    "Blur",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={blur}
                                onChange={(value) =>
                                    onChangeFilter("blur", value)
                                }
                                defaultValue={1}
                            />
                            <PBGRangeControl
                                label={__(
                                    "Brightness",
                                    "premium-blocks-for-gutenberg",
                                )}
                                min={0}
                                max={200}
                                value={bright}
                                onChange={(value) =>
                                    onChangeFilter("bright", value)
                                }
                                defaultValue={100}
                            />
                            <PBGRangeControl
                                label={__(
                                    "Contrast",
                                    "premium-blocks-for-gutenberg",
                                )}
                                min={0}
                                max={200}
                                value={contrast}
                                onChange={(value) =>
                                    onChangeFilter("contrast", value)
                                }
                                defaultValue={100}
                            />
                            <PBGRangeControl
                                label={__(
                                    "Saturation",
                                    "premium-blocks-for-gutenberg",
                                )}
                                min={0}
                                max={200}
                                value={saturation}
                                onChange={(value) =>
                                    onChangeFilter("saturation", value)
                                }
                                defaultValue={100}
                            />
                            <PBGRangeControl
                                label={__(
                                    "Hue",
                                    "premium-blocks-for-gutenberg",
                                )}
                                min="0"
                                max="360"
                                value={hue}
                                onChange={(value) =>
                                    onChangeFilter("hue", value)
                                }
                                defaultValue={0}
                            />
                        </Fragment>
                    )}
                />
                <div className="premium-btn-reset-wrap">
                    <button
                        className="premium-reset-btn"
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
