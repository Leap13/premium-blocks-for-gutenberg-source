/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { memo, Fragment } from "@wordpress/element";
import { InspectorControls } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    renderCustomIcon,
    AdvancedPanel,
    PBGSpacingControl,
    PBGBorderControl,
    PBGResponsiveRadioControl,
    PBGBackgroundControl,
    PBGResponsiveRangeControl,
    PBGShadowControl,
    PBGToggleControl,
    PBGSelectControl,
} from "@pbg/components";
import metadata from "../../../blocks-config/section/block.json";

const WIDTH = [
    { value: "boxed", label: __("Boxed", "premium-blocks-for-gutenberg") },
    {
        value: "full",
        label: __("Full Width", "premium-blocks-for-gutenberg"),
    },
];
const HEIGHT = [
    {
        value: "fit",
        label: __("Fit to Screen", "premium-blocks-for-gutenberg"),
    },
    {
        value: "min",
        label: __("Min Height", "premium-blocks-for-gutenberg"),
    },
];
const VPOSITION = [
    { value: "top", label: __("Top", "premium-blocks-for-gutenberg") },
    {
        value: "middle",
        label: __("Middle", "premium-blocks-for-gutenberg"),
    },
    {
        value: "bottom",
        label: __("Bottom", "premium-blocks-for-gutenberg"),
    },
];

function Inspector({ attributes, setAttributes }) {
    const {
        stretchSection,
        innerWidthType,
        horAlign,
        height,
        innerWidth,
        minHeight,
        vPos,
        border,
        padding,
        margin,
        background,
        boxShadow,
    } = attributes;

    return (
        <InspectorControls key="inspector">
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className={`premium-panel-body premium-stretch-section`}
                        panelName={"pbg-section-general-settings"}
                    >
                        <PBGToggleControl
                            label={__(
                                "Stretch Section",
                                "premium-blocks-for-gutenberg",
                            )}
                            checked={stretchSection}
                            onChange={(check) =>
                                setAttributes({ stretchSection: check })
                            }
                            help={__(
                                "This option stretches the section to the full width of the page .",
                                "premium-blocks-for-gutenberg",
                            )}
                        />
                        {stretchSection && (
                            <Fragment>
                                <PBGSelectControl
                                    label={__(
                                        "Content Width",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    options={WIDTH}
                                    value={innerWidthType}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            innerWidthType: newValue,
                                        })
                                    }
                                />
                                {"boxed" === innerWidthType && (
                                    <PBGResponsiveRangeControl
                                        label={__(
                                            "Max Width",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={innerWidth}
                                        min={1}
                                        max={1600}
                                        onChange={(newValue) =>
                                            setAttributes({
                                                innerWidth: newValue,
                                            })
                                        }
                                        showUnit={true}
                                        units={["px", "%", "vw"]}
                                        defaultValue={
                                            metadata.attributes.innerWidth
                                                .default
                                        }
                                    />
                                )}
                            </Fragment>
                        )}
                        <PBGSelectControl
                            label={__("Height", "premium-blocks-for-gutenberg")}
                            options={HEIGHT}
                            value={height}
                            onChange={(newValue) =>
                                setAttributes({ height: newValue })
                            }
                        />
                        {"min" === height && (
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Min Height",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={minHeight}
                                min={0}
                                max={1200}
                                onChange={(newValue) =>
                                    setAttributes({ minHeight: newValue })
                                }
                                showUnit={true}
                                units={["px", "vh"]}
                                defaultValue={
                                    metadata.attributes.minHeight.default
                                }
                            />
                        )}
                        <PBGSelectControl
                            label={__(
                                "Content Position",
                                "premium-blocks-for-gutenberg",
                            )}
                            options={VPOSITION}
                            value={vPos}
                            onChange={(newValue) =>
                                setAttributes({ vPos: newValue })
                            }
                        />
                        <PBGResponsiveRadioControl
                            choices={[
                                {
                                    value: "left",
                                    label: __(
                                        "Flex Start",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: renderCustomIcon(`flex-column-start`),
                                },
                                {
                                    value: "center",
                                    label: __(
                                        "Center",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: renderCustomIcon(
                                        `flex-column-center`,
                                    ),
                                },
                                {
                                    value: "right",
                                    label: __(
                                        "Flex End",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: renderCustomIcon(`flex-column-end`),
                                },
                                {
                                    value: "stretch",
                                    label: __(
                                        "Stretch",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: renderCustomIcon(`flex-row-strech`),
                                },
                            ]}
                            value={horAlign}
                            onChange={(align) =>
                                setAttributes({ horAlign: align })
                            }
                            label={__(
                                "Align Items",
                                "premium-blocks-for-gutenberg",
                            )}
                            showIcons={true}
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"style"}>
                    <AdvancedPanel
                        title={__("Background", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-section-background-style"}
                    >
                        <PBGBackgroundControl
                            value={background}
                            onChange={(value) =>
                                setAttributes({ background: value })
                            }
                            defaultValue={
                                metadata.attributes.background.default
                            }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Border", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-section-border-style"}
                    >
                        <PBGShadowControl
                            boxShadow={true}
                            value={boxShadow}
                            onChange={(value) =>
                                setAttributes({ boxShadow: value })
                            }
                        />
                        <PBGBorderControl
                            label={__("Border", "premium-blocks-for-gutenberg")}
                            value={border}
                            onChange={(value) =>
                                setAttributes({ border: value })
                            }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Spacings", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-section-spacing-style"}
                    >
                        <PBGSpacingControl
                            value={margin}
                            responsive={true}
                            showUnits={true}
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            onChange={(value) =>
                                setAttributes({ margin: value })
                            }
                        />
                        <PBGSpacingControl
                            value={padding}
                            responsive={true}
                            showUnits={true}
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            onChange={(value) =>
                                setAttributes({ padding: value })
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
