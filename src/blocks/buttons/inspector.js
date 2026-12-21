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
    Icons,
    PBGResponsiveRadioControl,
    PBGResponsiveRangeControl,
    PBGSpacingControl,
    PBGTypoControl,
} from "@pbg/components";
import metadata from "../../../blocks-config/buttons/block.json";

function Inspector({ attributes, setAttributes }) {
    const {
        align,
        typography,
        groupMargin,
        groupPadding,
        groupAlign,
        buttonGap,
    } = attributes;

    return (
        <InspectorControls>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-buttons-general-layout"}
                    >
                        <PBGResponsiveRangeControl
                            label={__(
                                "Gap Between Buttons",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={buttonGap}
                            onChange={(value) =>
                                setAttributes({ buttonGap: value })
                            }
                            min={0}
                            max={100}
                            defaultValue={metadata.attributes.buttonGap.default}
                        />
                        <PBGResponsiveRadioControl
                            label={__(
                                "Alignment",
                                "premium-blocks-for-gutenberg",
                            )}
                            choices={[
                                {
                                    value: "left",
                                    label: __(
                                        "Left",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: Icons.alignLeft,
                                },
                                {
                                    value: "center",
                                    label: __(
                                        "Center",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: Icons.alignCenter,
                                },
                                {
                                    value: "right",
                                    label: __(
                                        "Right",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: Icons.alignRight,
                                },
                            ]}
                            value={align}
                            onChange={(newValue) =>
                                setAttributes({ align: newValue })
                            }
                            showIcons={true}
                        />
                        <PBGResponsiveRadioControl
                            choices={[
                                {
                                    value: "horizontal",
                                    label: __(
                                        "Horizontal",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: Icons.horizontal,
                                },
                                {
                                    value: "vertical",
                                    label: __(
                                        "Vertical",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: Icons.vertical,
                                },
                            ]}
                            value={groupAlign}
                            onChange={(newValue) =>
                                setAttributes({ groupAlign: newValue })
                            }
                            label={__(
                                "Group Alignment",
                                "premium-blocks-for-gutenberg",
                            )}
                            isDeselectable={false}
                            showIcons={true}
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"style"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-buttons-group-style"}
                    >
                        <PBGTypoControl
                            value={typography}
                            onChange={(newValue) =>
                                setAttributes({ typography: newValue })
                            }
                        />
                        <PBGSpacingControl
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            value={groupMargin}
                            onChange={(value) =>
                                setAttributes({ groupMargin: value })
                            }
                            showUnits={true}
                            responsive={true}
                        />
                        <PBGSpacingControl
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={groupPadding}
                            onChange={(value) =>
                                setAttributes({ groupPadding: value })
                            }
                            showUnits={true}
                            responsive={true}
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"advance"}></InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
}

export default memo(Inspector);
