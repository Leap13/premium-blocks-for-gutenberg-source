import { CheckboxControl } from "@wordpress/components";

function PBGCheckboxControl({ label, checked, onChange, help }) {
    return (
        <div className="pbg-checkbox-control premium-blocks__base-control">
            <CheckboxControl
                label={label}
                checked={checked}
                onChange={onChange}
                help={help}
                __nextHasNoMarginBottom={true}
            />
        </div>
    );
}

export default PBGCheckboxControl;
