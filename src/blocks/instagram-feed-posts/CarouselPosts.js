/**
 * External dependencies
 */
import { Splide, SplideSlide, SplideTrack } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";

/**
 * WordPress dependencies
 */
import { useRef, useEffect } from "@wordpress/element";

/**
 * Internal dependencies
 */
import { handleResponsiveSingleValue } from "@pbg/helpers";
import Post from "./Post";

const CarouselPosts = (props) => {
    const { posts, attributes, deviceType } = props;
    const { autoPlay, imagesInRow, autoPlayTime, postsGap } = attributes;

    const carouselRef = useRef(null);

    const carouselSettings = {
        type: autoPlay ? "loop" : "slide",
        perPage: handleResponsiveSingleValue(deviceType, imagesInRow),
        perMove: 1,
        autoplay: autoPlay,
        drag: false,
        arrows: true,
        pagination: false,
        interval: autoPlayTime,
        speed: 500,
        focus: 0,
        omitEnd: true,
        gap: handleResponsiveSingleValue(deviceType, postsGap),
    };

    useEffect(() => {
        if (carouselRef.current) {
            carouselRef.current.splide.destroy();
            carouselRef.current.splide.mount();
        }
    }, [autoPlay]);

    return (
        <Splide
            ref={carouselRef}
            hasTrack={false}
            aria-label="pbg-insta-feed-carousel"
            className="pbg-insta-feed-carousel"
            options={carouselSettings}
            tag="section"
        >
            <div className="splide__arrows">
                <button className={`splide__arrow splide__arrow--prev`}>
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 256 512"
                        className="pbg-insta-feed-carousel-icons"
                    >
                        <path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"></path>
                    </svg>
                </button>
                <button className={`splide__arrow splide__arrow--next`}>
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 256 512"
                        className="pbg-insta-feed-carousel-icons"
                    >
                        <path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"></path>
                    </svg>
                </button>
            </div>
            <SplideTrack>
                {posts.map((post, index) => (
                    <SplideSlide key={index}>
                        <Post
                            post={post}
                            attributes={attributes}
                            deviceType={deviceType}
                        />
                    </SplideSlide>
                ))}
            </SplideTrack>
        </Splide>
    );
};

export default CarouselPosts;
