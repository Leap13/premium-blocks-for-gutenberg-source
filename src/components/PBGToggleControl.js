/**
 * Wordpress dependencies
 */
import { ToggleControl } from "@wordpress/components";

function PBGToggleControl({
    label,
    checked,
    onChange,
    help,
    disabled = false,
    className = "",
}) {
    return (
        <div className="pbg-toggle-control premium-blocks__base-control">
            <ToggleControl
                label={label}
                checked={checked}
                onChange={(value) => onChange(value)}
                help={help}
                disabled={disabled}
                className={className}
                __nextHasNoMarginBottom={true}
            />
        </div>
    );
}

export default PBGToggleControl;
