/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { useRef, useMemo, memo } from "@wordpress/element";

/**
 * Internal dependencies
 */
import GridPosts from "./GridPosts";
import MasonryPosts from "./MasonryPosts";
import CarouselPosts from "./CarouselPosts";

const Render = memo((props) => {
    const { attributes, deviceType, posts } = props;

    const { maxImageNumbers, layoutStyle, imageEffect } = attributes;

    const feedsRef = useRef(null);

    const displayedPosts = useMemo(() => {
        if (!posts?.data) return [];

        let newPosts = Array.from(posts.data);
        const startIndex = 0;
        const endIndex = maxImageNumbers;

        newPosts = newPosts.slice(startIndex, endIndex);

        return newPosts || [];
    }, [posts?.data, maxImageNumbers]);

    return (
        <div
            className={clsx("pbg-insta-feed", {
                [`pbg-image-effect-${imageEffect}`]: imageEffect !== "none",
            })}
            ref={feedsRef}
        >
            {layoutStyle === "grid" && (
                <GridPosts posts={displayedPosts} attributes={attributes} />
            )}
            {layoutStyle === "masonry" && (
                <MasonryPosts
                    posts={displayedPosts}
                    attributes={attributes}
                    deviceType={deviceType}
                />
            )}
            {layoutStyle === "carousel" && (
                <CarouselPosts
                    posts={displayedPosts}
                    attributes={attributes}
                    deviceType={deviceType}
                />
            )}
        </div>
    );
});

export default Render;
