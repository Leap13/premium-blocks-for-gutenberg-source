import React, { Fragment } from "react";
import { useLocation } from "react-router-dom";
import Welcome from "./welcome";
import Blocks from "./options";
import Settings from "./setting";
import RollBack from "./rollback";
import System from "./system";
import GlobalFeatures from "./GlobalFeatures";
import Performance from "./performance";
import Integrations from "./integrations";

function SettingsRoute({ store }) {
    const query = new URLSearchParams(useLocation().search);
    const page = query.get("page");
    const path = query.get("path");
    const currentEvent = query.get("event");

    let routePage = <p>Default route fallback</p>;

    if (PremiumBlocksPanelData.home_slug === page) {
        switch (path) {
            case "blocks":
                routePage = (
                    <Blocks
                        options={PremiumBlocksPanelData.options}
                        values={PremiumBlocksPanelData.values}
                    />
                );
                break;
            case "settings":
                routePage = <Settings />;
                break;
            case "performance":
                routePage = <Performance />;
                break;
            case "integrations":
                routePage = <Integrations />;
                break;
            case "rollback":
                // Only for someone who may update plugins; anyone else gets the Welcome page.
                routePage = PremiumBlocksPanelData.system_info.can_rollback ? <RollBack /> : <Welcome />;
                break;
            case "system":
                routePage = <System />;
                break;
            case "global-features":
                routePage = <GlobalFeatures />;
                break;
            default:
                routePage = <Welcome />;
                break;
        }
    }

    return <Fragment>{routePage}</Fragment>;
}

export default SettingsRoute;
