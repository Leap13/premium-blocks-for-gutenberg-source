/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { memo } from "@wordpress/element";
import { InspectorControls } from "@wordpress/block-editor";
import { Button } from "@wordpress/components";

/**
 * Internal dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    AdvancedPanel,
    PBGToggleControl,
    PBGTextControl,
} from "@pbg/components";

const Inspector = ({ attributes, setAttributes, connectInstagram }) => {
    const { accessToken, enableHeader } = attributes;

    return (
        <InspectorControls>
            <InspectorTabs tabs={["layout", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        title={__(
                            "Access Credentials",
                            "premium-blocks-for-gutenberg",
                        )}
                        className="premium-panel-body"
                        panelName={"pbg-instagram-access-credentials"}
                    >
                        <PBGTextControl
                            label={__(
                                "Access Token",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={accessToken}
                            onChange={(value) => {
                                setAttributes({ accessToken: value });
                            }}
                            isTextarea={true}
                        />
                        <Button
                            className="pbg-login-fb-btn"
                            onClick={connectInstagram}
                            variant="primary"
                        >
                            {__(
                                "Log in with Instagram",
                                "premium-blocks-for-gutenberg",
                            )}
                        </Button>
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Layout", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-instagram-layout"}
                    >
                        <PBGToggleControl
                            label={__(
                                "Enable Header",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={enableHeader}
                            onChange={(value) => {
                                setAttributes({
                                    enableHeader: value,
                                });
                            }}
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"advance"}></InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
};

export default memo(Inspector);
