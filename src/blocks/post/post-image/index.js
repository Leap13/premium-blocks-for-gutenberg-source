/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { memo } from "@wordpress/element";

function Image({ post, attributes }) {
    const {
        style,
        displayPostImage,
        imageSize,
        hoverEffect,
        overlayEffect,
        shapeBottom,
    } = attributes;

    const bottomShapeClasses = clsx(
        "premium-shape-divider",
        "premium-bottom-shape",
        {
            "premium-shape-flip": shapeBottom?.flipShapeDivider,
            "premium-shape-above-content": shapeBottom?.front,
            "premium-shape__invert": shapeBottom?.invertShapeDivider,
        },
    );

    const shouldDisplayImage = style === "banner" || displayPostImage;

    if (!shouldDisplayImage) {
        return null;
    }

    const [src, imgWidth, imgHeight] =
        displayPostImage &&
        imageSize &&
        post.pbg_featured_image_src?.[imageSize]
            ? post?.pbg_featured_image_src?.[imageSize]
            : [];

    const imageSrc = src || PremiumBlocksSettings?.defaultAuthImg || "";

    const shouldRenderShape =
        shapeBottom?.openShape &&
        shapeBottom?.style &&
        PremiumBlocksSettings.shapes?.[shapeBottom.style];

    return (
        <div className="premium-blog-thumb-effect-wrapper">
            <div
                className={`premium-blog-thumbnail-container premium-blog-${hoverEffect}-effect`}
            >
                <img
                    src={imageSrc}
                    alt={post.title?.rendered || "Post Featured Image"}
                    width={imgWidth}
                    height={imgHeight}
                    loading="lazy"
                />
                {!!shouldRenderShape && (
                    <div
                        className={bottomShapeClasses}
                        dangerouslySetInnerHTML={{
                            __html: PremiumBlocksSettings.shapes[
                                shapeBottom.style
                            ],
                        }}
                    />
                )}
            </div>
            {style === "modern" || style === "cards" ? (
                <div
                    className={`premium-blog-effect-container premium-blog-${overlayEffect}-effect`}
                >
                    <span className="premium-blog-post-link"></span>
                    {overlayEffect === "squares" && (
                        <div className="premium-blog-squares-square-container" />
                    )}
                </div>
            ) : (
                <div className="premium-blog-thumbnail-overlay" />
            )}
        </div>
    );
}

export default memo(Image);
