/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { Fragment, memo } from "@wordpress/element";
import { InspectorControls } from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    AdvancedPanel,
    PBGSelectControl,
    PBGResponsiveRadioControl,
    PBGBackgroundControl,
    PBGShadowControl,
    PBGBorderControl,
    PBGSpacingControl,
    alignIcons,
    Icons,
} from "@pbg/components";

const Inspector = ({ attributes, setAttributes, hasPremiumIcon }) => {
    const {
        iconPosition,
        contentAlign,
        iconVerticalAlign,
        padding,
        boxShadow,
        border,
        background,
    } = attributes;

    return (
        <InspectorControls>
            <InspectorTabs
                tabs={
                    hasPremiumIcon
                        ? ["layout", "style", "advance"]
                        : ["style", "advance"]
                }
            >
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-countup-layout"}
                    >
                        <PBGSelectControl
                            label={__(
                                "Icon Position",
                                "premium-blocks-for-gutenberg",
                            )}
                            options={[
                                { label: "Top", value: "top" },
                                { label: "Left", value: "left" },
                                { label: "Right", value: "right" },
                            ]}
                            value={iconPosition}
                            onChange={(value) =>
                                setAttributes({ iconPosition: value })
                            }
                        />
                        {iconPosition !== "top" && (
                            <Fragment>
                                <PBGResponsiveRadioControl
                                    label={__(
                                        "Content Alignment",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    choices={[
                                        {
                                            value: "flex-start",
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
                                            value: "flex-end",
                                            label: __(
                                                "Right",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            icon: Icons.alignRight,
                                        },
                                    ]}
                                    value={contentAlign}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            contentAlign: newValue,
                                        })
                                    }
                                    showIcons={true}
                                />
                                <PBGResponsiveRadioControl
                                    label={__(
                                        "Icon Vertical Alignment",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    choices={[
                                        {
                                            label: __(
                                                "Top",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "flex-start",
                                            icon: alignIcons.vertical_top,
                                        },
                                        {
                                            label: __(
                                                "Middle",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "center",
                                            icon: alignIcons.vertical_middle,
                                        },
                                        {
                                            label: __(
                                                "Bottom",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "flex-end",
                                            icon: alignIcons.vertical_bottom,
                                        },
                                    ]}
                                    value={iconVerticalAlign}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            iconVerticalAlign: newValue,
                                        })
                                    }
                                    showIcons={true}
                                />
                            </Fragment>
                        )}
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"style"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-countup-style"}
                    >
                        <PBGBackgroundControl
                            value={background}
                            onChange={(value) =>
                                setAttributes({ background: value })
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
                            label={__("Border", "premium-blocks-for-gutenberg")}
                            value={border}
                            onChange={(value) =>
                                setAttributes({ border: value })
                            }
                        />
                        <PBGSpacingControl
                            value={padding}
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            onChange={(value) =>
                                setAttributes({ padding: value })
                            }
                            responsive={true}
                            showUnits={true}
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"advance"}></InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
};

export default memo(Inspector);
