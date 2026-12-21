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
    InspectorTab,
    AdvancedPanel,
    PBGBackgroundControl,
    PBGShadowControl,
    PBGBorderControl,
    PBGSpacingControl,
} from "@pbg/components";

function Inspector({ attributes, setAttributes }) {
    const { background, boxShadow, border, padding, margin } = attributes;

    return (
        <InspectorControls>
            <InspectorTab isActive={true} tabKey="style">
                <AdvancedPanel
                    title={__("Header Styles", "premium-blocks-for-gutenberg")}
                    className="premium-panel-body"
                    panelName={"pbg-instagram-header-general"}
                >
                    <PBGBackgroundControl
                        label={__("Background", "premium-blocks-for-gutenberg")}
                        value={background}
                        onChange={(value) =>
                            setAttributes({
                                background: value,
                            })
                        }
                    />
                    <PBGShadowControl
                        value={boxShadow}
                        onChange={(value) =>
                            setAttributes({ boxShadow: value })
                        }
                        boxShadow={true}
                    />
                    <PBGBorderControl
                        value={border}
                        onChange={(value) => setAttributes({ border: value })}
                    />
                    <PBGSpacingControl
                        label={__("Margin", "premium-blocks-for-gutenberg")}
                        value={margin}
                        onChange={(value) => setAttributes({ margin: value })}
                        responsive={true}
                        showUnits={true}
                    />
                    <PBGSpacingControl
                        label={__("Padding", "premium-blocks-for-gutenberg")}
                        value={padding}
                        onChange={(value) => setAttributes({ padding: value })}
                        responsive={true}
                        showUnits={true}
                    />
                </AdvancedPanel>
            </InspectorTab>
        </InspectorControls>
    );
}

export default memo(Inspector);
