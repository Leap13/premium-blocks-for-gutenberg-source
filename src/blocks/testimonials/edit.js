/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { Fragment, useMemo } from "@wordpress/element";
import { useBlockProps, InnerBlocks } from "@wordpress/block-editor";
import { compose } from "@wordpress/compose";
/**
 * Internal dependencies
 */
import { BlockContent, addPreviewType, PBGCssLoader, useBlockId } from "@pbg/components";
import Inspector from "./inspector";
import loadStyles from "./styling";

const INNER_BLOCKS_TEMPLATE = [
    [
        "premium/image",
        {
            url: PremiumBlocksSettings.defaultAuthImg,
            imgWidth: {
                Desktop: 150,
                unit: {
                    Desktop: "px",
                },
            },
        },
    ],
    [
        "premium/text",
        {
            text: __(
                "Donec id elit non mi porta gravida at eget metus. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Cras mattis consectetur purus sit amet fermentum. Nullam id dolor id nibh ultricies vehicula ut id elit. Donec id elit non mi porta gravida at eget metus.",
                "premium-blocks-for-gutenberg",
            ),
        },
    ],
    [
        "premium/text",
        {
            textTag: "h4",
            text: __("John Doe", "premium-blocks-for-gutenberg"),
        },
    ],
    [
        "premium/text",
        {
            textTag: "h5",
            text: __("Leap13", "premium-blocks-for-gutenberg"),
        },
    ],
    ["premium/star-ratings", {}],
];

const ALLOWED_BLOCKS = [
    "premium/image",
    "premium/text",
    "premium/container",
    "premium/section",
    "premium/heading",
    "premium/icon",
    "premium/star-ratings",
    "core/separator",
];

function Edit(props) {
    const { setAttributes, className, clientId, attributes, deviceType } =
        props;

    const { blockId } = attributes;

    useBlockId(props, "premium-testimonials");

    const blockStyles = useMemo(
        () => loadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    return (
        <Fragment>
            <Inspector attributes={attributes} setAttributes={setAttributes} />
            <div
                {...useBlockProps({
                    className: clsx(
                        className,
                        `premium-testimonial ${blockId} premium-testimonial__wrap`,
                    ),
                })}
                style={{
                    ...props.style,
                }}
            >
                <PBGCssLoader blockStyles={blockStyles} />
                <BlockContent blockProps={props}>
                    <div className={"premium-testimonial__container"}>
                        <span className={"premium-testimonial__upper"}>
                            <svg
                                aria-hidden="true"
                                data-prefix="fas"
                                data-icon="quote-left"
                                className="svg-inline--fa fa-quote-left fa-w-16"
                                role="img"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 512 512"
                            >
                                <path d="M464 256h-80v-64c0-35.3 28.7-64 64-64h8c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24h-8c-88.4 0-160 71.6-160 160v240c0 26.5 21.5 48 48 48h128c26.5 0 48-21.5 48-48V304c0-26.5-21.5-48-48-48zm-288 0H96v-64c0-35.3 28.7-64 64-64h8c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24h-8C71.6 32 0 103.6 0 192v240c0 26.5 21.5 48 48 48h128c26.5 0 48-21.5 48-48V304c0-26.5-21.5-48-48-48z" />
                            </svg>
                        </span>
                        <div className={"premium-testimonial__content"}>
                            <InnerBlocks
                                template={INNER_BLOCKS_TEMPLATE}
                                templateLock={false}
                                allowedBlocks={ALLOWED_BLOCKS}
                            />
                        </div>
                        <span className={"premium-testimonial__lower"}>
                            <svg
                                aria-hidden="true"
                                data-prefix="fas"
                                data-icon="quote-right"
                                className="svg-inline--fa fa-quote-right fa-w-16"
                                role="img"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 512 512"
                            >
                                <path d="M464 32H336c-26.5 0-48 21.5-48 48v128c0 26.5 21.5 48 48 48h80v64c0 35.3-28.7 64-64 64h-8c-13.3 0-24 10.7-24 24v48c0 13.3 10.7 24 24 24h8c88.4 0 160-71.6 160-160V80c0-26.5-21.5-48-48-48zm-288 0H48C21.5 32 0 53.5 0 80v128c0 26.5 21.5 48 48 48h80v64c0 35.3-28.7 64-64 64h-8c-13.3 0-24 10.7-24 24v48c0 13.3 10.7 24 24 24h8c88.4 0 160-71.6 160-160V80c0-26.5-21.5-48-48-48z" />
                            </svg>
                        </span>
                    </div>
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
