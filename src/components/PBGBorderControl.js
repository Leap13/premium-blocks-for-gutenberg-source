/**
 * External dependencies
 */
import isEqual from "lodash/isEqual";
/**
 * Wordpress dependencies
 */
import { Fragment, memo, useMemo } from "@wordpress/element";
import { __ } from "@wordpress/i18n";

/**
 * Internal dependencies
 */
import AdvancedColorControl from "./Color Control/ColorComponent";
import PBGRadioControl from "./PBGRadioControl";
import PBGSpacingControl from "./PBGSpacingControl";
import { filterEmptyAttributes } from "./HelperFunction";
import Icons from "./icons";

const TEXT_DOMAIN = "premium-blocks-for-gutenberg";

const borderTypes = [
    {
        value: "none",
        icon: Icons.none,
        label: __("None", TEXT_DOMAIN),
    },
    {
        value: "solid",
        icon: (
            <span className="premium-blocks-border-type premium-blocks-border-type-solid" />
        ),
        label: __("Solid", TEXT_DOMAIN),
    },
    {
        value: "dotted",
        icon: (
            <span className="premium-blocks-border-type premium-blocks-border-type-dotted" />
        ),
        label: __("Dotted", TEXT_DOMAIN),
    },
    {
        value: "dashed",
        icon: (
            <span className="premium-blocks-border-type premium-blocks-border-type-dashed" />
        ),
        label: __("Dashed", TEXT_DOMAIN),
    },
    {
        value: "double",
        icon: (
            <span className="premium-blocks-border-type premium-blocks-border-type-double" />
        ),
        label: __("Double", TEXT_DOMAIN),
    },
];

const PBGBorderControl = ({
    value,
    onChange,
    label = __("Border", "premium-blocks-for-gutenberg"),
    defaultValue,
    disableBorderRadius = false,
}) => {
    const defaultValues = defaultValue
        ? defaultValue
        : {
              borderType: "",
              borderColor: "",
              borderWidth: undefined,
              borderRadius: undefined,
          };

    const currentValues = value ? value : defaultValues;

    const { borderColor, borderType, borderWidth, borderRadius } =
        currentValues;

    const handleBorderChange = (property, newValue) => {
        const updatedValue =
            typeof property === "string"
                ? { ...currentValues, [property]: newValue }
                : {
                      ...property,
                      borderRadius: { ...currentValues.borderRadius },
                  };

        onChange({
            ...filterEmptyAttributes(updatedValue),
            borderType: updatedValue.borderType,
        });
    };

    const isDefaultState = useMemo(() => {
        const currentFiltered = filterEmptyAttributes({
            borderType: currentValues.borderType,
            borderColor: currentValues.borderColor,
            borderWidth: currentValues.borderWidth,
        });

        const defaultFiltered = filterEmptyAttributes({
            borderType: defaultValues.borderType,
            borderColor: defaultValues.borderColor,
            borderWidth: defaultValues.borderWidth,
        });

        return isEqual(currentFiltered, defaultFiltered);
    }, [
        currentValues.borderType,
        currentValues.borderColor,
        currentValues.borderWidth,
    ]);

    const isBorderActive = borderType && borderType !== "none";

    return (
        <div className="pbg-border-control premium-blocks__base-control">
            <PBGRadioControl
                label={label}
                value={borderType}
                onChange={(value) => handleBorderChange("borderType", value)}
                choices={borderTypes}
                isBlock={false}
                isSmall={true}
                isDeselectable={false}
                showIcons={true}
                resetButton={true}
                resetHandle={() => {
                    defaultValue
                        ? onChange(defaultValues)
                        : handleBorderChange(defaultValues);
                }}
                resetDefaultState={isDefaultState}
            />
            {isBorderActive && (
                <Fragment>
                    <PBGSpacingControl
                        label={__("Border Width", TEXT_DOMAIN)}
                        value={borderWidth}
                        responsive={true}
                        showUnits={false}
                        onChange={(value) =>
                            handleBorderChange("borderWidth", value)
                        }
                    />
                    <AdvancedColorControl
                        label={__("Border Color", TEXT_DOMAIN)}
                        colorValue={borderColor}
                        onColorChange={(value) =>
                            handleBorderChange("borderColor", value)
                        }
                    />
                </Fragment>
            )}
            {!disableBorderRadius && (
                <PBGSpacingControl
                    label={__("Border Radius", TEXT_DOMAIN)}
                    value={borderRadius}
                    responsive={true}
                    showUnits={false}
                    onChange={(value) =>
                        handleBorderChange("borderRadius", value)
                    }
                />
            )}
        </div>
    );
};
export default memo(PBGBorderControl);
