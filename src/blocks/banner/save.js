/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { RichText, useBlockProps } from "@wordpress/block-editor";

const save = (props) => {
    const { className } = props;
    const {
        imageID,
        imageURL,
        alt,
        title,
        titleTag,
        desc,
        effect,
        hoverEffect,
        hoverBackground,
        height,
        hovered,
        responsive,
        urlCheck,
        target,
        url,
        blockId,
        imgTagWidth,
        imgTagHeight,
        follow,
    } = props.attributes;
    return (
        imageURL && (
            <div
                {...useBlockProps.save({
                    className: clsx(
                        blockId,
                        `premium-banner__responsive_${responsive}`,
                        className,
                    ),
                })}
            >
                <div className="premium-banner">
                    <div
                        className={clsx(
                            "premium-banner__inner",
                            "premium-banner__min",
                            `premium-banner__${effect}`,
                            `premium-banner__${hoverEffect}`,
                            `hover_${hovered}`,
                        )}
                    >
                        <div
                            className={clsx("premium-banner__bg-overlay", {
                                "premium-banner-hover-overlay":
                                    !hoverBackground,
                            })}
                        ></div>
                        <div
                            className={clsx(
                                "premium-banner__img_wrap",
                                `premium-banner__${height}`,
                            )}
                        >
                            <img
                                className={`premium-banner__img wp-image-${imageID}`}
                                alt={alt}
                                src={imageURL}
                                width={imgTagWidth}
                                height={imgTagHeight}
                                loading="lazy"
                            />
                        </div>

                        <div className="premium-banner__content">
                            <div className="premium-banner__title_wrap">
                                <RichText.Content
                                    tagName={titleTag.toLowerCase()}
                                    className="premium-banner__title"
                                    value={title}
                                />
                            </div>
                            <div className="premium-banner__desc_wrap">
                                <RichText.Content
                                    tagName="p"
                                    className="premium-banner__desc"
                                    value={desc}
                                />
                            </div>
                        </div>
                        {urlCheck && "" !== url && (
                            <a
                                className="premium-banner__link"
                                href={url}
                                target={target ? "_blank" : "_self"}
                                rel={`noopener noreferrer ${
                                    follow ? "nofollow" : ""
                                }`}
                            />
                        )}
                    </div>
                </div>
            </div>
        )
    );
};

export default save;
