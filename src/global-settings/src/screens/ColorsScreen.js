/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useContext } from "@wordpress/element";

/**
 * Internal dependencies
 */
import ScreenHeader from "../components/header";
import SettingsContext from "../store/settings-store";
import ColorPalettes from "../components/color-palette";
import ThemeColorPalette from "../components/ThemeColorPalette";
import PBGRadioControl from "../../../components/PBGRadioControl";
import PBGCheckboxControl from "../../../components/PBGCheckboxControl";

const ColorsScreen = () => {
    const {
        colorPalette,
        setColorPalette,
        colorPalettes,
        setColorPalettes,
        applyColorsToDefault,
        setApplyColorsToDefault,
    } = useContext(SettingsContext);
    const options = [
        {
            label: __("Theme Defaults", "premium-blocks-for-gutenberg"),
            value: "theme",
        },
        {
            label: __("Premium Blocks", "premium-blocks-for-gutenberg"),
            value: "pbg",
        },
    ];
    return (
        <>
            <ScreenHeader
                title={__("Colors", "premium-blocks-for-gutenberg")}
                description={__(
                    "Manage your website colors based on your default theme colors or Premium Blocks color palette.",
                    "premium-blocks-for-gutenberg",
                )}
            />
            <div className="premium-global-colors-screen">
                <PBGRadioControl
                    label={__(
                        "Select a default color palette",
                        "premium-blocks-for-gutenberg",
                    )}
                    choices={options}
                    value={colorPalette}
                    isDeselectable={false}
                    onChange={(newType) => setColorPalette(newType)}
                />
                {colorPalette === "theme" && <ThemeColorPalette />}
                {colorPalette === "pbg" && (
                    <ColorPalettes
                        value={colorPalettes}
                        onChange={setColorPalettes}
                    />
                )}
                {colorPalette === "pbg" && (
                    <PBGCheckboxControl
                        label={__(
                            "Apply to Native Gutenberg Blocks",
                            "premium-blocks-for-gutenberg",
                        )}
                        checked={applyColorsToDefault || ""}
                        onChange={() =>
                            setApplyColorsToDefault(!applyColorsToDefault)
                        }
                    />
                )}
            </div>
        </>
    );
};

export default ColorsScreen;
