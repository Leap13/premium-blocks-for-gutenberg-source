/**
 * External dependencies
 */
import WebFont from "webfontloader";

/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useContext, useEffect } from "@wordpress/element";

/**
 * Internal dependencies
 */
import PBGTypoControl from "../../../components/PBGTypoControl";
import PBGCheckboxControl from "../../../components/PBGCheckboxControl";
import ScreenHeader from "../components/header";
import defaults from "../helpers/defaults";
import SettingsContext from "../store/settings-store";
import { filterEmptyAttributes } from "../../../components/HelperFunction";

const TypographyScreen = (props) => {
    const {
        globalTypography,
        setGlobalTypography,
        applyTypographyToDefault,
        setApplyTypographyToDefault,
    } = useContext(SettingsContext);

    const { typography: defaultValues } = defaults;

    const getElementValue = (element) => {
        let value = globalTypography?.[element] || defaultValues?.[element];
        return value;
    };

    useEffect(() => {
        const allTypography = [
            getElementValue("heading1"),
            getElementValue("heading2"),
            getElementValue("heading3"),
            getElementValue("heading4"),
            getElementValue("heading5"),
            getElementValue("heading6"),
            getElementValue("button"),
            getElementValue("paragraph"),
        ];
        // An element saved without a font family must be skipped too, the font loader crashes the editor on undefined.
        const googleFonts = allTypography
            .filter(
                (typography) =>
                    typography?.fontFamily &&
                    typography.fontFamily !== "Default"
            )
            .map((typography) => typography.fontFamily);
        if (googleFonts.length > 0) {
            WebFont.load({
                google: {
                    families: googleFonts,
                },
            });
        }
    }, [globalTypography]);

    const toString = (object) => {
        object = {
            ...object,
            Desktop: object.Desktop?.toString(),
            Tablet: object.Tablet?.toString(),
            Mobile: object.Mobile?.toString(),
        };
        return object;
    };

    const changeHandler = (element, value) => {
        // Convert values to string.
        const mainValue = value || defaults.typography?.[element];
        Object.keys(mainValue).forEach(function (key, index) {
            mainValue[key] =
                typeof mainValue[key] === "object"
                    ? toString(mainValue[key])
                    : mainValue[key];
        });
        const updatedTypography = { ...globalTypography };
        updatedTypography[element] = mainValue;
        const filteredTypography = filterEmptyAttributes(updatedTypography);
        setGlobalTypography(filteredTypography || {});
    };

    return (
        <>
            <ScreenHeader
                title={__("Typography", "premium-blocks-for-gutenberg")}
                description={__(
                    "Manage the typography settings for different elements.",
                    "premium-blocks-for-gutenberg",
                )}
            />
            <div className="premium-typography-screen">
                <div className="premium-element-typography">
                    <h1
                        style={{
                            fontFamily:
                                getElementValue("heading1")?.fontFamily ===
                                "Default"
                                    ? ""
                                    : getElementValue("heading1")?.fontFamily,
                            fontSize: "34px",
                            textDecoration: "none",
                            lineHeight: "normal",
                            textTransform: "none",
                            fontWeight: "600",
                        }}
                        className="premium-element-typography-title"
                    >
                        {__("Heading 1", "premium-blocks-for-gutenberg")}
                    </h1>
                    <PBGTypoControl
                        value={getElementValue("heading1")}
                        onChange={(newValue) =>
                            changeHandler("heading1", newValue)
                        }
                    />
                </div>
                <div className="premium-element-typography">
                    <h2
                        style={{
                            fontFamily:
                                getElementValue("heading2")?.fontFamily ===
                                "Default"
                                    ? ""
                                    : getElementValue("heading2")?.fontFamily,
                            fontSize: "30px",
                            textDecoration: "none",
                            lineHeight: "normal",
                            textTransform: "none",
                            fontWeight: "600",
                        }}
                        className="premium-element-typography-title"
                    >
                        {__("Heading 2", "premium-blocks-for-gutenberg")}
                    </h2>
                    <PBGTypoControl
                        value={getElementValue("heading2")}
                        onChange={(newValue) =>
                            changeHandler("heading2", newValue)
                        }
                    />
                </div>
                <div className="premium-element-typography">
                    <h3
                        style={{
                            fontFamily:
                                getElementValue("heading3")?.fontFamily ===
                                "Default"
                                    ? ""
                                    : getElementValue("heading3")?.fontFamily,
                            fontSize: "26px",
                            textDecoration: "none",
                            lineHeight: "normal",
                            textTransform: "none",
                            fontWeight: "600",
                        }}
                        className="premium-element-typography-title"
                    >
                        {__("Heading 3", "premium-blocks-for-gutenberg")}
                    </h3>
                    <PBGTypoControl
                        value={getElementValue("heading3")}
                        onChange={(newValue) =>
                            changeHandler("heading3", newValue)
                        }
                    />
                </div>
                <div className="premium-element-typography">
                    <h4
                        style={{
                            fontFamily:
                                getElementValue("heading4")?.fontFamily ===
                                "Default"
                                    ? ""
                                    : getElementValue("heading4")?.fontFamily,
                            fontSize: "22px",
                            textDecoration: "none",
                            lineHeight: "normal",
                            textTransform: "none",
                            fontWeight: "600",
                        }}
                        className="premium-element-typography-title"
                    >
                        {__("Heading 4", "premium-blocks-for-gutenberg")}
                    </h4>
                    <PBGTypoControl
                        value={getElementValue("heading4")}
                        onChange={(newValue) =>
                            changeHandler("heading4", newValue)
                        }
                    />
                </div>
                <div className="premium-element-typography">
                    <h5
                        style={{
                            fontFamily:
                                getElementValue("heading5")?.fontFamily ===
                                "Default"
                                    ? ""
                                    : getElementValue("heading5")?.fontFamily,
                            fontSize: "18px",
                            textDecoration: "none",
                            lineHeight: "normal",
                            textTransform: "none",
                            fontWeight: "600",
                        }}
                        className="premium-element-typography-title"
                    >
                        {__("Heading 5", "premium-blocks-for-gutenberg")}
                    </h5>
                    <PBGTypoControl
                        value={getElementValue("heading5")}
                        onChange={(newValue) =>
                            changeHandler("heading5", newValue)
                        }
                    />
                </div>
                <div className="premium-element-typography">
                    <h6
                        style={{
                            fontFamily:
                                getElementValue("heading6")?.fontFamily ===
                                "Default"
                                    ? ""
                                    : getElementValue("heading6")?.fontFamily,
                            fontSize: "14px",
                            textDecoration: "none",
                            lineHeight: "normal",
                            textTransform: "none",
                            fontWeight: "600",
                        }}
                        className="premium-element-typography-title"
                    >
                        {__("Heading 6", "premium-blocks-for-gutenberg")}
                    </h6>
                    <PBGTypoControl
                        value={getElementValue("heading6")}
                        onChange={(newValue) =>
                            changeHandler("heading6", newValue)
                        }
                    />
                </div>
                <div className="premium-element-typography">
                    <span
                        style={{
                            fontFamily:
                                getElementValue("button")?.fontFamily ===
                                "Default"
                                    ? ""
                                    : getElementValue("button")?.fontFamily,
                            textDecoration: "none",
                            lineHeight: "normal",
                            textTransform: "none",
                            fontWeight: "600",
                        }}
                        className="premium-element-typography-title"
                    >
                        {__("Buttons", "premium-blocks-for-gutenberg")}
                    </span>
                    <PBGTypoControl
                        value={getElementValue("button")}
                        onChange={(newValue) =>
                            changeHandler("button", newValue)
                        }
                    />
                </div>
                <div className="premium-element-typography">
                    <p
                        style={{
                            fontFamily:
                                getElementValue("paragraph")?.fontFamily ===
                                "Default"
                                    ? ""
                                    : getElementValue("paragraph")?.fontFamily,
                            textDecoration: "none",
                            lineHeight: "normal",
                            textTransform: "none",
                            fontWeight: "600",
                        }}
                        className="premium-element-typography-title"
                    >
                        {__("Text", "premium-blocks-for-gutenberg")}
                    </p>
                    <PBGTypoControl
                        value={getElementValue("paragraph")}
                        onChange={(newValue) =>
                            changeHandler("paragraph", newValue)
                        }
                    />
                </div>
                <PBGCheckboxControl
                    label={__(
                        "Apply to Native Gutenberg Blocks",
                        "premium-blocks-for-gutenberg",
                    )}
                    checked={applyTypographyToDefault || ""}
                    onChange={() =>
                        setApplyTypographyToDefault(!applyTypographyToDefault)
                    }
                    __nextHasNoMarginBottom={true}
                />
            </div>
        </>
    );
};

export default TypographyScreen;
