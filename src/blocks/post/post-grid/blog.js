/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useBlockProps } from "@wordpress/block-editor";
import { useMemo, memo } from "@wordpress/element";
import { Spinner, Placeholder } from "@wordpress/components";
/**
 * Internal dependencies
 */
import { BlockContent, PBGCssLoader } from "@pbg/components";
import usePostQuery from "../hooks/usePostQuery";
import Meta from "../post-meta/";
import Excerpt from "../post-excerpt/";
import Button from "../post-button/";
import Image from "../post-image/";
import PostTitle from "../post-title/";
import Category from "../post-category";
import Pagination from "../pagination";
import PostFilters from "../post-filters";
import loadStyles from "../styling";

const Blog = (props) => {
    const { attributes, deviceType, className, propsStyle } = props;

    const {
        query,
        blockId,
        equalHeight,
        style,
        authorImg,
        metaTaxonomies,
        pagination,
        displayPostImage,
        showFilterTabs,
        currentPost,
        authorFilterRule,
        postFilterRule,
        postDisplaytext,
    } = attributes;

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

    const isLoading = !Array.isArray(latestPosts);
    const noPostsLoaded = !(Array.isArray(latestPosts) && latestPosts.length);

    return (
        <div
            {...useBlockProps({
                className: clsx(
                    `premium-blog premium-blog-grid ${blockId}`,
                    className,
                ),
            })}
            style={{ ...propsStyle }}
        >
            <PBGCssLoader {...{ blockStyles }} />
            <BlockContent blockProps={{ attributes }}>
                {showFilterTabs && <PostFilters attributes={attributes} />}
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
                    <div className={"premium-blog-wrap premium-blog-even"}>
                        {(latestPosts ?? []).map((post, i) => (
                            <div
                                className={`premium-blog-post-outer-container`}
                                key={post.id ?? i}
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
                                                __html:
                                                    post.pbg_author_info
                                                        ?.author_img ?? "",
                                            }}
                                        ></div>
                                    )}
                                    <div
                                        className={`premium-blog-content-wrapper ${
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
                                                                    post={post}
                                                                    attributes={
                                                                        attributes
                                                                    }
                                                                />
                                                            </ul>
                                                        </div>
                                                    )}
                                                <PostTitle
                                                    post={post}
                                                    attributes={attributes}
                                                />
                                                {style !== "cards" && (
                                                    <Meta
                                                        post={post}
                                                        attributes={attributes}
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
                                                    attributes={attributes}
                                                />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                {pagination && <Pagination attributes={attributes} />}
            </BlockContent>
        </div>
    );
};

export default memo(Blog);
