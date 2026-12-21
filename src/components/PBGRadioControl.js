/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * Wordpress dependencies
 */
import {
    ToggleGroupControl as _ToggleGroupControl,
    __experimentalToggleGroupControl as _ExperimentalToggleGroupControl,
    ToggleGroupControlOption as _ToggleGroupControlOption,
    __experimentalToggleGroupControlOption as _ExperimentalToggleGroupControlOption,
    ToggleGroupControlOptionIcon as _ToggleGroupControlOptionIcon,
    __experimentalToggleGroupControlOptionIcon as _ExperimentalToggleGroupControlOptionIcon,
} from "@wordpress/components";
// Stable since WP 6.6; fall back to experimental on older WP6
const ToggleGroupControl = _ToggleGroupControl ?? _ExperimentalToggleGroupControl;
const ToggleGroupControlOption = _ToggleGroupControlOption ?? _ExperimentalToggleGroupControlOption;
const ToggleGroupControlOptionIcon = _ToggleGroupControlOptionIcon ?? _ExperimentalToggleGroupControlOptionIcon;

function PBGRadioControl({
    label,
    value,
    onChange,
    choices,
    help,
    columns,
    isBlock = true,
    isAdaptiveWidth = false,
    isDeselectable = true,
    isSmall = false,
    isMedium = false,
    showTooltip = false,
    showIcons = false,
    resetButton = false,
    resetHandle,
    resetDefaultState,
    hideLabelFromVision = false,
}) {
    return (
        <div className="pbg-radio-control premium-blocks__base-control">
            <ToggleGroupControl
                label={label}
                value={value || value === 0 ? value : undefined} // Undefined value is used for deactivate the active background color.
                onChange={(newValue) => onChange(newValue)}
                help={help}
                isBlock={isBlock}
                isAdaptiveWidth={isAdaptiveWidth}
                isDeselectable={isDeselectable}
                hideLabelFromVision={hideLabelFromVision}
                __nextHasNoMarginBottom={true}
                __next40pxDefaultSize={true}
                className={clsx({
                    "inline-control": !isBlock,
                    "no-transition": columns,
                    "button-size-small": isSmall,
                    "button-size-medium": isMedium,
                })}
                style={
                    columns
                        ? {
                              display: "grid",
                              gridTemplateColumns: `repeat(${columns},1fr)`,
                              gridTemplateRows: "auto 1fr",
                          }
                        : {}
                }
            >
                {showIcons
                    ? choices.map((choice, index) => (
                          <ToggleGroupControlOptionIcon
                              key={index}
                              label={choice.label}
                              icon={choice.icon}
                              value={choice.value}
                          />
                      ))
                    : choices.map((choice, index) => (
                          <ToggleGroupControlOption
                              key={index}
                              label={choice.label}
                              value={choice.value}
                              showTooltip={showTooltip}
                              aria-label={choice.help || choice.label}
                          />
                      ))}
                {resetButton && (
                    <div className="premium-btn-reset-wrap">
                        <button
                            className="premium-reset-btn"
                            disabled={resetDefaultState}
                            onClick={(e) => resetHandle(e)}
                        ></button>
                    </div>
                )}
            </ToggleGroupControl>
        </div>
    );
}

export default PBGRadioControl;
