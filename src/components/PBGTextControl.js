/**
 * Wordpress dependencies
 */
import { TextControl, TextareaControl } from "@wordpress/components";

function PBGTextControl({
    label,
    value,
    onChange,
    help,
    type = "text",
    className = "",
    placeholder = "",
    isTextarea = false,
    rows = 4,
}) {
    return (
        <div className="pbg-text-control premium-blocks__base-control">
            {!isTextarea ? (
                <TextControl
                    label={label}
                    type={type}
                    value={value}
                    className={className}
                    onChange={(value) => onChange(value)}
                    help={help}
                    placeholder={placeholder}
                    __next40pxDefaultSize={true}
                    __nextHasNoMarginBottom={true}
                />
            ) : (
                <TextareaControl
                    label={label}
                    value={value}
                    onChange={(value) => onChange(value)}
                    help={help}
                    rows={rows}
                    __nextHasNoMarginBottom={true}
                />
            )}
        </div>
    );
}

export default PBGTextControl;
