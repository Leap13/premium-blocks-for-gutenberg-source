/**
 * Wordpressd dependencies
 */
import { __ } from "@wordpress/i18n";

/**
 * Internal dependencies
 */
import Navigator from "./components/navigator";
import ColorsScreen from "./screens/ColorsScreen";
import LayoutSettingsScreen from "./screens/LayoutSettingsScreen";
import RootScreen from "./screens/RootScreen";
import TypographyScreen from "./screens/TypographyScreen";

const GlobalStylesUI = () => {
    return (
        <Navigator
            className="premium-global-styles-sidebar__navigator-provider"
            initialPath="/"
        >
            <Navigator.Screen path="/">
                <RootScreen />
            </Navigator.Screen>
            <Navigator.Screen path="/colors">
                <ColorsScreen />
            </Navigator.Screen>
            <Navigator.Screen path="/typography">
                <TypographyScreen />
            </Navigator.Screen>
            <Navigator.Screen path="/container-settings">
                <LayoutSettingsScreen />
            </Navigator.Screen>
        </Navigator>
    );
};

export default GlobalStylesUI;
