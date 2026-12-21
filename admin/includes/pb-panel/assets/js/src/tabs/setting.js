/**
 * External dependencies
 */
import { useDispatch, useSelector } from "react-redux";

/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useState } from "@wordpress/element";
import { Spinner } from "@wordpress/components";

/**
 * Internal dependencies
 */
import AdvancedSwitcher from "../common/AdvancedSwitcher";
import Container from "../common/Container";
import { updateSettings } from "../features/settings/index";
import { actions } from "../features/Alert/AlertSlice";
import PBGCheckboxControl from "../../../../../../../src/components/PBGCheckboxControl";

const Setting = () => {
    const settings = useSelector((state) => state.settingStates.apiSettings);
    const [mapApi, setMapApi] = useState(settings?.["premium-map-key"]);
    const [isRegenerating, setIsRegenerating] = useState(false);
    const dispatch = useDispatch();
    const onChangeData = async (key, value) => {
        // Set loading state for regenerate assets button
        if (key === "premium-regenrate-assets") {
            setIsRegenerating(true);
        }

        const updatedData = { ...settings };
        updatedData[key] = value;
        dispatch(updateSettings(updatedData));
        const body = new FormData();

        body.append("action", "pb-panel-update-settings");
        body.append("nonce", PremiumBlocksPanelData.nonce);
        body.append("value", JSON.stringify(updatedData));

        try {
            const response = await fetch(PremiumBlocksPanelData.ajaxurl, {
                method: "POST",
                body,
            });
            if (response.status === 200) {
                const { success, data } = await response.json();
                if (success && data.setting) {
                    dispatch(
                        actions.createAlert({
                            message:
                                key == "premium-regenrate-assets"
                                    ? __(
                                        "Assets Regenerated !",
                                        "premium-blocks-for-gutenberg"
                                    )
                                    : __(
                                        "Settings saved.",
                                        "premium-blocks-for-gutenberg"
                                    ),
                            type: "success",
                        })
                    );
                }
            }
        } catch (e) {
            console.log(e);
            dispatch(
                actions.createAlert({
                    message: __("An unknown error occurred.", ""),
                    type: "error",
                })
            );
        } finally {
            // Reset loading state
            if (key === "premium-regenrate-assets") {
                setIsRegenerating(false);
            }
        }
    };

    return (
        <Container>
            <div className="pb-settings">
                <div className="pb-api-settings">
                    <div className="pb-advanced-input pb-advanced-input-contain-subTitle">
                        <div>
                            <h2>
                                {__(
                                    "Google Maps API Key:",
                                    "premium-blocks-for-gutenberg"
                                )}
                            </h2>
                            <span>
                                {__(
                                    "Premium Maps Block uses the Free Maps Embed API. To get your API key,",
                                    "premium-blocks-for-gutenberg"
                                )}{" "}
                                <a
                                    href="https://developers.google.com/maps/documentation/embed/get-api-key"
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    {__(
                                        "see Embed API docs",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                </a>
                                {"."}
                            </span>
                        </div>
                        <div>
                            <input
                                type="text"
                                value={mapApi}
                                onChange={(e) => setMapApi(e.target.value)}
                                placeholder={__(
                                    "API Key",
                                    "premium-blocks-for-gutenberg"
                                )}
                            />
                        </div>
                        <button
                            type="button"
                            className="pb-button secondary primary pb-button-save-map"
                            onClick={() =>
                                onChangeData("premium-map-key", mapApi)
                            }
                        >
                            Save
                        </button>
                    </div>
                    <div
                        className="pb-advanced-input-subTitle"
                        style={{
                            flexDirection: "column",
                            alignItems: "flex-start",
                            rowGap: "20px",
                        }}
                    >
                        <PBGCheckboxControl
                            label={__(
                                "Use Javascript API",
                                "premium-blocks-for-gutenberg"
                            )}
                            onChange={(checked) =>
                                onChangeData("premium-map-api", checked)
                            }
                            checked={settings?.["premium-map-api"] ?? false}
                            help={
                                <>
                                    {__(
                                        "The Google Maps Javascript API is a paid service (costs per request, more features). Please Check out ",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                    <a
                                        href="https://developers.google.com/maps/documentation/javascript/usage-and-billing"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        {__(
                                            "Javascript API pricing info",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                    </a>
                                    {__(" and", "premium-blocks-for-gutenberg")}{" "}
                                    <a
                                        href="https://developers.google.com/maps/api-security-best-practices#restricting-api-keys"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        {__(
                                            "Restrictions and Limits",
                                            "premium-blocks-for-gutenberg"
                                        )}
                                    </a>
                                </>
                            }
                        />
                        {settings?.["premium-map-api"] && (
                            <PBGCheckboxControl
                                label={__(
                                    "Load Javascript API Script",
                                    "premium-blocks-for-gutenberg"
                                )}
                                onChange={(checked) =>
                                    onChangeData(
                                        "premium-load-map-api",
                                        checked
                                    )
                                }
                                checked={
                                    settings?.["premium-load-map-api"] ?? true
                                }
                                help={__(
                                    "Disable this if you are already loading the Google Maps Javascript API script by another plugin or theme to avoid conflicts.",
                                    "premium-blocks-for-gutenberg"
                                )}
                            />
                        )}
                    </div>
                </div>
                <div className="pb-setting-options">
                    <AdvancedSwitcher
                        label={__(
                            "Enable Font Awesome Icons",
                            "premium-blocks-for-gutenberg"
                        )}
                        onChange={(checked) =>
                            onChangeData("premium-fa-css", checked)
                        }
                        checked={settings?.["premium-fa-css"] || false}
                        description={__(
                            "This will load Font Awesome Icons to be used within Premium Blocks.",
                            "premium-blocks-for-gutenberg"
                        )}
                    />
                    <AdvancedSwitcher
                        label={__(
                            "Allow SVG & JSON Uploads",
                            "premium-blocks-for-gutenberg"
                        )}
                        onChange={(checked) =>
                            onChangeData("premium-upload-json", checked)
                        }
                        checked={settings?.["premium-upload-json"] || false}
                        description={__(
                            "This option will be used to upload JSON and SVG files in lottie animation block.",
                            "premium-blocks-for-gutenberg"
                        )}
                    />
                    <AdvancedSwitcher
                        label={__(
                            "Enable Global Setting SideBar in Post Editor",
                            "premium-blocks-for-gutenberg"
                        )}
                        onChange={(checked) =>
                            onChangeData("enable-post-editor-sidebar", checked)
                        }
                        checked={
                            settings?.["enable-post-editor-sidebar"] || false
                        }
                        description={__(
                            "This option will be used to Enable Global Setting SideBar in Post Editor.",
                            "premium-blocks-for-gutenberg"
                        )}
                    />
                    {PremiumBlocksPanelData?.isBlockTheme && (
                        <AdvancedSwitcher
                            label={__(
                                "Enable Global Setting SideBar in Site Editor",
                                "premium-blocks-for-gutenberg"
                            )}
                            onChange={(checked) =>
                                onChangeData(
                                    "enable-site-editor-sidebar",
                                    checked
                                )
                            }
                            checked={
                                settings?.["enable-site-editor-sidebar"] ||
                                false
                            }
                            description={__(
                                "This option will be used to Enable Global Setting SideBar in Site Editor.",
                                "premium-blocks-for-gutenberg"
                            )}
                            style={{
                                opacity:
                                    !settings?.["enable-post-editor-sidebar"] &&
                                    "0.4",
                                pointerEvents:
                                    !settings?.["enable-post-editor-sidebar"] &&
                                    "none",
                            }}
                        />
                    )}
                    <AdvancedSwitcher
                        label={__(
                            "Asset File Generation",
                            "premium-blocks-for-gutenberg"
                        )}
                        onChange={(checked) =>
                            onChangeData("generate-assets-files", checked)
                        }
                        checked={settings?.["generate-assets-files"] || false}
                        description={__(
                            "Premium Blocks loads CSS inline by default. Enable this option to generate separate CSS file for Premium blocks for Gutenberg blocks.",
                            "premium-blocks-for-gutenberg"
                        )}
                        style={{
                            border: "none",
                            paddingBottom: "0px",
                        }}
                    />
                    {settings?.["generate-assets-files"] && (
                        <div className="pb-advanced-input pb-advanced-input-contain-subTitle">
                            <div>
                                <h2>
                                    {__(
                                        "Asset Regeneration",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                </h2>
                                <span>
                                    {__(
                                        "This option will clear and regenerate all previously generated CSS files for Premium Blocks. Use it if you’re experiencing styling, layout, or color issues on your pages.",
                                        "premium-blocks-for-gutenberg"
                                    )}
                                </span>
                            </div>
                            <button
                                type="button"
                                className="pb-button secondary primary"
                                onClick={() =>
                                    onChangeData(
                                        "premium-regenrate-assets",
                                        true
                                    )
                                }
                                disabled={isRegenerating}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "8px",
                                    opacity: isRegenerating ? 0.7 : 1,
                                    pointerEvents: isRegenerating
                                        ? "none"
                                        : "auto",
                                    ...(isRegenerating
                                        ? { backgroundColor: "#333" }
                                        : {}),
                                }}
                            >
                                {isRegenerating && (
                                    <Spinner
                                        style={{
                                            width: "14px",
                                            height: "14px",
                                            margin: "0",
                                        }}
                                    />
                                )}
                                {__(
                                    isRegenerating
                                        ? "Regenerating..."
                                        : "Regenerate Assets",
                                    "premium-blocks-for-gutenberg"
                                )}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </Container>
    );
};

export default Setting;
