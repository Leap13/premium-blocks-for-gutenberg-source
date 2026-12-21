/**
 * Wordpress dependencies
 */
import {
    NumberControl as _NumberControl,
    __experimentalNumberControl as _ExperimentalNumberControl,
} from "@wordpress/components";
// Stable since WP 6.4; fall back to experimental on older WP6
const NumberControl = _NumberControl ?? _ExperimentalNumberControl;

function PBGNumberControl({
    label,
    value,
    onChange,
    min = -Infinity,
    max = Infinity,
    step = 1,
}) {
    return (
        <div className="pbg-number-control premium-blocks__base-control">
            <NumberControl
                label={label}
                value={value}
                onChange={(value) => onChange(value)}
                min={min}
                max={max}
                step={step}
                __next40pxDefaultSize={true}
            />
        </div>
    );
}

export default PBGNumberControl;
