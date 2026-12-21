/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useBlockProps, RichText } from "@wordpress/block-editor";
import { Fragment } from "@wordpress/element";
import { compose } from "@wordpress/compose";
/**
 * Internal dependencies
 */
import { BlockContent, addPreviewType, useBlockId } from "@pbg/components";
import {
    gradientBackground,
    handleResponsiveSingleValue,
    getTypoCss,
    getShadowCss,
    getBorderCss,
    getPaddingCss,
    getMarginCss,
} from "@pbg/helpers";
import Inspector from "./inspector";

function Edit(props) {
    const { clientId, attributes, setAttributes, deviceType, className } =
        props;
    const {
        blockId,
        text,
        typography,
        padding,
        margin,
        border,
        textShadow,
        align,
        color,
        background,
        textTag,
        classes,
        rotateText,
    } = attributes;

    useBlockId(props, "premium-text");

    const blockProps = useBlockProps({
        className: clsx(blockId, `premium-text ${classes}`, className),
    });

    return (
        <Fragment>
            <Inspector
                attributes={props.attributes}
                setAttributes={setAttributes}
            />
            <div
                {...blockProps}
                style={{
                    ...props.style,
                    ...getBorderCss(border, deviceType, true),
                    ...getPaddingCss(padding, deviceType),
                    ...getMarginCss(margin, deviceType),
                    ...gradientBackground(background, deviceType),
                    transform:
                        handleResponsiveSingleValue(deviceType, rotateText) &&
                        `rotate(${handleResponsiveSingleValue(
                            deviceType,
                            rotateText,
                        )})`,
                }}
            >
                <BlockContent blockProps={props}>
                    <RichText
                        tagName={textTag}
                        onChange={(newText) => setAttributes({ text: newText })}
                        placeholder={__(
                            "Type your text here...",
                            "premium-blocks-for-gutenberg",
                        )}
                        value={text}
                        className="premium-text-wrap"
                        style={{
                            ...getShadowCss(textShadow, "text-shadow", true),
                            ...getTypoCss(typography, deviceType, true),
                            textAlign: handleResponsiveSingleValue(
                                deviceType,
                                align,
                            ),
                            color: color,
                        }}
                    />
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
