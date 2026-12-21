/**
 * External dependencies
 */
import classnames from "classnames";
import { Fragment } from "react";

/**
 * WordPress dependencies
 */
import {
    TextareaControl,
    ToggleControl,
    TextControl
} from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import {
    InspectorControls,
    RichText,
    useBlockProps,
} from "@wordpress/block-editor";
import { useEffect } from "@wordpress/element";
import { compose } from "@wordpress/compose";
/**
 * PBG dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    BlockContent,
    RadioComponent,
    addPreviewType,
    LinkControl,
    AdvancedPanel,
    useBlockId,
} from "@pbg/components";

/**
 * Internal dependencies
 */
import { generateRandomIdForInput } from "../../components/HelperFunction";

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/developers/block-api/block-edit-save/#edit
 *
 * @return {WPElement} Element to render.
 */
function Edit(props) {
    const { attributes, setAttributes, className, clientId, context } = props;
    const {
        blockId,
        required,
        name,
        text,
        enablePrivacy,
        privacyLink,
        privacyLinkText,
        privacyTarget,
        privacyFollow,
    } = attributes;

    useBlockId(props, "premium-form-accept");

    useEffect(() => {
        if (!name) {
            const id = generateRandomIdForInput();
            setAttributes({
                name: `accept-${id}`,
            });
        }
    }, []);

    return (
        <Fragment>
            <InspectorControls key={"inspector"}>
                <InspectorTabs tabs={["layout", "advance"]}>
                    <InspectorTab key={"layout"}>
                        <AdvancedPanel
                            initialOpen={true}
                            panelName={"pbg-form-accept-layout"}>
                            <TextareaControl
                                label={__(
                                    "Text",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={text}
                                onChange={(value) =>
                                    setAttributes({ text: value })
                                }
                                __nextHasNoMarginBottom={true}
                            />
                            <ToggleControl
                                label={__(
                                    "Required",
                                    "premium-blocks-for-gutenberg",
                                )}
                                checked={required}
                                onChange={(value) =>
                                    setAttributes({ required: value })
                                }
                                __nextHasNoMarginBottom={true}
                            />
                            <ToggleControl
                                label={__(
                                    "Enable Privacy Link",
                                    "premium-blocks-for-gutenberg",
                                )}
                                checked={enablePrivacy}
                                onChange={(value) =>
                                    setAttributes({ enablePrivacy: value })
                                }
                                __nextHasNoMarginBottom={true}
                            />
                            {enablePrivacy && (
                                <Fragment>
                                    <TextControl
                                        label={__(
                                            "Privacy Link Text",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={privacyLinkText}
                                        onChange={(value) =>
                                            setAttributes({
                                                privacyLinkText: value,
                                            })
                                        }
                                        __nextHasNoMarginBottom={true}
                                    />
                                    <LinkControl
                                        value={privacyLink}
                                        onChange={(newLink) =>
                                            setAttributes({ privacyLink: newLink })
                                        }
                                        target={privacyTarget}
                                        onChangeTarget={(newValue) =>
                                            setAttributes({ privacyTarget: newValue })
                                        }
                                        follow={privacyFollow}
                                        onChangeFollow={(newValue) =>
                                            setAttributes({ privacyFollow: newValue })
                                        }
                                    />
                                </Fragment>
                            )}
                        </AdvancedPanel>
                    </InspectorTab>
                    <InspectorTab key={"advance"} />
                </InspectorTabs>
            </InspectorControls>
            <div
                {...useBlockProps({
                    className: classnames(
                        className,
                        `premium-form-accept ${blockId}`,
                        {
                            "premium-form-field-required": required,
                        },
                    ),
                })}
                style={{
                    ...props.style,
                }}
            >
                <BlockContent blockProps={props}>
                    <div className="premium-form-field-wrap">
                        {enablePrivacy && (
                            <RichText
                                tagName="a"
                                value={privacyLinkText}
                                href={privacyLink || "#"}
                                rel={`noopener noreferrer ${privacyFollow ? 'nofollow' : ''}`}
                                target={privacyTarget ? "_blank" : "_self"}
                                onChange={(value) =>
                                    setAttributes({ privacyLinkText: value })
                                }
                                placeholder={__(
                                    "Add Privacy Text",
                                    "premium-blocks-for-gutenberg",
                                )}
                                className="premium-form-privacy-text"
                                allowedformats={[]}
                            />
                        )}
                        <div className="premium-form-accept-field">
                            <input
                                type="checkbox"
                                name={name}
                                className="premium-form-accept-input"
                            />
                            <RichText
                                tagName="div"
                                value={text}
                                onChange={(value) =>
                                    setAttributes({ text: value })
                                }
                                placeholder={__(
                                    "Add Label",
                                    "premium-blocks-for-gutenberg",
                                )}
                                className="premium-form-accept-text premium-form-input-label"
                                id={name}
                                allowedformats={[]}
                            />
                        </div>
                    </div>
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
