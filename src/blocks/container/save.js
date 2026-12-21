/* eslint-disable react/react-in-jsx-scope */
/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * Wordpress dependencies
 */
import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";
import { Fragment } from "@wordpress/element";
/**
 * Internal dependencies
 */
import { videoBackground, filterJsCss } from "@pbg/helpers";

const Save = (props) => {
    const {
        attributes: {
            block_id,
            shapeTop,
            shapeBottom,
            align,
            backgroundOptions,
            isBlockRootParent,
            containerTag,
            overflow,
        },
        className,
    } = props;

    const CustomTag = `${containerTag}`;
    const topShapeClasses = clsx(
        "premium-shape-divider",
        "premium-top-shape",
        { "premium-top-shape-flip": shapeTop?.["flipShapeDivider"] === true },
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
    const blockProps = useBlockProps.save();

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
                    <InnerBlocks.Content />
                </div>
            </Fragment>
        );
    };

    return (
        <CustomTag
            id={blockProps.id}
            className={clsx(
                blockProps.className,
                `premium-container-${block_id} `,
                isBlockRootParent ? `${align} premium-is-root-container` : "",
            )}
            key={block_id}
            style={filterJsCss({
                overflow: overflow,
            })}
        >
            {props.attributes.pbgLinkSettings &&
                props.attributes.pbgLinkSettings.enable && (
                    <Fragment>
                        <a
                            href={
                                typeof props.attributes.pbgLinkSettings.url ==
                                "string"
                                    ? props.attributes.pbgLinkSettings.url
                                    : props.attributes.pbgLinkSettings.url.url
                            }
                            className="premium__link__all"
                            rel={`noopener noreferrer ${
                                props.attributes.pbgLinkSettings.addNoFollow &&
                                "nofollow"
                            }`}
                            target={props.attributes.pbgLinkSettings.target}
                            aria-label={"Container Link"}
                        ></a>
                        {output()}
                    </Fragment>
                )}
            {!props.attributes.pbgLinkSettings ||
                (!props.attributes.pbgLinkSettings.enable && output())}
        </CustomTag>
    );
};
export default Save;
