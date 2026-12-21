/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useState, memo, useCallback, useMemo } from "@wordpress/element";

/**
 * Internal dependencies
 */
import PBGSelectControl from "./PBGSelectControl";
import { filterEmptyAttributes } from "./HelperFunction";

function PBGPresetsControl({
    setAttributes,
    presets,
    presetInputType,
    label,
    className,
    presetValue = "",
    onChangePreset,
}) {
    const [selectedPresetValue, setSelectedPresetValue] = useState(presetValue);

    const presetsMap = useMemo(() => {
        const map = new Map();
        if (Array.isArray(presets)) {
            presets.forEach((preset) => {
                if (preset && typeof preset.value === "string") {
                    map.set(preset.value, preset);
                }
            });
        }
        return map;
    }, [presets]);

    const updatePresets = useCallback(
        (newSelectedValue) => {
            setSelectedPresetValue(newSelectedValue);
            onChangePreset?.(newSelectedValue);

            if (!presetsMap.size) {
                return;
            }

            const newlySelectedPreset = presetsMap.get(newSelectedValue);

            let attributesToUpdate = {};

            if (newlySelectedPreset) {
                if (
                    newlySelectedPreset &&
                    Array.isArray(newlySelectedPreset.attributes)
                ) {
                    newlySelectedPreset.attributes.forEach((presetItem) => {
                        if (
                            presetItem &&
                            typeof presetItem.label === "string"
                        ) {
                            let valueToApply = presetItem.value;

                            attributesToUpdate[presetItem.label] =
                                filterEmptyAttributes(valueToApply);
                        }
                    });
                }
            }

            if (Object.keys(attributesToUpdate).length > 0) {
                setAttributes(attributesToUpdate);
            }
        },
        [setAttributes, presetsMap],
    );

    const validPresetOptions = useMemo(() => {
        if (!Array.isArray(presets)) return [];
        return presets.filter(
            (preset) => preset && typeof preset.value === "string",
        );
    }, [presets]);

    const presetRadioImageItems = useMemo(() => {
        return validPresetOptions.map((preset) => {
            const isChecked = selectedPresetValue === preset.value;

            return (
                <div className="premium-presets__wrapper" key={preset.value}>
                    <input
                        id={preset.value}
                        className={clsx("premium-presets-radio-input", {
                            checked: isChecked,
                        })}
                        type="radio"
                        value={preset.value}
                        checked={isChecked}
                        onChange={() => updatePresets(preset.value)}
                        style={{ display: "none" }}
                    />
                    <label
                        htmlFor={preset.value}
                        className="premium-presets-radio-input-label"
                        style={{
                            position: "relative",
                            display: "inline-block",
                        }}
                        dangerouslySetInnerHTML={{
                            __html: preset.icon,
                        }}
                    ></label>
                    <div className="premium_label__wrapper">
                        <span className="premium_presets__label">
                            {preset.label}
                        </span>
                    </div>
                </div>
            );
        });
    }, [validPresetOptions, selectedPresetValue, updatePresets]);

    const presetRadioImageView = useMemo(
        () => (
            <div className="premium-presets-radio-image-wrap">
                {presetRadioImageItems}
            </div>
        ),
        [presetRadioImageItems],
    );

    const presetDropdownOptions = useMemo(() => {
        return validPresetOptions.map((p) => ({
            value: p.value,
            label: p.label,
        }));
    }, [validPresetOptions]);

    const presetDropdownView = useMemo(
        () => (
            <PBGSelectControl
                value={selectedPresetValue}
                onChange={updatePresets}
                options={presetDropdownOptions}
                label={label}
            />
        ),
        [selectedPresetValue, updatePresets, presetDropdownOptions, label],
    );

    if (!validPresetOptions.length) {
        return null;
    }

    return (
        <div
            className={clsx(
                className,
                "premium-presets-main-wrap",
                "components-base-control",
            )}
        >
            {presetInputType === "dropdown" && presetDropdownView}
            {presetInputType === "radioImage" && presetRadioImageView}
        </div>
    );
}

export default memo(PBGPresetsControl);
