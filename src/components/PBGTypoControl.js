/**
 * External dependencies
 */
import isEqual from "lodash/isEqual";

/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useMemo, Fragment } from "@wordpress/element";
import { Dropdown, Button } from "@wordpress/components";

/**
 * Internal dependencies
 */
import googleFonts from "./premium-fonts";
import PBGResponsiveRangeControl from "./PBGRangeControl/pbg-responsive-range-control";
import PBGSelectControl from "./PBGSelectControl";
import PBGRadioControl from "./PBGRadioControl";
import PBGAdvancedSelectControl from "./PBGAdvancedSelectControl";
import { loadGoogleFont } from "./typography/util";
import { filterEmptyAttributes } from "./HelperFunction";

const defaultValues = {
    fontWeight: "Default",
    fontStyle: "",
    textTransform: "",
    fontFamily: "Default",
    textDecoration: "",
    letterSpacing: {
        Desktop: "",
        Tablet: "",
        Mobile: "",
        unit: "px",
    },
    lineHeight: {
        Desktop: "",
        Tablet: "",
        Mobile: "",
        unit: "px",
    },
    fontSize: {
        Desktop: "",
        Tablet: "",
        Mobile: "",
        unit: {
            Desktop: "px",
            Tablet: "px",
            Mobile: "px",
        },
    },
};

const STYLE = [
    {
        value: "normal",
        label: __("Normal", "premium-blocks-for-gutenberg"),
    },
    {
        value: "italic",
        label: __("Italic", "premium-blocks-for-gutenberg"),
    },
    {
        value: "oblique",
        label: __("Oblique", "premium-blocks-for-gutenberg"),
    },
];

const TEXT_TRANSFORMS = [
    {
        value: "capitalize",
        icon: (
            <span className="data-variant" data-variant={"capitalize"}></span>
        ),
        label: __("Capitalize", "premium-blocks-for-gutenberg"),
    },
    {
        value: "uppercase",
        icon: <span className="data-variant" data-variant={"uppercase"}></span>,
        label: __("Uppercase", "premium-blocks-for-gutenberg"),
    },
];

const TEXT_DECORATIONS = [
    {
        value: "line-through",
        icon: (
            <span className="data-variant" data-variant={"line-through"}></span>
        ),
        label: __("Line Through", "premium-blocks-for-gutenberg"),
    },
    {
        value: "underline",
        icon: <span className="data-variant" data-variant={"underline"}></span>,
        label: __("Underline", "premium-blocks-for-gutenberg"),
    },
];

const WEIGHTS = Array.from({ length: 9 }, (_, i) => {
    const weightValue = (i + 1) * 100;
    return {
        value: String(weightValue),
        label: __(String(weightValue), "premium-blocks-for-gutenberg"),
    };
});

WEIGHTS.unshift({
    value: "Default",
    label: __("Default", "premium-blocks-for-gutenberg"),
});

function PBGTypoControl({
    onChange,
    value: incommingValue,
    hideLabelFromVision = false,
    label = __("Typography", "premium-blocks-for-gutenberg"),
}) {
    const value = incommingValue || defaultValues;

    const fonts = useMemo(() => {
        const baseFonts = [
            {
                value: "Default",
                label: __("Default", "premium-blocks-for-gutenberg"),
                weight: [
                    __("Default", "premium-blocks-for-gutenberg"),
                    "100",
                    "200",
                    "300",
                    "400",
                    "500",
                    "600",
                    "700",
                    "800",
                    "900",
                ],
                google: false,
            },
            {
                value: "Arial",
                label: "Arial",
                weight: [
                    __("Default", "premium-blocks-for-gutenberg"),
                    "100",
                    "200",
                    "300",
                    "400",
                    "500",
                    "600",
                    "700",
                    "800",
                    "900",
                ],
                google: false,
            },
            {
                value: "Helvetica",
                label: "Helvetica",
                weight: [
                    __("Default", "premium-blocks-for-gutenberg"),
                    "100",
                    "200",
                    "300",
                    "400",
                    "500",
                    "600",
                    "700",
                    "800",
                    "900",
                ],
                google: false,
            },
            {
                value: "Times New Roman",
                label: "Times New Roman",
                weight: [
                    __("Default", "premium-blocks-for-gutenberg"),
                    "100",
                    "200",
                    "300",
                    "400",
                    "500",
                    "600",
                    "700",
                    "800",
                    "900",
                ],
                google: false,
            },
            {
                value: "Georgia",
                label: "Georgia",
                weight: [
                    __("Default", "premium-blocks-for-gutenberg"),
                    "100",
                    "200",
                    "300",
                    "400",
                    "500",
                    "600",
                    "700",
                    "800",
                    "900",
                ],
                google: false,
            },
        ];

        const performance = PremiumBlocksSettings.performance || {};
        const enableSelectGoogleFonts =
            performance?.["premium-enable-allowed-fonts"] || false;
        const selectedGoogleFonts = performance?.["premium-google-fonts"] || [];

        // Add Google fonts
        const googleFontsList = Object.keys(googleFonts || {}).reduce(
            (acc, k) => {
                if (
                    enableSelectGoogleFonts &&
                    !selectedGoogleFonts.includes(k)
                ) {
                    return acc;
                }
                acc.push({
                    value: k,
                    label: k,
                    weight: googleFonts[k].weight,
                    google: true,
                });
                return acc;
            },
            [],
        );

        // Add local fonts
        const localFontsList = (PremiumBlocksSettings.localFonts || []).map(
            (fontFamily) => ({
                value: fontFamily.replace(/"/g, ""),
                label: fontFamily.replace(/"/g, ""),
                weight: [], // Assuming local fonts might not have predefined weights in this structure
                custom: true,
            }),
        );

        return [...baseFonts, ...googleFontsList, ...localFontsList];
    }, []);

    const changeTypography = (item, newValue) => {
        let initialState = { ...value };
        if (item === "fontFamily") {
            initialState["fontWeight"] = "Default";
        }
        initialState[item] = newValue;

        let filteredState = filterEmptyAttributes(initialState);

        if (item === "fontSize") {
            filteredState = {
                ...filteredState,
                fontSize: {
                    ...filteredState.fontSize,
                    ...(initialState.fontSize?.unit
                        ? { unit: { ...initialState.fontSize?.unit } }
                        : {}),
                },
            };

            if (Object.entries(filteredState.fontSize).length === 0)
                delete filteredState.fontSize;
        }

        onChange(filteredState);
    };

    return (
        <div className="pbg-typography-control premium-blocks__base-control">
            {!hideLabelFromVision && (
                <header>
                    <span className="premium-control-title">{label}</span>

                    {!isEqual(
                        filterEmptyAttributes(value),
                        filterEmptyAttributes(defaultValues),
                    ) ? (
                        <span className="pbg-change-indicator"></span>
                    ) : (
                        ""
                    )}
                </header>
            )}

            <div className="pbg-typography-inputs__wrapper">
                <Dropdown
                    className="pbg-dropdown-toggle-btn"
                    contentClassName="pbg-dropdown-content pbg-typography-dropdown-content"
                    popoverProps={{
                        placement: "bottom-end",
                    }}
                    renderToggle={({ isOpen, onToggle }) => (
                        <Button onClick={onToggle} aria-expanded={isOpen}>
                            <i className="dashicons dashicons-edit" />
                        </Button>
                    )}
                    renderContent={() => (
                        <Fragment>
                            <PBGAdvancedSelectControl
                                label={__(
                                    "Font Family",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={value.fontFamily}
                                options={fonts}
                                onChange={(option) => {
                                    if (option) loadGoogleFont(option);

                                    changeTypography(
                                        "fontFamily",
                                        option || "",
                                    );
                                }}
                                isResponsive={false}
                                isClearable={false}
                            />
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Font Size",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={value.fontSize}
                                onChange={(value) =>
                                    changeTypography("fontSize", value)
                                }
                                showUnit={true}
                                max={200}
                                units={["px", "em"]}
                            />
                            <PBGSelectControl
                                label={__(
                                    "Weight",
                                    "premium-blocks-for-gutenberg",
                                )}
                                options={WEIGHTS}
                                value={value.fontWeight}
                                onChange={(value) => {
                                    changeTypography("fontWeight", value);
                                }}
                                labelPosition={"side"}
                            />
                            <PBGSelectControl
                                label={__(
                                    "Style",
                                    "premium-blocks-for-gutenberg",
                                )}
                                options={STYLE}
                                value={value.fontStyle}
                                onChange={(value) => {
                                    changeTypography("fontStyle", value);
                                }}
                                labelPosition={"side"}
                            />
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Line Height (PX)",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={value["lineHeight"]}
                                onChange={(value) =>
                                    changeTypography("lineHeight", value)
                                }
                                min={0}
                                max={200}
                            />
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Letter Spacing (PX)",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={value["letterSpacing"]}
                                onChange={(value) =>
                                    changeTypography("letterSpacing", value)
                                }
                                step={0.1}
                                min={-5}
                                max={100}
                            />
                            <div className="pbg-typography-variant">
                                <PBGRadioControl
                                    label={__(
                                        "Transform",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={value.textTransform}
                                    choices={TEXT_TRANSFORMS}
                                    onChange={(value) => {
                                        changeTypography(
                                            "textTransform",
                                            value,
                                        );
                                    }}
                                    showIcons={true}
                                />
                                <PBGRadioControl
                                    label={__(
                                        "Decoration",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={value.textDecoration}
                                    choices={TEXT_DECORATIONS}
                                    onChange={(value) => {
                                        changeTypography(
                                            "textDecoration",
                                            value,
                                        );
                                    }}
                                    showIcons={true}
                                />
                            </div>
                        </Fragment>
                    )}
                />
                <div className="premium-btn-reset-wrap">
                    <button
                        className="premium-reset-btn "
                        disabled={isEqual(
                            filterEmptyAttributes(value),
                            filterEmptyAttributes(defaultValues),
                        )}
                        onClick={(e) => {
                            e.preventDefault();
                            onChange(undefined);
                        }}
                    ></button>
                </div>
            </div>
        </div>
    );
}

export default PBGTypoControl;
