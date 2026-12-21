/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose } from "@wordpress/compose";
import { Fragment, useMemo } from "@wordpress/element";
import { useBlockProps, RichText } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import { BlockContent, addPreviewType, PBGCssLoader, useBlockId } from "@pbg/components";
import { getShadowCss } from "@pbg/helpers";
import Inspector from "./inspector";
import LoadStyles from "./styling";

function Edit(props) {
    const { clientId, attributes, setAttributes, deviceType, className } =
        props;

    const { blockId, text, position, backgroundColor, type, boxShadow } =
        attributes;

    const blockProps = useBlockProps({
        className: clsx(
            blockId,
            className,
            `premium-badge-${type} premium-badge-${position}`,
        ),
        style: {
            ...props.style,
        },
    });

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    useBlockId(props, "premium-badge");

    return (
        <Fragment>
            <Inspector {...{ attributes, setAttributes }} />
            <div {...blockProps}>
                <PBGCssLoader {...{ blockStyles }} />
                <BlockContent blockProps={props}>
                    <div
                        className="premium-badge-wrap"
                        style={{
                            borderRightColor:
                                "right" === position
                                    ? backgroundColor
                                    : "transparent",
                            borderTopColor:
                                "left" === position
                                    ? backgroundColor
                                    : "transparent",
                            ...(type != "triangle"
                                ? {
                                      ...getShadowCss(
                                          boxShadow,
                                          "box-shadow",
                                          true,
                                      ),
                                  }
                                : {}),
                        }}
                    >
                        <RichText
                            tagName="span"
                            onChange={(newText) =>
                                setAttributes({ text: newText })
                            }
                            placeholder={__(
                                "New",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={text}
                            allowedformats={[]}
                        />
                    </div>
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
