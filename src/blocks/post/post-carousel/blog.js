/**
 * External dependencies
 */
import clsx from "clsx";
import { Splide, SplideSlide, SplideTrack } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useBlockProps } from "@wordpress/block-editor";
import { useEffect, useRef, useMemo, memo } from "@wordpress/element";
import { Spinner, Placeholder } from "@wordpress/components";
/**
 * Internal dependencies
 */
import { BlockContent, PBGCssLoader } from "@pbg/components";
import { handleResponsiveSingleValue } from "@pbg/helpers";
import usePostQuery from "../hooks/usePostQuery";
import loadStyles from "../styling";
import Meta from "../post-meta/index";
import Excerpt from "../post-excerpt/index";
import Button from "../post-button/index";
import Image from "../post-image/index";
import PostTitle from "../post-title/index";
import Category from "../post-category";

const Blog = (props) => {
    const { attributes, deviceType, className, propsStyle } = props;

    const {
        query,
        navigationArrow,
        navigationDots,
        slideToScroll,
        Autoplay,
        autoplaySpeed,
        columns,
        blockId,
        fixedWidth,
        slidesWidth,
        pauseOnHover,
        infiniteLoop,
        equalHeight,
        style,
        authorImg,
        displayPostImage,
        metaTaxonomies,
        columnGap,
        currentPost,
        authorFilterRule,
        postFilterRule,
        postDisplaytext,
    } = attributes;

    const carouselRef = useRef(null);

    const { latestPosts } = usePostQuery({
        query,
        currentPost,
        authorFilterRule,
        postFilterRule,
        dataToFetch: "latestPosts",
    });

    const blockStyles = useMemo(
        () => loadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    const carouselSettings = {
        type: infiniteLoop ? "loop" : "slide",
        perPage: handleResponsiveSingleValue(deviceType, columns).split(
            "px",
        )[0], // to get numeric value if it's in px. This is for backward compatibility. It can be removed after few versions.
        perMove: slideToScroll,
        autoplay: Autoplay,
        pauseOnHover: pauseOnHover,
        drag: false,
        arrows: navigationArrow,
        pagination: navigationDots,
        interval: autoplaySpeed,
        speed: 500,
        ...(slideToScroll == 1 ? { focus: 0, omitEnd: true } : {}),
        ...(fixedWidth
            ? {
                  fixedWidth: handleResponsiveSingleValue(
                      deviceType,
                      slidesWidth,
                  ),
              }
            : {}),
        gap: handleResponsiveSingleValue(deviceType, columnGap),
    };

    const isLoading = !Array.isArray(latestPosts);
    const noPostsLoaded = !(Array.isArray(latestPosts) && latestPosts.length);

    useEffect(() => {
        if (carouselRef.current) {
            carouselRef.current.splide.destroy();
            carouselRef.current.splide.mount();
        }
    }, [infiniteLoop, Autoplay, pauseOnHover, navigationArrow, slideToScroll]);

    return (
        <div
            {...useBlockProps({
                className: clsx(
                    `premium-blog premium-blog-carousel ${blockId}`,
                    className,
                ),
            })}
            style={{ ...propsStyle }}
        >
            <PBGCssLoader {...{ blockStyles }} />
            <BlockContent blockProps={{ attributes }}>
                {noPostsLoaded ? (
                    <Placeholder
                        icon="admin-post"
                        label={__("Post Grid", "premium-blocks-for-gutenberg")}
                    >
                        {isLoading ? (
                            <Spinner
                                style={{ width: "24px", height: "24px" }}
                            />
                        ) : (
                            <p className="premium-post__no-posts">
                                {postDisplaytext ??
                                    __(
                                        "No Posts Found!",
                                        "premium-blocks-for-gutenberg",
                                    )}
                            </p>
                        )}
                    </Placeholder>
                ) : (
                    <Splide
                        ref={carouselRef}
                        hasTrack={false}
                        aria-label="premium-blog-carousel"
                        className={"premium-blog-wrap premium-blog-even"}
                        options={carouselSettings}
                    >
                        {navigationArrow && (
                            <div className="splide__arrows">
                                <button
                                    className={`${className} splide__arrow splide__arrow--prev`}
                                >
                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 256 512"
                                        className="pbg-post-carousel-icons"
                                    >
                                        <path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"></path>
                                    </svg>
                                </button>
                                <button
                                    className={`${className} splide__arrow splide__arrow--next`}
                                >
                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 256 512"
                                        className="pbg-post-carousel-icons"
                                    >
                                        <path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"></path>
                                    </svg>
                                </button>
                            </div>
                        )}
                        <SplideTrack>
                            {latestPosts.map((post, i) => (
                                <SplideSlide key={i}>
                                    <div
                                        className={`premium-blog-post-outer-container`}
                                    >
                                        <div
                                            className={clsx(
                                                `premium-blog-post-container premium-blog-skin-${style}`,
                                                {
                                                    "premium-post-equal-height":
                                                        equalHeight,
                                                },
                                            )}
                                        >
                                            <Image
                                                post={post}
                                                attributes={attributes}
                                            />
                                            {style === "cards" && authorImg && (
                                                <div
                                                    className={
                                                        "premium-blog-author-thumbnail"
                                                    }
                                                    dangerouslySetInnerHTML={{
                                                        __html: post
                                                            .pbg_author_info
                                                            .author_img,
                                                    }}
                                                ></div>
                                            )}
                                            <div
                                                className={`premium-blog-content-wrapper  ${
                                                    !displayPostImage
                                                        ? "empty-thumb"
                                                        : ""
                                                }`}
                                            >
                                                <div
                                                    className={`premium-blog-content-wrapper-inner`}
                                                >
                                                    <div
                                                        className={`premium-blog-inner-container`}
                                                    >
                                                        {style === "banner" &&
                                                            !!metaTaxonomies?.length && (
                                                                <div className="premium-blog-cats-container">
                                                                    <ul className="post-categories">
                                                                        <Category
                                                                            post={
                                                                                post
                                                                            }
                                                                            attributes={
                                                                                attributes
                                                                            }
                                                                        />
                                                                    </ul>
                                                                </div>
                                                            )}
                                                        <PostTitle
                                                            post={post}
                                                            attributes={
                                                                attributes
                                                            }
                                                        />
                                                        {style !== "cards" && (
                                                            <Meta
                                                                post={post}
                                                                attributes={
                                                                    attributes
                                                                }
                                                            />
                                                        )}
                                                    </div>
                                                    <Excerpt
                                                        attributes={attributes}
                                                        post={post}
                                                    />
                                                    <Button
                                                        attributes={attributes}
                                                        post={post}
                                                    />
                                                    {style === "cards" && (
                                                        <Meta
                                                            post={post}
                                                            attributes={
                                                                attributes
                                                            }
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </SplideSlide>
                            ))}
                        </SplideTrack>
                    </Splide>
                )}
            </BlockContent>
        </div>
    );
};

export default memo(Blog);
