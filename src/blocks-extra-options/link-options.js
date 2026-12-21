/**
 * Wordpress Dependencies
 */
import { __ } from "@wordpress/i18n";
import { addFilter } from "@wordpress/hooks";
import { Fragment } from "@wordpress/element";
import { createHigherOrderComponent } from "@wordpress/compose";

/**
 * Internal Dependencies
 */
import {
    PBGAdvancedInspectorControls,
    AdvancedPanel,
    PBGToggleControl,
    PBGLinkControl,
} from "@pbg/components";
import { isPremiumBlock } from "@pbg/helpers";

const supports = ["premium/container", "premium/icon-box"];

const linkOptions = createHigherOrderComponent((BlockAdvancedTab) => {
    return (props) => {
        if (!supports.includes(props.name)) {
            return <BlockAdvancedTab {...props} />;
        }
        const { attributes, setAttributes } = props;

        return (
            <Fragment>
                <BlockAdvancedTab {...props} />
                <PBGAdvancedInspectorControls>
                    <AdvancedPanel
                        title={__(
                            "Wrapper Link",
                            "premium-blocks-for-gutenberg",
                        )}
                        className="premium-panel-body"
                        panelName={"pbg-wrapper-link-general"}
                    >
                        <PBGToggleControl
                            label={__("Enable", "premium-blocks-for-gutenberg")}
                            checked={attributes.pbgLinkSettings.enable}
                            onChange={(value) => {
                                if (value) {
                                    setAttributes({
                                        pbgLinkSettings: {
                                            ...attributes.pbgLinkSettings,
                                            enable: value,
                                        },
                                    });
                                } else {
                                    setAttributes({
                                        pbgLinkSettings: {
                                            enable: false,
                                            url: "",
                                            target: "",
                                            addNoFollow: false,
                                        },
                                    });
                                }
                            }}
                        />
                        {attributes.pbgLinkSettings.enable && (
                            <Fragment>
                                <p className="pbg-help-message">
                                    This option works only within the{" "}
                                    <b>Live Preview</b>
                                </p>
                                <PBGLinkControl
                                    value={
                                        typeof attributes.pbgLinkSettings
                                            .url === "string"
                                            ? attributes.pbgLinkSettings.url
                                            : attributes.pbgLinkSettings.url.url
                                    }
                                    onChange={(value) =>
                                        setAttributes({
                                            pbgLinkSettings: {
                                                ...attributes.pbgLinkSettings,
                                                url:
                                                    typeof attributes
                                                        .pbgLinkSettings.url ===
                                                    "string"
                                                        ? value
                                                        : {
                                                              url: value,
                                                          },
                                            },
                                        })
                                    }
                                    target={attributes.pbgLinkSettings.target}
                                    onChangeTarget={(value) =>
                                        setAttributes({
                                            pbgLinkSettings: {
                                                ...attributes.pbgLinkSettings,
                                                target: value ? "_blank" : "",
                                            },
                                        })
                                    }
                                    follow={
                                        attributes.pbgLinkSettings.addNoFollow
                                    }
                                    onChangeFollow={(value) =>
                                        setAttributes({
                                            pbgLinkSettings: {
                                                ...attributes.pbgLinkSettings,
                                                addNoFollow: value,
                                            },
                                        })
                                    }
                                />
                            </Fragment>
                        )}
                    </AdvancedPanel>
                </PBGAdvancedInspectorControls>
            </Fragment>
        );
    };
});

addFilter("Pbg.AdvancedTab", "pbg/blocks-link-options", linkOptions, 5);

// Add link options to block attributes.
const linkOptionsAttributes = (settings, name) => {
    if (
        typeof settings.attributes !== "undefined" &&
        isPremiumBlock(name) &&
        supports.includes(name)
    ) {
        settings.attributes = Object.assign(settings.attributes, {
            pbgLinkSettings: {
                type: "object",
                default: {
                    enable: false,
                    url: "",
                    target: "",
                    addNoFollow: false,
                },
            },
        });
    }
    return settings;
};

addFilter(
    "blocks.registerBlockType",
    "pbg/blocks-link-options",
    linkOptionsAttributes,
);
