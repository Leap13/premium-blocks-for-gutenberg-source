/**
 * Wordpress dependencies
 */
import { Fragment, useState, useEffect, memo } from "@wordpress/element";
import { __ } from "@wordpress/i18n";

/**
 * Internal dependencies
 */
import AdvancedColorControl from "./Color Control/ColorComponent";
import SpacingControl from "./premium-responsive-spacing";
import PBGRadioControl from "./PBGRadioControl";

const PremiumBorder = (props) => {
    let value = props.value;
    let directions = {
        top: "",
        right: "",
        bottom: "",
        left: "",
    };
    let defaultValues = {
        borderType: "none",
        borderColor: "",
        borderWidth: {
            Desktop: directions,
            Tablet: directions,
            Mobile: directions,
        },
        borderRadius: {
            Desktop: directions,
            Tablet: directions,
            Mobile: directions,
        },
    };
    value = value ? { ...defaultValues, ...value } : defaultValues;
    const [borderValue, setBorderValue] = useState(value);
    const { onChange } = props;
    const { borderColor, borderType, borderWidth, borderRadius } = borderValue;

    const borderTypes = [
        {
            value: "solid",
            icon: (
                <span
                    className={`premium-blocks-border-type premium-blocks-border-type-solid`}
                />
            ),
            label: __("Solid", "premium-blocks-for-gutenberg"),
        },
        {
            value: "dotted",
            icon: (
                <span
                    className={`premium-blocks-border-type premium-blocks-border-type-dotted`}
                />
            ),
            label: __("Dotted", "premium-blocks-for-gutenberg"),
        },
        {
            value: "dashed",
            icon: (
                <span
                    className={`premium-blocks-border-type premium-blocks-border-type-dashed`}
                />
            ),
            label: __("Dashed", "premium-blocks-for-gutenberg"),
        },

        {
            value: "double",
            icon: (
                <span
                    className={`premium-blocks-border-type premium-blocks-border-type-double`}
                />
            ),
            label: __("Double", "premium-blocks-for-gutenberg"),
        },
    ];

    const onChangeBorder = (item, value) => {
        const inialState = { ...borderValue };
        inialState[item] = value;
        onChange(inialState);
        setBorderValue(inialState);
    };

    useEffect(() => {
        if (borderValue !== value) {
            setBorderValue(value);
        }
    }, [props]);

    return (
        <div className=" premium-blocks__base-control">
            <Fragment>
                <PBGRadioControl
                    label={
                        props.label
                            ? props.label
                            : __("Border", "premium-blocks-for-gutenberg")
                    }
                    value={borderType === "none" ? "" : borderType} // This condition addresses the reset state.
                    onChange={(value) => onChangeBorder("borderType", value)}
                    choices={borderTypes}
                    isBlock={false}
                    isSmall={true}
                    isDeselectable={false}
                    showIcons={true}
                    resetButton={true}
                    resetHandle={() => onChangeBorder("borderType", "none")}
                    resetDefaultState={
                        "none" === borderType || "" === borderType
                    }
                />
                {"none" !== borderType && "" !== borderType && (
                    <SpacingControl
                        label={__("Border Width ")}
                        value={borderWidth}
                        responsive={true}
                        showUnits={false}
                        onChange={(value) =>
                            onChangeBorder("borderWidth", { ...value })
                        }
                    />
                )}
                {"none" !== borderType && "" !== borderType && (
                    <Fragment>
                        <AdvancedColorControl
                            label={__(
                                "Border Color",
                                "premium-blocks-for-gutenberg",
                            )}
                            colorValue={borderColor}
                            colorDefault={""}
                            onColorChange={(value) =>
                                onChangeBorder("borderColor", value)
                            }
                        />
                    </Fragment>
                )}
                <SpacingControl
                    label={__("Border Radius")}
                    value={borderRadius}
                    responsive={true}
                    showUnits={false}
                    onChange={(value) =>
                        onChangeBorder("borderRadius", { ...value })
                    }
                />
            </Fragment>
        </div>
    );
};
export default memo(PremiumBorder);
