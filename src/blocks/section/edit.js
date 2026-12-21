/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { Fragment, useMemo } from "@wordpress/element";
import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";
import { compose } from "@wordpress/compose";
/**
 * Internal dependencies
 */
import { BlockContent, addPreviewType, PBGCssLoader, useBlockId } from "@pbg/components";
import { getMarginCss, handleResponsiveMultiValue } from "@pbg/helpers";
import Inspector from "./inspector";
import loadStyles from "./styling";

const CONTENT = [
    [
        "premium/text",
        {
            text: __(
                "Insert your text or select a block ",
                "premium-blocks-for-gutenberg",
            ),
        },
    ],
];

const Edit = (props) => {
    const { className, setAttributes, attributes, clientId, deviceType } =
        props;

    const { stretchSection, innerWidthType, vPos, blockId, classes, margin } =
        attributes;

    const blockStyles = useMemo(
        () => loadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    useBlockId(props, "premium-section");

    return (
        <Fragment>
            <Inspector {...{ attributes, setAttributes }} />
            <div
                {...useBlockProps({
                    className: clsx(
                        className,
                        `${blockId} premium-section premium-section__stretch_${stretchSection} premium-section__${innerWidthType} ${classes}`,
                        `${stretchSection ? "alignfull" : ""}`,
                    ),
                })}
                style={{
                    ...props.style,
                    ...(!stretchSection
                        ? getMarginCss(margin, deviceType)
                        : {
                              marginTop: handleResponsiveMultiValue(
                                  deviceType,
                                  margin,
                                  "top",
                              ),
                              marginBottom: handleResponsiveMultiValue(
                                  deviceType,
                                  margin,
                                  "bottom",
                              ),
                          }),
                }}
            >
                <PBGCssLoader {...{ blockStyles }} />
                <BlockContent blockProps={props}>
                    <div
                        className={`premium-section__content_wrap premium-section__${vPos}`}
                    >
                        <div className={`premium-section__content_inner`}>
                            <InnerBlocks template={CONTENT} />
                        </div>
                    </div>
                </BlockContent>
            </div>
        </Fragment>
    );
};

export default compose(addPreviewType)(Edit);
