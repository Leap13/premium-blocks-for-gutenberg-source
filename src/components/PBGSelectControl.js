/**
 * Wordpress dependencies
 */
import { SelectControl } from "@wordpress/components";

function PBGSelectControl({
    label,
    value,
    onChange,
    options,
    help,
    children,
    labelPosition = "top",
}) {
    return (
        <div className="pbg-select-control premium-blocks__base-control">
            {children ? (
                <SelectControl
                    label={label}
                    value={value}
                    onChange={(value) => onChange(value)}
                    options={options}
                    help={help}
                    labelPosition={labelPosition}
                    __next40pxDefaultSize={true}
                    __nextHasNoMarginBottom={true}
                >
                    {children}
                </SelectControl>
            ) : (
                <SelectControl
                    label={label}
                    value={value}
                    onChange={(value) => onChange(value)}
                    options={options}
                    help={help}
                    labelPosition={labelPosition}
                    __next40pxDefaultSize={true}
                    __nextHasNoMarginBottom={true}
                />
            )}
        </div>
    );
}

export default PBGSelectControl;
