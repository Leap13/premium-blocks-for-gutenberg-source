/**
 * Wordpress dependencies
 */
import { useState } from "@wordpress/element";

/**
 * Internal dependencies
 */
import PBGRadioControl from "./PBGRadioControl";
import Responsive from "./responsive";
import { getPreviewDeviceType } from "./PreviewType";
import { filterEmptyAttributes } from "./HelperFunction";

const PBGResponsiveRadioControl = ({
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
}) => {
    const [device, setDevice] = useState(getPreviewDeviceType());

    const handleChange = (val, dev) => {
        const updatedValue = { ...value, [dev]: val };
        const filteredValue = filterEmptyAttributes(updatedValue);
        onChange(filteredValue);
    };

    const renderRadioControl = (deviceType) => {
        return (
            <PBGRadioControl
                choices={choices}
                showIcons={showIcons}
                hideLabelFromVision={true}
                onChange={(newValue) => handleChange(newValue, deviceType)}
                value={value?.[deviceType]}
                help={help}
                columns={columns}
                showTooltip={showTooltip}
                resetButton={resetButton}
                resetHandle={resetHandle}
                resetDefaultState={resetDefaultState}
                isBlock={isBlock}
                isSmall={isSmall}
                isMedium={isMedium}
                isAdaptiveWidth={isAdaptiveWidth}
                isDeselectable={isDeselectable}
            />
        );
    };

    return (
        <div
            className={`pbg-responsive-radio-control components-base-control premium-blocks__base-control `}
        >
            <header>
                {label && (
                    <span className="premium-control-title">{label}</span>
                )}
                <Responsive onChange={(newDevice) => setDevice(newDevice)} />
            </header>
            {renderRadioControl(device) || renderRadioControl("Desktop")}
        </div>
    );
};

export default PBGResponsiveRadioControl;
