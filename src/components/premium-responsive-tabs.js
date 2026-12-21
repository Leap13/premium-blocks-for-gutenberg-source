/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";

/**
 * Internal dependencies
 */
import AdvancedPanel from "./AdvancedPanel";
import PBGToggleControl from "./PBGToggleControl";

function PremiumResponsiveTabs(props) {
    const {
        onChangeDesktop = () => {},
        onChangeTablet = () => {},
        onChangeMobile = () => {},
        Desktop,
        Tablet,
        Mobile,
    } = props;

    return (
        <AdvancedPanel
            title={__("Responsive", "premium-blocks-for-gutenberg")}
            className="premium-panel-body"
            panelName={"pbg-responsive-general"}
        >
            <PBGToggleControl
                label={__("Hide in Desktop", "premium-blocks-for-gutenberg")}
                checked={Desktop}
                onChange={onChangeDesktop}
            />
            <PBGToggleControl
                label={__("Hide in Tablet", "premium-blocks-for-gutenberg")}
                checked={Tablet}
                onChange={onChangeTablet}
            />
            <PBGToggleControl
                label={__("Hide in Mobile", "premium-blocks-for-gutenberg")}
                checked={Mobile}
                onChange={onChangeMobile}
            />
        </AdvancedPanel>
    );
}
export default PremiumResponsiveTabs;
