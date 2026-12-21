/**
 * Wordpress dependencies
 */
import { useContext } from "@wordpress/element";
import { useSelect } from "@wordpress/data";

/**
 * Internal dependencies
 */
import SettingsContext from "../store/settings-store";
import PalettePreview from "./color-palettes/PalettePreview";

const ThemeColorPalette = () => {
    const { setCustomColors, customColors } = useContext(SettingsContext);

    const { _colors } =
        useSelect((select) => {
            const settingsColors =
                select("core/block-editor").getSettings().colors;

            return {
                _colors: settingsColors,
            };
        }) || [];

    const themeColors = _colors.map((color) => {
        return {
            name: color.name,
            color: color.color,
            slug: color.slug,
            skipModal: true,
            default: true,
        };
    });

    const handleChangeColor = (value, id) => {
        let newColors = [...customColors].map((color) =>
            color.slug === id ? { ...color, color: value } : color,
        );

        setCustomColors(newColors);
    };

    return (
        <div className={`premium-palettes-preview`}>
            <PalettePreview
                onClick={() => {}}
                colors={themeColors}
                customColors={customColors}
                onChange={(v, id) => handleChangeColor(v, id)}
                skipModal={false}
                handleClickReset={(id) => handleChangeColor("", id)}
            />
        </div>
    );
};

export default ThemeColorPalette;
