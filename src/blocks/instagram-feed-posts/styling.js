/**
 * Internal dependencies
 */
import {
    generateCss,
    getBackgroundCss,
    getBorderCss,
    getMarginCss,
    getPaddingCss,
    getTypoCss,
    getShadowCss,
    getFiltersCss,
    handleResponsiveSingleValue,
} from "@pbg/helpers";

const LoadStyles = (attributes, deviceType) => {
    const {
        blockId,
        columnHeight,
        imagesInRow,
        postsGap,
        photoBorder,
        photoShadow,
        photoFilter,
        photoMargin,
        photoPadding,
        captionTypography,
        captionColor,
        captionShadow,
        captionPadding,
        photoHoverBorder,
        photoHoverShadow,
        photoHoverFilter,
        photoHoverMargin,
        arrowsSize,
        arrowsColor,
        arrowsBackground,
        arrowsHoverColor,
        arrowsHoverBackground,
        arrowsBorderRadius,
        arrowsPadding,
        containerBackground,
        containerShadow,
        containerMargin,
        containerPadding,
        containerBorder,
        arrowsPosition,
        overlayColor,
        layoutStyle,
        clickAction,
        lightBoxOverlayColor,
        lightBoxArrowsColor,
        lightBoxArrowsHColor,
        lightBoxArrowsSize,
        lightBoxArrowsPadding,
        lightBoxArrowsBackground,
        lightBoxArrowsHoverBackground,
        lightBoxArrowsBorderRadius,
    } = attributes;

    const styles = {};

    // Container styles
    styles[`.${blockId} .pbg-insta-feed`] = {
        ...getShadowCss(containerShadow, "box-shadow"),
        ...getBackgroundCss(containerBackground, deviceType),
        ...getBorderCss(containerBorder, deviceType),
        ...getMarginCss(containerMargin, deviceType),
        ...getPaddingCss(containerPadding, deviceType),
    };

    styles[`.${blockId} .pbg-insta-feed-grid`] = {
        "grid-template-columns": `repeat(${handleResponsiveSingleValue(deviceType, imagesInRow)}, 1fr)`,
        gap: handleResponsiveSingleValue(deviceType, postsGap),
    };

    if (layoutStyle === "masonry") {
        styles[`.${blockId} .pbg-insta-feed-masonry`] = {
            "margin-right": `-${handleResponsiveSingleValue(deviceType, postsGap)}`,
            "margin-bottom": `-${handleResponsiveSingleValue(deviceType, postsGap)}`,
        };

        styles[`.${blockId} .pbg-insta-feed-wrap`] = {
            width: `calc(100% / ${handleResponsiveSingleValue(deviceType, imagesInRow)})`,
            "padding-right": handleResponsiveSingleValue(deviceType, postsGap),
            "padding-bottom": handleResponsiveSingleValue(deviceType, postsGap),
        };
    }

    // Photo box styles
    styles[`.${blockId} .pbg-insta-feed-wrap .pbg-insta-feed-media`] = {
        ...getShadowCss(photoShadow, "box-shadow"),
        ...getFiltersCss(photoFilter),
        ...getBorderCss(photoBorder, deviceType),
        ...getMarginCss(photoMargin, deviceType),
        ...getPaddingCss(photoPadding, deviceType),
    };

    // Photo box hover styles
    styles[`.${blockId} .pbg-insta-feed-wrap .pbg-insta-feed-media:hover`] = {
        ...getShadowCss(photoHoverShadow, "box-shadow"),
        ...getFiltersCss(photoHoverFilter),
        ...getBorderCss(photoHoverBorder, deviceType),
        ...getMarginCss(photoHoverMargin, deviceType),
    };

    // Image Height
    if (layoutStyle !== "masonry") {
        styles[`.${blockId} .pbg-insta-feed-wrap .pbg-insta-feed-media img`] = {
            height: handleResponsiveSingleValue(deviceType, columnHeight),
        };
    }

    // Caption styles
    styles[`.${blockId} .pbg-insta-feed-wrap .pbg-insta-feed-caption`] = {
        color: captionColor,
        ...getShadowCss(captionShadow, "text-shadow"),
        ...getTypoCss(captionTypography, deviceType),
        ...getPaddingCss(captionPadding, deviceType),
    };

    // Overlay caption styles
    styles[
        `.${blockId} .pbg-insta-feed-wrap.overlay-caption .pbg-insta-feed-caption`
    ] = {
        "background-color": overlayColor,
    };

    // Carousel arrows styles
    if (layoutStyle === "carousel") {
        styles[
            `.${blockId} .pbg-insta-feed-carousel .splide__arrows .splide__arrow`
        ] = {
            "border-radius": handleResponsiveSingleValue(
                deviceType,
                arrowsBorderRadius,
            ),
            ...getPaddingCss(arrowsPadding, deviceType),
            ...getBackgroundCss(arrowsBackground, deviceType),
        };

        styles[
            `.${blockId} .pbg-insta-feed-carousel .splide__arrows .splide__arrow:hover`
        ] = {
            ...getBackgroundCss(arrowsHoverBackground, deviceType),
        };

        styles[
            `.${blockId} .pbg-insta-feed-carousel .splide__arrows .splide__arrow.splide__arrow--next`
        ] = {
            right: handleResponsiveSingleValue(deviceType, arrowsPosition),
        };

        styles[
            `.${blockId} .pbg-insta-feed-carousel .splide__arrows .splide__arrow.splide__arrow--prev`
        ] = {
            left: handleResponsiveSingleValue(deviceType, arrowsPosition),
        };

        styles[
            `.${blockId} .pbg-insta-feed-carousel .splide__arrows .splide__arrow svg`
        ] = {
            fill: arrowsColor,
            width: handleResponsiveSingleValue(deviceType, arrowsSize),
            height: handleResponsiveSingleValue(deviceType, arrowsSize),
        };

        styles[
            `.${blockId} .pbg-insta-feed-carousel .splide__arrows .splide__arrow:hover svg`
        ] = {
            fill: arrowsHoverColor,
        };
    }

    // Lightbox styles
    if (clickAction === "lightBox") {
        styles[
            `.${blockId}.wp-block-premium-instagram-feed-posts .pbg-lightbox .pbg-lightbox-overlay`
        ] = {
            "background-color": lightBoxOverlayColor,
        };

        styles[
            `.${blockId}.wp-block-premium-instagram-feed-posts .pbg-lightbox button.pbg-arrow`
        ] = {
            "border-radius": handleResponsiveSingleValue(
                deviceType,
                lightBoxArrowsBorderRadius,
            ),
            ...getPaddingCss(lightBoxArrowsPadding, deviceType),
            ...getBackgroundCss(lightBoxArrowsBackground, deviceType),
        };

        styles[
            `.${blockId}.wp-block-premium-instagram-feed-posts .pbg-lightbox button.pbg-arrow:hover`
        ] = {
            ...getBackgroundCss(lightBoxArrowsHoverBackground, deviceType),
        };

        styles[
            `.${blockId}.wp-block-premium-instagram-feed-posts .pbg-lightbox button.pbg-arrow .dashicons`
        ] = {
            color: lightBoxArrowsColor,
            "font-size": handleResponsiveSingleValue(
                deviceType,
                lightBoxArrowsSize,
            ),
        };

        styles[
            `.${blockId}.wp-block-premium-instagram-feed-posts .pbg-lightbox button.pbg-arrow:hover .dashicons`
        ] = {
            color: lightBoxArrowsHColor,
        };
    }

    return generateCss(styles);
};

export default LoadStyles;
