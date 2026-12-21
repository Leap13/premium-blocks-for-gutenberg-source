/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose } from "@wordpress/compose";
import { Fragment, useMemo } from "@wordpress/element";
import { useInnerBlocksProps, useBlockProps } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import {
    BlockContent,
    PBGVariationPicker,
    addPreviewType,
    PBGCssLoader,
    useBlockId,
} from "@pbg/components";
import { handleResponsiveSingleValue } from "@pbg/helpers";
import { Variations } from "./variations";
import Inspector from "./inspector";
import LoadStyles from "./styling";

function Edit(props) {
    const { attributes, setAttributes, className, clientId, deviceType } =
        props;

    const { blockId, align, variation, showVariation, HoverEffect } =
        attributes;

    const innerBlocksProps = useInnerBlocksProps(
        {
            className: `${
                Object.keys(variation).length !== 0
                    ? variation.attributes.className
                    : ""
            } premium-person-hover-${HoverEffect}`,
        },
        {
            template: variation.innerBlocks,
            templateLock: false,
            allowedBlocks: [
                "premium/heading",
                "premium/icon",
                "premium/icon-group",
                "premium/text",
                "premium/image",
                "premium/lottie",
                "core/group",
            ],
        },
    );

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    useBlockId(props, "premium-person");

    return (
        <Fragment>
            <Inspector attributes={attributes} setAttributes={setAttributes} />
            <div
                {...useBlockProps({
                    className: clsx(className, `premium-person ${blockId}`),
                })}
                style={{
                    ...props.style,

                    textAlign: handleResponsiveSingleValue(deviceType, align),
                }}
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
                    {!showVariation && variation.length != 0 && (
                        <div {...innerBlocksProps} />
                    )}
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
