/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";
import { useSelect } from "@wordpress/data";
import { Fragment, forwardRef, memo, useMemo } from "@wordpress/element";
/**
 * Internal dependencies
 */
import { videoBackground, paddingCss } from "@pbg/helpers";
import { BlockContent, PBGCssLoader } from "@pbg/components";
import LoadStyles from "./styling";

const Render = forwardRef((props, ref) => {
    props = props.parentProps;

    const { attributes, clientId, className, deviceType } = props;

    const {
        block_id,
        align,
        padding,
        shapeTop,
        shapeBottom,
        backgroundOptions,
        isBlockRootParent,
        containerTag,
        overflow,
    } = attributes;

    const topShapeClasses = clsx(
        "premium-shape-divider",
        "premium-top-shape",
        { "premium-shape-flip": shapeTop?.["flipShapeDivider"] === true },
        { "premium-shape-above-content": shapeTop?.["front"] === true },
        { "premium-shape__invert": shapeTop?.["invertShapeDivider"] === true },
    );
    const bottomShapeClasses = clsx(
        "premium-shape-divider",
        "premium-bottom-shape",
        { "premium-shape-flip": shapeBottom?.["flipShapeDivider"] === true },
        { "premium-shape-above-content": shapeBottom?.["front"] === true },
        {
            "premium-shape__invert":
                shapeBottom?.["invertShapeDivider"] === true,
        },
    );

    const { getBlockOrder } = useSelect((select) => {
        const { getBlockOrder } = select("core/block-editor");
        return {
            getBlockOrder,
        };
    });
    const hasChildBlocks = getBlockOrder(clientId).length > 0;

    const CustomTag = `${containerTag}`;

    const blockProps = useBlockProps({
        className: clsx(
            "wp-block-premium-container",
            `premium-container-${block_id}`,
            className,
            isBlockRootParent ? `${align} premium-is-root-container` : "",
        ),
        ref,
    });

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType, clientId),
        [attributes, deviceType, clientId],
    );

    const output = () => {
        return (
            <Fragment>
                {Object.entries(shapeTop).length > 1 &&
                    shapeTop?.openShape == 1 &&
                    shapeTop?.style && (
                        <div
                            className={topShapeClasses}
                            dangerouslySetInnerHTML={{
                                __html: PremiumBlocksSettings.shapes?.[
                                    shapeTop?.style
                                ],
                            }}
                        />
                    )}
                {videoBackground(
                    backgroundOptions["backgroundType"],
                    backgroundOptions.videoSource,
                    backgroundOptions.videoURL,
                    backgroundOptions.bgExternalVideo,
                )}
                {Object.entries(shapeBottom).length > 1 &&
                    shapeBottom?.openShape == 1 &&
                    shapeBottom?.style && (
                        <div
                            className={bottomShapeClasses}
                            dangerouslySetInnerHTML={{
                                __html: PremiumBlocksSettings.shapes?.[
                                    shapeBottom?.style
                                ],
                            }}
                        />
                    )}

                <div className="premium-container-inner-blocks-wrap">
                    <BlockContent blockProps={props}>
                        <InnerBlocks
                            renderAppender={
                                hasChildBlocks
                                    ? undefined
                                    : InnerBlocks.ButtonBlockAppender
                            }
                        />
                    </BlockContent>
                </div>
            </Fragment>
        );
    };

    return (
        <CustomTag
            {...blockProps}
            style={{
                ...props.style,
                ...paddingCss(padding, deviceType),
                overflow: overflow,
            }}
        >
            <PBGCssLoader {...{ blockStyles }} />
            {attributes.pbgLinkSettings &&
                attributes.pbgLinkSettings.enable && (
                    <Fragment>
                        <a
                            href="/"
                            className="premium__link__all premium__link__all_editor"
                            rel={`noopener noreferrer ${
                                attributes.pbgLinkSettings.addNoFollow &&
                                "nofollow"
                            }`}
                            onClick={(e) => e.preventDefault()}
                            aria-label={"Container Link"}
                        ></a>
                        {output()}
                    </Fragment>
                )}
            {!attributes.pbgLinkSettings ||
                (!attributes.pbgLinkSettings.enable && output())}
        </CustomTag>
    );
});
export default memo(Render);
