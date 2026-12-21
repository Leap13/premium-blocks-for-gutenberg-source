import { __ } from "@wordpress/i18n";
import Container from "../common/Container";
import { useDispatch, useSelector } from "react-redux";
import { updateIntegrations } from "../features/integrations/index";
import { actions } from "../features/Alert/AlertSlice";

const Integrations = () => {
    const integrations = useSelector((state) => state.integrationsStates.data);
    const dispatch = useDispatch();
    const onChangeIntegration = async (key, value) => {
        const updatedData = { ...integrations };
        updatedData[key] = value;
        dispatch(updateIntegrations(updatedData));
    }
    const onChangeData = async () => {
        const updatedData = { ...integrations };
        const body = new FormData();

        body.append("action", "pb-panel-integrations-options");
        body.append("nonce", PremiumBlocksPanelData.nonce);
        body.append("value", JSON.stringify(updatedData));

        try {
            const response = await fetch(PremiumBlocksPanelData.ajaxurl, {
                method: "POST",
                body,
            });
            if (response.status === 200) {
                const { success, data } = await response.json();
                if (success && data.values) {
                    dispatch(
                        actions.createAlert({
                            message: __("Settings saved.", "premium-blocks-for-gutenberg"),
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
        }
    };

    return (
        <Container>
            <div className="pb-integrations">
                <div className="pb-setting-options">
                    <div className="pb-section">
                        <div className="pb-section-title">
                            <h2>{__("reCAPTCHA v2", "premium-blocks-for-gutenberg")}</h2>
                        </div>
                        <div className="pb-section-content">
                            <div className="pb-setting-option">
                                <label className="pb-option-label">
                                    {__("Site Key", "premium-blocks-for-gutenberg")}
                                </label>
                                <input
                                    type="text"
                                    className="pb-input"
                                    value={integrations?.["premium-recaptcha-v2-site-key"]}
                                    onChange={(e) =>
                                        onChangeIntegration(
                                            "premium-recaptcha-v2-site-key",
                                            e.target.value
                                        )
                                    }
                                />
                            </div>
                            <div className="pb-setting-option">
                                <label className="pb-option-label">
                                    {__("Secret Key", "premium-blocks-for-gutenberg")}
                                </label>
                                <input
                                    type="text"
                                    className="pb-input"
                                    value={integrations?.["premium-recaptcha-v2-secret"]}
                                    onChange={(e) =>
                                        onChangeIntegration(
                                            "premium-recaptcha-v2-secret",
                                            e.target.value
                                        )
                                    }
                                />
                            </div>
                        </div>
                    </div>
                    <div className="pb-section">
                        <div className="pb-section-title">
                            <h2>{__("reCAPTCHA v3", "premium-blocks-for-gutenberg")}</h2>
                        </div>
                        <div className="pb-section-content">
                            <div className="pb-setting-option">
                                <label className="pb-option-label">
                                    {__("Site Key", "premium-blocks-for-gutenberg")}
                                </label>
                                <input
                                    type="text"
                                    className="pb-input"
                                    value={integrations?.["premium-recaptcha-v3-site-key"]}
                                    onChange={(e) =>
                                        onChangeIntegration(
                                            "premium-recaptcha-v3-site-key",
                                            e.target.value
                                        )
                                    }
                                />
                            </div>
                            <div className="pb-setting-option">
                                <label className="pb-option-label">
                                    {__("Secret Key", "premium-blocks-for-gutenberg")}
                                </label>
                                <input
                                    type="text"
                                    className="pb-input"
                                    value={integrations?.["premium-recaptcha-v3-secret"]}
                                    onChange={(e) =>
                                        onChangeIntegration(
                                            "premium-recaptcha-v3-secret",
                                            e.target.value
                                        )
                                    }
                                />
                            </div>
                        </div>
                    </div>
                    <div className="pb-section">
                        <div className="pb-section-title">
                            <h2>{__("Mailchimp", "premium-blocks-for-gutenberg")}</h2>
                        </div>
                        <div className="pb-section-content">
                            <div className="pb-setting-option">
                                <label className="pb-option-label">
                                    {__("API Key", "premium-blocks-for-gutenberg")}
                                </label>
                                <input
                                    type="text"
                                    className="pb-input"
                                    value={integrations?.["premium-mailchimp-api-key"]}
                                    onChange={(e) =>
                                        onChangeIntegration(
                                            "premium-mailchimp-api-key",
                                            e.target.value
                                        )
                                    }
                                />
                            </div>
                        </div>
                    </div>
                    <div className="pb-section">
                        <div className="pb-section-title">
                            <h2>{__("MailerLite", "premium-blocks-for-gutenberg")}</h2>
                        </div>
                        <div className="pb-section-content">
                            <div className="pb-setting-option">
                                <label className="pb-option-label">
                                    {__("API Token", "premium-blocks-for-gutenberg")}
                                </label>
                                <input
                                    type="text"
                                    className="pb-input"
                                    value={integrations?.["premium-mailerlite-api-token"]}
                                    onChange={(e) =>
                                        onChangeIntegration(
                                            "premium-mailerlite-api-token",
                                            e.target.value
                                        )
                                    }
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <button className="pb-button secondary" style={{
                    marginTop: "20px"
                }} onClick={onChangeData}>
                    {__("Save", "premium-blocks-for-gutenberg")}
                </button>
            </div>
        </Container>
    );
};

export default Integrations;
