/**
 * WordPress dependencies
 */
import {
    Navigator as _Navigator,
    __experimentalNavigatorProvider as _NavigatorProvider,
    __experimentalNavigatorScreen as _NavigatorScreen,
    __experimentalNavigatorButton as _NavigatorButton,
    __experimentalNavigatorBackButton as _NavigatorBackButton,
} from "@wordpress/components";

/**
 * Navigator became stable in WordPress 6.8. On 6.5 - 6.7 the very same components are exported under
 * their __experimental names — core's own Global Styles sidebar used them there — and the props this
 * sidebar relies on ( initialPath, path, as ) are identical in both, so the older names can stand in
 * unchanged. Same fallback pattern the rest of this folder already uses for HStack, Item and friends.
 *
 * Without this the sidebar crashes on anything below 6.8, which would force "Requires at least: 6.8"
 * and keep a security release away from the sites that need it.
 *
 * Kept in one module because Navigator is a compound component: composing Screen, Button and
 * BackButton separately in three files would be three chances to get it subtly wrong.
 */
const buildFallback = () => {
    if (!_NavigatorProvider) {
        return undefined;
    }

    // A wrapper rather than assigning onto the imported component: that object belongs to
    // wp.components and is shared with core and every other plugin on the page.
    const Fallback = (props) => <_NavigatorProvider {...props} />;
    Fallback.displayName = "NavigatorCompat";
    Fallback.Screen = _NavigatorScreen;
    Fallback.Button = _NavigatorButton;
    Fallback.BackButton = _NavigatorBackButton;

    return Fallback;
};

const Navigator = _Navigator ?? buildFallback();

export default Navigator;
