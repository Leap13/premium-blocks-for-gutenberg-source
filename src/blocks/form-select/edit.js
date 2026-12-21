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
    Button,
    CheckboxControl,
} from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import {
    InspectorControls,
    RichText,
    useBlockProps,
} from "@wordpress/block-editor";
import { useEffect } from "@wordpress/element";
import { trash, Icon } from "@wordpress/icons";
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
    const { attributes, setAttributes, className, clientId } = props;
    const { blockId, required, label, items, name } = attributes;

    useBlockId(props, "premium-form-select");

    useEffect(() => {
        if (!name) {
            const id = generateRandomIdForInput();
            setAttributes({
                name: `select-${id}`,
            });
        }
    }, []);

    // Add item.
    const addItem = () => {
        const newItems = [...items];
        newItems.push({
            value: `option-value-${newItems.length + 1}`,
            label: `Option Name ${newItems.length + 1}`,
            checked: false,
        });
        setAttributes({ items: newItems });
    };

    // Remove item.
    const removeItem = (index) => {
        const newItems = [...items];
        newItems.splice(index, 1);
        setAttributes({ items: newItems });
    };
    return (
        <Fragment>
            <InspectorControls key={"inspector"}>
                <InspectorTabs tabs={["layout", "advance"]}>
                    <InspectorTab key={"layout"}>
                        <AdvancedPanel
                            panelName={"pbg-form-select-layout"}
                            initialOpen={true}
                        >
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
                        `premium-form-select ${blockId}`,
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
                        <RichText
                            tagName="div"
                            value={label}
                            placeholder={__(
                                "Add Label",
                                "premium-blocks-for-gutenberg",
                            )}
                            allowedformats={[]}
                            onChange={(value) =>
                                setAttributes({ label: value })
                            }
                            className="premium-form-select-label premium-form-input-label"
                        />
                        <div className="premium-form-select-items">
                            {items.length > 0 &&
                                items.map((item, index) => {
                                    return (
                                        <div
                                            key={index}
                                            className="premium-form-select-option"
                                            style={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                            }}
                                        >
                                            <div
                                                className="premium-select-option"
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                }}
                                            >
                                                <div>
                                                    <input
                                                        type="text"
                                                        value={item.value}
                                                        onChange={(e) => {
                                                            const newItems = [
                                                                ...items,
                                                            ];
                                                            newItems[
                                                                index
                                                            ].value =
                                                                e.target.value;
                                                            setAttributes({
                                                                items: newItems,
                                                            });
                                                        }}
                                                    />
                                                    <input
                                                        type="text"
                                                        value={item.label}
                                                        onChange={(e) => {
                                                            const newItems = [
                                                                ...items,
                                                            ];
                                                            newItems[
                                                                index
                                                            ].label =
                                                                e.target.value;
                                                            setAttributes({
                                                                items: newItems,
                                                            });
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                            <Button
                                                onClick={() =>
                                                    removeItem(index)
                                                }
                                            >
                                                <Icon icon={trash} />
                                            </Button>
                                        </div>
                                    );
                                })}
                            <Button
                                variant="primary"
                                style={{
                                    marginTop: "10px",
                                }}
                                onClick={addItem}
                            >
                                {__(
                                    "Add Option",
                                    "premium-blocks-for-gutenberg",
                                )}
                            </Button>
                        </div>
                    </div>
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
