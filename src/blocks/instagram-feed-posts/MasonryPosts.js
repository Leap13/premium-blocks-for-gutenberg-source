/**
 * External dependencies
 */
import imagesLoaded from "imagesloaded";

/**
 * WordPress dependencies
 */
import { useRef, useLayoutEffect } from "@wordpress/element";

/**
 * Internal dependencies
 */
import Posts from "./Posts";

const ISOTOPE_CONFIG = {
    itemSelector: ".pbg-insta-feed-wrap",
    percentPosition: true,
    resize: false,
    layoutMode: "masonry",
    masonry: {
        columnWidth: ".pbg-insta-feed-wrap",
        horizontalOrder: true,
    },
};

const MasonryPosts = (props) => {
    const { posts, attributes, deviceType } = props;
    const { imagesInRow, captionStyle, maxWords } = attributes;

    const containerRef = useRef(null);
    const isotopeRef = useRef(null);
    const imagesLoadedRef = useRef(null);
    const resizeObserverRef = useRef(null);
    const timeoutRef = useRef(null);

    const initLayout = (retryCount = 0) => {
        if (!containerRef.current) return;

        const { defaultView } = containerRef.current.ownerDocument;

        if (!defaultView?.Isotope) {
            if (retryCount < 10) {
                setTimeout(() => initLayout(retryCount + 1), 100);
            } else {
                console.warn("Isotope library is not loaded.");
            }
            return;
        }

        imagesLoadedRef.current = imagesLoaded(containerRef.current, () => {
            isotopeRef.current = new defaultView.Isotope(
                containerRef.current,
                ISOTOPE_CONFIG,
            );

            imagesLoadedRef.current.on("progress", () => {
                isotopeRef.current.arrange();
            });
        });
    };

    const updateLayout = () => {
        if (!isotopeRef.current) return;

        isotopeRef.current.reloadItems();

        imagesLoadedRef.current = imagesLoaded(containerRef.current, () => {
            isotopeRef.current.arrange();

            imagesLoadedRef.current.on("progress", () => {
                isotopeRef.current.arrange();
            });
        });
    };

    useLayoutEffect(() => {
        initLayout();

        return () => {
            if (isotopeRef.current) {
                isotopeRef.current.destroy();
                isotopeRef.current = null;
            }
            if (imagesLoadedRef.current) {
                imagesLoadedRef.current.off("always");
                imagesLoadedRef.current.off("progress");
                imagesLoadedRef.current = null;
            }
        };
    }, []);

    useLayoutEffect(() => {
        resizeObserverRef.current = new ResizeObserver(() => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);

            timeoutRef.current = setTimeout(() => {
                updateLayout();
            }, 100);
        });

        if (containerRef.current) {
            updateLayout();
            resizeObserverRef.current.observe(containerRef.current);
        }

        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            if (resizeObserverRef.current)
                resizeObserverRef.current.disconnect();
            if (imagesLoadedRef.current) {
                imagesLoadedRef.current.off("always");
                imagesLoadedRef.current = null;
            }
        };
    }, [posts, imagesInRow, captionStyle, maxWords, deviceType]);

    return (
        <div className="pbg-insta-feed-masonry" ref={containerRef}>
            <Posts posts={posts} attributes={attributes} />
        </div>
    );
};

export default MasonryPosts;
