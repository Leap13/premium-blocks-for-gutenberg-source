/**
 * External dependencies
 */
import isEqual from "lodash/isEqual";
/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useState, useMemo, memo } from "@wordpress/element";

/**
 * Internal dependencies
 */
import PremiumSizeUnits from "./premium-size-units";
import Responsive from "./responsive";
import { filterEmptyAttributes } from "./HelperFunction";

const DEFAULT_SPACING = {
    top: undefined,
    right: undefined,
    bottom: undefined,
    left: undefined,
};

const DEFAULT_UNITS = {
    Desktop: "px",
    Tablet: "px",
    Mobile: "px",
};

const SIDE_LABELS = {
    top: __("Top", "premium-blocks-for-gutenberg"),
    bottom: __("Bottom", "premium-blocks-for-gutenberg"),
    left: __("Left", "premium-blocks-for-gutenberg"),
    right: __("Right", "premium-blocks-for-gutenberg"),
};

const SpacingInputItem = memo(({ side, value, onChange, disabled }) => (
    <li key={side} className="premium-spacing-input-item">
        <input
            type="number"
            className="premium-spacing-input components-text-control__input"
            value={value !== undefined && value !== null ? value : ""}
            onChange={(e) => onChange(e.target.value, side)}
            data-id={side}
            disabled={disabled}
        />
        <span className="premium-spacing-title">{SIDE_LABELS[side]}</span>
    </li>
));

const LinkButton = memo(({ isLinked, onLinkToggle, disabled }) => (
    <li className="premium-spacing-input-item">
        <button
            className={`linked-btn is-button dashicons ${
                isLinked
                    ? "dashicons-admin-links connected"
                    : "dashicons-editor-unlink disconnected"
            }`}
            onClick={onLinkToggle}
            aria-label={
                isLinked ? "Unlink spacing values" : "Link spacing values"
            }
            disabled={disabled}
        />
    </li>
));

function PBGSpacingControl({
    value,
    responsive = false,
    showUnits = false,
    unit = "px",
    label,
    onChange,
    defaultValue,
    disabledSides = [],
    renderedSides = ["top", "right", "bottom", "left"],
    disabledLink = false,
}) {
    const [device, setDevice] = useState("Desktop");

    // Create default values based on responsive mode
    const defaultValues = useMemo(() => {
        if (defaultValue) {
            return defaultValue;
        }

        if (responsive) {
            return {
                Desktop: undefined,
                Tablet: undefined,
                Mobile: undefined,
                unit: showUnits ? { ...DEFAULT_UNITS } : unit,
                link: true,
            };
        }
        return { ...DEFAULT_SPACING, unit, link: true };
    }, [responsive, showUnits, unit, defaultValue]);

    const currentValue = {
        ...value,
        ...(responsive && showUnits
            ? { unit: { ...defaultValues?.unit, ...value?.unit } }
            : {}),
    };

    const [link, setLink] = useState(() => value?.link ?? true);

    // Get current values based on responsive mode and device
    const currentValues = responsive ? currentValue[device] : currentValue;

    const onSpacingChange = (newValue, side) => {
        let newState = { ...currentValue };
        if (responsive) {
            newState[device] = { ...newState[device] };

            if (link) {
                // Update all sides when linked
                newState[device] = {
                    top: newValue,
                    right: newValue,
                    bottom: newValue,
                    left: newValue,
                };
            } else {
                // Update only the changed side
                newState[device][side] = newValue;
            }
        } else {
            if (link) {
                // Update all sides when linked
                newState.top = newValue;
                newState.right = newValue;
                newState.bottom = newValue;
                newState.left = newValue;
            } else {
                // Update only the changed side
                newState[side] = newValue;
            }
        }

        newState = { ...newState, link };
        const filteredState = filterEmptyAttributes(newState);
        onChange(filteredState ?? { link });
    };

    const handleReset = (newValue) => {
        let updatedState = { ...currentValue };
        if (responsive) {
            updatedState = { ...updatedState, [device]: newValue || "" };
        } else {
            updatedState = { ...updatedState, ...newValue };
        }

        updatedState = { ...updatedState, link };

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
        onChange(filteredValue ?? { link });
    };

    const handleLinkToggle = () => {
        const newLinkState = !link;
        setLink(newLinkState);

        const newState = { ...currentValue };

        if (newLinkState) {
            const topValue = responsive ? newState[device]?.top : newState.top;

            if (responsive) {
                newState[device] = {
                    ...newState[device],
                    top: topValue,
                    right: topValue,
                    bottom: topValue,
                    left: topValue,
                };
            } else {
                newState.top = topValue;
                newState.right = topValue;
                newState.bottom = topValue;
                newState.left = topValue;
            }
        }

        newState.link = newLinkState;

        const filteredState = filterEmptyAttributes(newState);
        onChange(filteredState ?? { link: newLinkState });
    };

    const onUnitChange = (unitValue) => {
        if (responsive) {
            const newState = { ...currentValue };
            newState.unit = { ...newState.unit };
            newState.unit[device] = unitValue;
            onChange(newState);
        } else {
            const newState = { ...currentValue };
            newState.unit = unitValue;
            onChange(newState);
        }
    };

    // Determine if the reset button should be disabled
    const isResetDisabled = useMemo(() => {
        if (responsive) {
            return isEqual(
                filterEmptyAttributes(currentValue?.[device]),
                filterEmptyAttributes(defaultValues?.[device]),
            );
        }

        return isEqual(
            filterEmptyAttributes(currentValue),
            filterEmptyAttributes(defaultValues),
        );
    }, [currentValue, defaultValues]);

    return (
        <div className="premium-spacing-responsive premium-blocks__base-control">
            <header>
                <div
                    className="premium-slider-title-wrap"
                    style={{ display: "flex", alignItems: "center" }}
                >
                    <span className="customize-control-title premium-control-title">
                        {label}
                    </span>
                    {responsive && <Responsive onChange={setDevice} />}
                </div>
                {showUnits && (
                    <PremiumSizeUnits
                        activeUnit={
                            responsive
                                ? currentValue?.unit?.[device] || "px"
                                : currentValue?.unit || "px"
                        }
                        onChangeSizeUnit={onUnitChange}
                    />
                )}
            </header>

            <div className="premium-spacing-responsive-outer-wrapper">
                <div className="input-wrapper premium-spacing-responsive-wrapper">
                    <ul className={`premium-spacing-wrapper ${device} active`}>
                        {renderedSides.map((side) => (
                            <SpacingInputItem
                                key={side}
                                side={side}
                                value={currentValues?.[side]}
                                onChange={onSpacingChange}
                                disabled={disabledSides.includes(side)}
                            />
                        ))}
                        <LinkButton
                            isLinked={link}
                            onLinkToggle={handleLinkToggle}
                            disabled={disabledLink}
                        />
                    </ul>
                </div>

                <div className="premium-btn-reset-wrap">
                    <button
                        className="premium-reset-btn"
                        disabled={isResetDisabled}
                        onClick={(e) => {
                            e.preventDefault();
                            handleReset(
                                responsive
                                    ? defaultValues?.[device]
                                    : defaultValues,
                            );
                        }}
                        aria-label="Reset to default values"
                    />
                </div>
            </div>
        </div>
    );
}

export default memo(PBGSpacingControl);