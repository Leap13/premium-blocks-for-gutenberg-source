/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { Fragment, useMemo } from "@wordpress/element";
import { compose } from "@wordpress/compose";
import { useInnerBlocksProps, useBlockProps } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import {
    BlockContent,
    addPreviewType,
    PBGCssLoader,
    PBGVariationPicker,
    useBlockId,
} from "@pbg/components";
import Inspector from "./inspector";
import LoadStyles from "./styling";
import Variations from "./variations";

function Edit(props) {
    const { attributes, setAttributes, className, clientId, deviceType } =
        props;

    const { blockId, variation, showVariation, iconPosition } = attributes;

    useBlockId(props, "premium-icon-box");

    const innerBlocksProps = useInnerBlocksProps(
        {
            className: `premium-icon-box-content ${
                Object.keys(variation).length !== 0
                    ? variation.attributes.className
                    : ""
            } ${iconPosition}`,
        },
        {
            template: variation.innerBlocks,
            templateLock: false,
            allowedBlocks: [
                "premium/heading",
                "premium/container",
                "premium/icon",
                "premium/buttons",
                "premium/text",
                "premium/image",
                "premium/lottie",
                "premium/section",
                "premium/dheading-block",
                "premium/star-ratings",
                "core/group",
            ],
        },
    );

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    return (
        <Fragment>
            <Inspector attributes={attributes} setAttributes={setAttributes} />
            <div
                {...useBlockProps({
                    className: clsx(
                        className,
                        blockId,
                        `${showVariation ? "premium-show-variations" : ""}`,
                    ),
                })}
                style={{ ...props.style }}
            >
                <PBGCssLoader {...{ blockStyles }} />
                <BlockContent blockProps={props}>
                    {showVariation && (
                        <PBGVariationPicker
                            Variations={Variations}
                            variation={variation}
                            clientId={clientId}
                            setAttributes={setAttributes}
                            allowSkip={true}
                        />
                    )}
                    {!showVariation && variation != {} && (
                        <div {...innerBlocksProps} />
                    )}
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
