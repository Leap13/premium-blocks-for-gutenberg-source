/**
 * Wordpress dependencies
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
    Icons,
    PBGResponsiveRadioControl,
    PBGSelectControl,
    PBGToggleControl,
    PBGLinkControl,
    PBGBackgroundControl,
    PBGSpacingControl,
    PBGShadowControl,
    PBGBorderControl,
    PBGIconPicker,
    PBGIconStyler,
} from "@pbg/components";
import metadata from "../../../blocks-config/icon/block.json";

const iconTypes = [
    {
        label: __("Icon", "premium-blocks-for-gutenberg"),
        value: "icon",
    },
    {
        label: __("Image", "premium-blocks-for-gutenberg"),
        value: "img",
    },
    {
        label: __("SVG", "premium-blocks-for-gutenberg"),
        value: "svg",
    },
    {
        label: __("Lottie", "premium-blocks-for-gutenberg"),
        value: "lottie",
    },
];

const EFFECTS = [
    {
        value: "none",
        label: __("None", "premium-blocks-for-gutenberg"),
    },
    {
        value: "pulse",
        label: __("Pulse", "premium-blocks-for-gutenberg"),
    },
    {
        value: "rotate",
        label: __("Rotate", "premium-blocks-for-gutenberg"),
    },
    {
        value: "drotate",
        label: __("3D Rotate", "premium-blocks-for-gutenberg"),
    },
    {
        value: "buzz",
        label: __("Buzz", "premium-blocks-for-gutenberg"),
    },
    {
        value: "drop",
        label: __("Drop Shadow", "premium-blocks-for-gutenberg"),
    },
    {
        value: "wobble",
        label: __("Wobble", "premium-blocks-for-gutenberg"),
    },
];

function Inspector({ attributes, setAttributes }) {
    const {
        imageID,
        imageURL,
        selectedIcon,
        iconAlign,
        hoverEffect,
        urlCheck,
        link,
        target,
        lottieURl,
        loop,
        reversedir,
        iconSize,
        iconPadding,
        iconMargin,
        wrapPadding,
        wrapMargin,
        containerBorder,
        iconBorder,
        containerBackground,
        containerShadow,
        borderHoverColor,
        imgWidth,
        svgUrl,
        iconTypeSelect,
        iconBG,
        iconColor,
        iconHoverBG,
        iconHoverColor,
        follow,
    } = attributes;

    return (
        <InspectorControls key={"inspector"}>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        initialOpen={true}
                        className="premium-panel-body"
                        panelName={"pbg-icon-layout"}
                    >
                        <PBGIconPicker
                            iconTypeSelect={iconTypeSelect}
                            imageID={imageID}
                            imageURL={imageURL}
                            selectedIcon={selectedIcon}
                            lottieURl={lottieURl}
                            loop={loop}
                            reversedir={reversedir}
                            svgUrl={svgUrl}
                            name="icon"
                            setAttributes={setAttributes}
                            iconTypes={iconTypes}
                            isDeselectable={false}
                        />
                        <PBGSelectControl
                            label={__(
                                "Hover Effect",
                                "premium-blocks-for-gutenberg",
                            )}
                            options={EFFECTS}
                            value={hoverEffect}
                            onChange={(newEffect) =>
                                setAttributes({
                                    hoverEffect: newEffect,
                                })
                            }
                        />
                        <PBGToggleControl
                            label={__("Link", "premium-blocks-for-gutenberg")}
                            checked={urlCheck ?? false}
                            onChange={(newValue) =>
                                setAttributes({ urlCheck: newValue })
                            }
                        />
                        {urlCheck && (
                            <Fragment>
                                <PBGLinkControl
                                    value={link}
                                    onChange={(newLink) =>
                                        setAttributes({ link: newLink })
                                    }
                                    target={target}
                                    onChangeTarget={(newValue) =>
                                        setAttributes({ target: newValue })
                                    }
                                    follow={follow}
                                    onChangeFollow={(newValue) =>
                                        setAttributes({ follow: newValue })
                                    }
                                />
                            </Fragment>
                        )}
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
                            value={iconAlign}
                            onChange={(value) =>
                                setAttributes({ iconAlign: value })
                            }
                            showIcons={true}
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"style"}>
                    <AdvancedPanel
                        title={__("Icon Style", "premium-blocks-for-gutenberg")}
                        className="premium-panel-body"
                        panelName={"pbg-icon-style"}
                    >
                        <PBGIconStyler
                            iconSize={iconSize}
                            iconPadding={iconPadding}
                            iconMargin={iconMargin}
                            iconBorder={iconBorder}
                            borderHoverColor={borderHoverColor}
                            imgWidth={imgWidth}
                            iconTypeSelect={iconTypeSelect}
                            iconBG={iconBG}
                            iconColor={iconColor}
                            iconHoverBG={iconHoverBG}
                            iconHoverColor={iconHoverColor}
                            setAttributes={setAttributes}
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__(
                            "Container Style",
                            "premium-blocks-for-gutenberg",
                        )}
                        className="premium-panel-body"
                        panelName={"pbg-icon-container-style"}
                    >
                        <PBGBackgroundControl
                            value={containerBackground}
                            onChange={(value) =>
                                setAttributes({
                                    containerBackground: value,
                                })
                            }
                            defaultValue={
                                metadata.attributes.containerBackground.default
                            }
                        />
                        <PBGShadowControl
                            boxShadow={true}
                            value={containerShadow}
                            onChange={(value) =>
                                setAttributes({ containerShadow: value })
                            }
                        />
                        <PBGBorderControl
                            label={__("Border", "premium-blocks-for-gutenberg")}
                            value={containerBorder}
                            onChange={(value) =>
                                setAttributes({ containerBorder: value })
                            }
                        />
                        <PBGSpacingControl
                            label={__("Margin", "premium-blocks-for-gutenberg")}
                            value={wrapMargin}
                            onChange={(value) =>
                                setAttributes({ wrapMargin: value })
                            }
                            showUnits={true}
                            responsive={true}
                        />
                        <PBGSpacingControl
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={wrapPadding}
                            onChange={(value) =>
                                setAttributes({ wrapPadding: value })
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
