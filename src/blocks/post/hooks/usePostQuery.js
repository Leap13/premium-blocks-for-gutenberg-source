/**
 * WordPress dependencies
 */
import { useSelect } from "@wordpress/data";
import { store as coreDataStore } from "@wordpress/core-data";
import { useMemo } from "@wordpress/element";

function usePostQuery({
    query,
    currentPost,
    authorFilterRule,
    postFilterRule,
    dataToFetch = "latestPosts,postsList,postTypeSupports",
}) {
    const { postType } = query;

    const { currentPostId } = useSelect((select) => {
        return {
            currentPostId: select("core/editor")?.getCurrentPostId(),
        };
    }, []);

    const latestPostsQuery = useMemo(() => {
        const {
            order,
            orderBy,
            offset,
            perPage,
            exclude = [],
            author = [],
            taxQuery = {},
        } = query;

        const newQuery = {
            order,
            orderby: orderBy,
            offset,
            per_page: perPage,
        };

        let excludePosts = [];

        // Handle post inclusion/exclusion
        if (exclude.length > 0) {
            if (postFilterRule === "post__in") {
                newQuery.include = exclude;
            } else {
                excludePosts = [...exclude];
            }
        }

        // Handle author filtering
        if (author.length > 0) {
            const authorKey =
                authorFilterRule === "author__in" ? "author" : "author_exclude";
            newQuery[authorKey] = author;
        }

        // Exclude current post if enabled
        if (currentPost) {
            if (currentPostId && !excludePosts.includes(currentPostId)) {
                excludePosts.push(currentPostId);
            }
        }

        // Set final exclude list
        if (excludePosts.length > 0) {
            newQuery.exclude = excludePosts;
        }

        // Handle taxonomy filtering
        if (taxQuery && Object.keys(taxQuery).length > 0) {
            Object.entries(taxQuery).forEach(([taxonomy, taxData]) => {
                if (taxData.terms && taxData.terms.length > 0) {
                    let taxonomyParam = taxonomy;

                    // For built-in taxonomies, map to correct query param
                    if (taxonomy === "category") {
                        taxonomyParam = "categories";
                    } else if (taxonomy === "post_tag") {
                        taxonomyParam = "tags";
                    }

                    const paramName =
                        taxData.operator === "NOT IN"
                            ? `${taxonomyParam}_exclude`
                            : taxonomyParam;
                    newQuery[paramName] = taxData.terms;
                }
            });
        }

        return newQuery;
    }, [
        JSON.stringify(query),
        currentPost,
        authorFilterRule,
        postFilterRule,
        currentPostId,
    ]);

    return useSelect(
        (select) => {
            const { getEntityRecords, getPostType } = select(coreDataStore);
            const result = {};

            if (dataToFetch.split(",").includes("latestPosts")) {
                result.latestPosts = getEntityRecords(
                    "postType",
                    postType,
                    latestPostsQuery,
                );
            }
            if (dataToFetch.split(",").includes("postsList")) {
                result.postsList = getEntityRecords("postType", postType, {
                    per_page: -1,
                    _fields: "id,title",
                });
            }
            if (dataToFetch.split(",").includes("postTypeSupports")) {
                result.postTypeSupports = getPostType(postType)?.supports;
            }
            return result;
        },
        [dataToFetch, postType, latestPostsQuery],
    );
}

export default usePostQuery;
