/**
 * External dependencies
 */
import classnames from "classnames";
import { Fragment } from "react";

/**
 * WordPress dependencies
 */
import {

    SelectControl,
    ToggleControl,
    TextControl,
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
        label,
        onState,
        offState,
        value,
        defaultState,
        style,
        name,
    } = attributes;

    useBlockId(props, "premium-form-toggle");

    useEffect(() => {
        if (!name) {
            const id = generateRandomIdForInput();
            setAttributes({
                name: `toggle-${id}`,
            });
        }
    }, []);

    return (
        <Fragment>
            <InspectorControls key={"inspector"}>
                <InspectorTabs tabs={["layout", "advance"]}>
                    <InspectorTab key={"layout"}>
                        <AdvancedPanel initialOpen={true}
                            panelName={"pbg-form-toggle-layout"}>
                            <RadioComponent
                                label={__(
                                    "Style",
                                    "premium-blocks-for-gutenberg",
                                )}
                                choices={[
                                    {
                                        label: __(
                                            "Rounded",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                        value: "rounded",
                                    },
                                    {
                                        label: __(
                                            "Square",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                        value: "square",
                                    },
                                ]}
                                onChange={(value) =>
                                    setAttributes({ style: value })
                                }
                                value={style}
                            />
                            <TextControl
                                label={__(
                                    "On State",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={onState}
                                onChange={(value) =>
                                    setAttributes({ onState: value })
                                }
                                __nextHasNoMarginBottom={true}
                            />
                            <TextControl
                                label={__(
                                    "Off State",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={offState}
                                onChange={(value) =>
                                    setAttributes({ offState: value })
                                }
                                __nextHasNoMarginBottom={true}
                            />
                            <ToggleControl
                                label={__(
                                    "Default State",
                                    "premium-blocks-for-gutenberg",
                                )}
                                checked={defaultState}
                                onChange={(value) =>
                                    setAttributes({ defaultState: value })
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
                        </AdvancedPanel>
                    </InspectorTab>
                    <InspectorTab key={"advance"} />
                </InspectorTabs>
            </InspectorControls>
            <div
                {...useBlockProps({
                    className: classnames(
                        className,
                        `premium-form-toggle ${blockId}`,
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
                    <div className="premium-form-toggle-field premium-form-field-wrap">
                        <label className="premium-form-switch">
                            <input
                                type="checkbox"
                                value={value}
                                checked={defaultState}
                                readOnly
                            />
                            <span
                                className={classnames("premium-form-slider", {
                                    rounded: style === "rounded",
                                    square: style === "square",
                                })}
                            ></span>
                        </label>
                        <RichText
                            tagName="div"
                            value={label}
                            onChange={(value) =>
                                setAttributes({ label: value })
                            }
                            placeholder={__(
                                "Add Label",
                                "premium-blocks-for-gutenberg",
                            )}
                            allowedformats={[]}
                            className="premium-form-toggle-label premium-form-input-label"
                            name={name}
                        />
                    </div>
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
