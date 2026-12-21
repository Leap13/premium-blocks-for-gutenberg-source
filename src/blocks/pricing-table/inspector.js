/**
 * Wordpress dependencies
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
    AdvancedPanel,
    PBGShadowControl,
    PBGBorderControl,
    PBGSpacingControl,
    PBGColorControl,
    PBGBackgroundControl,
} from "@pbg/components";
import metadata from "../../../blocks-config/pricing-table/block.json";

function Inspector({ attributes, setAttributes }) {
    const {
        tableStyles,
        background,
        tableBoxShadow,
        tableBorder,
        tablePadding,
    } = attributes;

    return (
        <InspectorControls key={"inspector"}>
            <InspectorTabs tabs={["style", "advance"]}>
                <InspectorTab key={"style"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-pricing-table-layout"}
                    >
                        <PBGBackgroundControl
                            value={background}
                            onChange={(value) =>
                                setAttributes({
                                    background: value,
                                })
                            }
                            defaultValue={
                                metadata.attributes.background.default
                            }
                        />
                        <PBGShadowControl
                            boxShadow={true}
                            value={tableBoxShadow}
                            onChange={(value) =>
                                setAttributes({ tableBoxShadow: value })
                            }
                        />
                        <PBGBorderControl
                            label={__("Border", "premium-blocks-for-gutenberg")}
                            value={tableBorder}
                            onChange={(value) =>
                                setAttributes({ tableBorder: value })
                            }
                            defaultValue={
                                metadata.attributes.tableBorder.default
                            }
                        />
                        <PBGSpacingControl
                            value={tablePadding}
                            responsive={true}
                            showUnits={true}
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            onChange={(value) =>
                                setAttributes({ tablePadding: value })
                            }
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"advance"}></InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
}

export default memo(Inspector);
