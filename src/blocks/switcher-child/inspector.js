/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { memo } from "@wordpress/element";
import { InspectorControls } from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    PBGSpacingControl,
    AdvancedPanel,
} from "@pbg/components";

function Inspector({ attributes, setAttributes }) {
    const { padding, margin } = attributes;

    return (
        <InspectorControls key="inspector">
            <InspectorTabs tabs={["style", "advance"]}>
                <InspectorTab key="style">
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName="pbg-switcher-child-spacing"
                    >
                        <PBGSpacingControl
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            value={margin}
                            onChange={(value) =>
                                setAttributes({ margin: value })
                            }
                            showUnits={true}
                            responsive={true}
                        />
                        <PBGSpacingControl
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={padding}
                            onChange={(value) =>
                                setAttributes({ padding: value })
                            }
                            showUnits={true}
                            responsive={true}
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key="advance" />
            </InspectorTabs>
        </InspectorControls>
    );
}

export default memo(Inspector);
