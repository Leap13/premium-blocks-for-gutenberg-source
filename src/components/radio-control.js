/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useState, Fragment, memo } from "@wordpress/element";
import { ButtonGroup, Button } from "@wordpress/components";

const RadioComponent = ({
    value,
    onChange,
    label,
    choices,
    showIcons = false,
    defaultValue = "",
}) => {
    const HandleChange = (newVal) => {
        setState(newVal);
        onChange(newVal);
        if (newVal === value) {
            setState(defaultValue);
            onChange(defaultValue);
        }
    };

    let defaultVal = "";
    value = value ? value : defaultVal;
    const [state, setState] = useState(value);
    const renderButtons = () => {
        return (
            <Fragment>
                {choices.map((choice, index) => {
                    return (
                        <Button
                            key={index}
                            isTertiary
                            className={
                                choice.value === value ? "active-radio" : ""
                            }
                            onClick={() => {
                                HandleChange(choice.value);
                            }}
                        >
                            {showIcons ? choice.icon : choice.label}
                        </Button>
                    );
                })}
            </Fragment>
        );
    };
    return (
        <div className={`premium-blocks__base-control`}>
            {label && (
                <header>
                    <span className="customize-control-title premium-control-title">
                        {label}
                    </span>
                </header>
            )}
            <ButtonGroup className="premium-radio-container-control">
                {renderButtons()}
            </ButtonGroup>
        </div>
    );
};

export default memo(RadioComponent);
