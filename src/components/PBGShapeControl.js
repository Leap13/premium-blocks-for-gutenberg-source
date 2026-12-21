/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { Fragment, useCallback } from "@wordpress/element";
import { Dropdown, SlotFillProvider } from "@wordpress/components";
/**
 * Internal dependencies
 */
import PBGResponsiveRangeControl from "./PBGRangeControl/pbg-responsive-range-control";
import PBGToggleControl from "./PBGToggleControl";
import PBGColorControl from "./PBGColorControl";
import { filterEmptyAttributes } from "./HelperFunction";

const PREMIUM_SHAPES = [
    "clouds-flat",
    "clouds-opacity",
    "paper-torn",
    "pointy-wave",
    "rocky-mountain",
    "single-wave",
    "slope-opacity",
    "slope",
    "waves3-opacity",
    "drip",
    "turning-slope",
    "hill-wave",
    "hill",
    "line-wave",
    "swirl",
    "wavy-opacity",
    "zigzag-shark",
];

const DEFAULT_VALUE = {
    openShape: 0,
    style: undefined,
    color: "#EAEAEA",
    width: {
        Desktop: "",
        Tablet: "",
        Mobile: "",
        unit: {
            Desktop: "%",
            Tablet: "%",
            Mobile: "%",
        },
    },
    height: {
        Desktop: "",
        Tablet: "",
        Mobile: "",
        unit: {
            Desktop: "px",
            Tablet: "px",
            Mobile: "px",
        },
    },
    flipShapeDivider: false,
    invertShapeDivider: false,
    front: false,
};

const PBGShapeControl = (props) => {
    const { label, value, onChange, shapeType, defaultValue } = props;

    const defaultValues = defaultValue || DEFAULT_VALUE;

    const setSettings = (property, val) => {
        const openShape =
            property === "style" && (val === "" || val === undefined) ? 0 : 1;

        const updatedValue = {
            ...value,
            openShape,
            shapeType,
            [property]: val,
        };

        onChange(filterEmptyAttributes(updatedValue));
    };

    const renderShapeOptions = useCallback(
        ({ onClose }) => {
            let shapes = [...PREMIUM_SHAPES];

            if (value.style) {
                shapes = shapes.filter(
                    (item) =>
                        !item.toLowerCase().includes(value.style.toLowerCase()),
                );
                shapes = [value.style, ...shapes];
            }

            return (
                <ul className="premium-shape-picker-options">
                    {shapes.map((item, index) => (
                        <li
                            className="premium-shape-picker-option"
                            onClick={() => {
                                setSettings("style", item);
                                onClose();
                            }}
                            dangerouslySetInnerHTML={{
                                __html: PremiumBlocksSettings.shapes[item],
                            }}
                            key={index}
                            style={
                                value.style == item ? { fill: value.color } : {}
                            }
                        />
                    ))}
                </ul>
            );
        },
        [value.style, value.color],
    );

    return (
        <div className="premium-field-shape premium-field premium-blocks__base-control">
            {label && (
                <header>
                    <span className="premium-control-title">
                        {__(label, "premium-blocks-for-gutenberg")}
                    </span>
                </header>
            )}
            <div className="premium-field-child">
                <div className="premium-field premium-shape-picker-wrapper premium-blocks__base-control">
                    <SlotFillProvider>
                        <Dropdown
                            className={`premium-field-child premium-shape-picker ${
                                value.style ? "has-value" : ""
                            }`}
                            contentClassName="premium-shape-picker-content"
                            popoverProps={{ placement: "bottom" }}
                            renderToggle={({ isOpen, onToggle }) => (
                                <div className="shape-divider-options">
                                    <button
                                        onClick={onToggle}
                                        aria-expanded={isOpen}
                                        type="button"
                                    >
                                        {value.style ? (
                                            <div
                                                className="premium-field-shape-value"
                                                dangerouslySetInnerHTML={{
                                                    __html: PremiumBlocksSettings
                                                        .shapes[value.style],
                                                }}
                                            />
                                        ) : (
                                            <div className="premium-field-shape-placeholder">
                                                <span>Select Shape</span>
                                            </div>
                                        )}
                                    </button>
                                    {value.style && (
                                        <div className="premium-btn-reset-wrap">
                                            <button
                                                className="premium-reset-btn"
                                                onClick={() =>
                                                    onChange(defaultValues)
                                                }
                                                type="button"
                                                aria-label="Reset shape settings"
                                            />
                                        </div>
                                    )}
                                </div>
                            )}
                            renderContent={renderShapeOptions}
                        />
                    </SlotFillProvider>
                </div>
                {value.openShape === 1 && (
                    <Fragment>
                        <PBGColorControl
                            label={__("Color", "premium-blocks-for-gutenberg")}
                            colorValue={value?.color}
                            colorDefault={defaultValues?.color}
                            onColorChange={(val) => setSettings("color", val)}
                        />
                        <PBGResponsiveRangeControl
                            label={__(
                                "Shape Width",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={value.width}
                            onChange={(val) => setSettings("width", val)}
                            max={1000}
                            step={1}
                            showUnit={true}
                            units={["px", "em", "%"]}
                            defaultValue={defaultValues.width}
                        />
                        <PBGResponsiveRangeControl
                            label={__(
                                "Shape Height",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={value.height}
                            onChange={(val) => setSettings("height", val)}
                            min={0}
                            max={500}
                            step={1}
                            showUnit={true}
                            units={["px", "em", "%"]}
                            defaultValue={defaultValues.height}
                        />
                        <PBGToggleControl
                            label={__(
                                "Flip Divider",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={value.flipShapeDivider}
                            onChange={(newValue) =>
                                setSettings("flipShapeDivider", newValue)
                            }
                        />
                        <PBGToggleControl
                            label={__("Invert", "premium-blocks-for-gutenberg")}
                            checked={value.invertShapeDivider}
                            onChange={(newValue) =>
                                setSettings("invertShapeDivider", newValue)
                            }
                        />
                        <PBGToggleControl
                            label={__(
                                "Bring to front",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={value.front}
                            onChange={(val) => setSettings("front", val)}
                        />
                    </Fragment>
                )}
            </div>
        </div>
    );
};

export default PBGShapeControl;
