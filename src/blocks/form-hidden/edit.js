/**
 * External dependencies
 */
import classnames from "classnames";
import { Fragment } from "react";

/**
 * WordPress dependencies
 */
import { TextControl } from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import { InspectorControls, useBlockProps } from "@wordpress/block-editor";
import { compose } from "@wordpress/compose";
/**
 * PBG dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    BlockContent,
    addPreviewType,
    AdvancedPanel,
    useBlockId,
} from "@pbg/components";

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
    const { blockId, name, value } = attributes;

    useBlockId(props, "premium-form-name");

    return (
        <Fragment>
            <InspectorControls key={"inspector"}>
                <InspectorTabs tabs={["layout", "advance"]}>
                    <InspectorTab key={"layout"}>
                        <AdvancedPanel
                            panelName={"pbg-form-hidden-layout"}
                            initialOpen={true}
                        >
                            <TextControl
                                label={__(
                                    "Value",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={value}
                                onChange={(value) =>
                                    setAttributes({ value: value })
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
                        `premium-form-hidden ${blockId}`,
                    ),
                })}
                style={{
                    ...props.style,
                }}
            >
                <BlockContent blockProps={props}>
                    <input
                        type="text"
                        value={name}
                        placeholder={__(
                            "Add Field Name",
                            "premium-blocks-for-gutenberg",
                        )}
                        onChange={(value) => setAttributes({ name: value })}
                        style={{
                            width: "100%",
                            padding: "5px 10px",
                            border: "1px solid #ddd",
                        }}
                    />
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
