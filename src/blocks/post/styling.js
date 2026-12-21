import {
    generateCss,
    handleValue,
    handleResponsiveSingleValue,
    getPaddingCss,
    getMarginCss,
    getTypoCss,
    getAlignCss,
    getBorderCss,
    getFiltersCss,
    getShadowCss,
    getBackgroundCss,
} from "@pbg/helpers";

const loadStyles = (attributes, deviceType) => {
    const {
        columns,
        blockId,
        advancedBorder,
        advancedBorderValue,
        border,
        boxShadow,
        padding,
        margin,
        titleTypography,
        titleColor,
        titleHoverColor,
        titleBottomSpacing,
        rowGap,
        columnGap,
        metaTypography,
        metaColor,
        sepColor,
        height,
        thumbnail,
        filter,
        Hoverfilter,
        colorOverlay,
        shapeBottom,
        contentTypography,
        contentMargin,
        contentBoxMargin,
        contentBoxShadow,
        contentPadding,
        contentColor,
        btnTypography,
        buttonSpacing,
        buttonColor,
        buttonBackground,
        buttonhover,
        hoverBackground,
        btnBorder,
        btnBorderHover,
        btnPadding,
        arrowPosition,
        dotMargin,
        dotsColor,
        dotsActiveColor,
        arrowPadding,
        align,
        contentBackground,
        ContainerBackground,
        contentOffset,
        plusColor,
        borderedColor,
        authorImgPosition,
        verticalAlign,
        catColor,
        hoverCatColor,
        backCat,
        backHoverCat,
        catBorder,
        catTypography,
        paginationPosition,
        paginationTypography,
        paginationMargin,
        paginationPadding,
        paginationColor,
        paginationHoverColor,
        paginationActiveColor,
        paginationBackColor,
        paginationHoverback,
        paginationActiveBack,
        paginationBorder,
        paginationHoverBorder,
        paginationActiveBorder,
        hoverEffect,
        catPadding,
        colorOverlayHover,
        arrowColor,
        arrowBack,
        arrowBorderRadius,
        arrowSize,
        filtersAlign,
        filtersGap,
        filtersSpacingBottom,
        filtersTypography,
        filtersColor,
        filtersHoverColor,
        filtersActiveColor,
        filtersShadow,
        filtersHoverShadow,
        filtersActiveShadow,
        filtersBack,
        filtersHoverBack,
        filtersActiveBack,
        filtersBorder,
        filtersHoverBorder,
        filtersActiveBorder,
        filtersBoxShadow,
        filtersHoverBoxShadow,
        filtersActiveBoxShadow,
        filtersPadding,
        showMetaIcons,
    } = attributes;

    const styles = {};

    styles[`.${blockId}.premium-blog-grid .premium-blog-wrap`] = {
        "margin-right": `calc(-${handleResponsiveSingleValue(
            deviceType,
            columnGap,
        )} /2)`,
        "margin-left": `calc(-${handleResponsiveSingleValue(
            deviceType,
            columnGap,
        )} /2)`,
        "row-gap": handleResponsiveSingleValue(deviceType, rowGap),
    };

    styles[`.${blockId}.premium-blog-grid .premium-blog-post-outer-container`] =
        {
            width: `calc(100% / ${handleValue(columns, deviceType)})`,
            "padding-right": `calc(${handleResponsiveSingleValue(
                deviceType,
                columnGap,
            )} /2)`,
            "padding-left": `calc(${handleResponsiveSingleValue(
                deviceType,
                columnGap,
            )} /2)`,
            ...getPaddingCss(margin, deviceType),
        };
    styles[
        `.${blockId}.premium-blog-carousel .premium-blog-post-outer-container`
    ] = {
        ...getPaddingCss(margin, deviceType),
    };

    styles[`.${blockId} .premium-blog-post-container`] = {
        "background-color": ContainerBackground,
        ...getShadowCss(boxShadow, "box-shadow"),
        ...getBorderCss(border, deviceType),
        ...getPaddingCss(padding, deviceType),
        ...(advancedBorder
            ? { "border-radius": `${advancedBorderValue} !important` }
            : {}),
    };

    styles[
        `.${blockId} .premium-blog-post-container > .premium-blog-content-wrapper `
    ] = {
        "background-color": contentBackground,
        "text-align": handleResponsiveSingleValue(deviceType, align),
        ...getShadowCss(contentBoxShadow, "box-shadow"),
        ...getPaddingCss(contentPadding, deviceType),
        ...getMarginCss(contentBoxMargin, deviceType),
    };

    styles[
        `.${blockId} .premium-blog-post-container .premium-blog-content-wrapper-inner p`
    ] = {
        color: contentColor,
        ...getTypoCss(contentTypography, deviceType),
        ...getMarginCss(contentMargin, deviceType),
    };

    styles[
        `.${blockId} .post-categories , .${blockId} .premium-blog-post-tags-container, .${blockId} .premium-blog-entry-meta`
    ] = {
        "justify-content": getAlignCss(align, deviceType),
    };

    styles[` .${blockId} .premium-blog-inner-container`] = {
        "align-items": getAlignCss(align, deviceType),
    };

    styles[
        `.${blockId} .premium-blog-post-container.premium-blog-skin-banner .premium-blog-content-wrapper`
    ] = {
        "justify-content": handleResponsiveSingleValue(
            deviceType,
            verticalAlign,
        ),
    };

    // Button Link Styles
    styles[
        `.${blockId} .premium-blog-content-wrapper .premium-blog-excerpt-link`
    ] = {
        color: buttonColor,
        "background-color": buttonBackground,
        "margin-top": handleResponsiveSingleValue(deviceType, buttonSpacing),
        ...getTypoCss(btnTypography, deviceType),
        ...getBorderCss(btnBorder, deviceType),
        ...getPaddingCss(btnPadding, deviceType),
    };
    styles[
        `.${blockId} .premium-blog-content-wrapper .premium-blog-excerpt-link:hover `
    ] = {
        color: buttonhover,
        "background-color": hoverBackground,
        ...getBorderCss(btnBorderHover, deviceType),
    };

    // Meta Styles
    styles[`.${blockId} .premium-blog-meta-data`] = {
        color: metaColor,
        fill: metaColor,
        ...getTypoCss(metaTypography, deviceType),
    };

    styles[
        `.${blockId} .premium-blog-meta-data svg, .${blockId} .premium-blog-meta-data svg .cls-1`
    ] = {
        width: handleResponsiveSingleValue(
            deviceType,
            metaTypography?.fontSize,
        ),
        height: handleResponsiveSingleValue(
            deviceType,
            metaTypography?.fontSize,
        ),
    };

    if (showMetaIcons === false) {
        styles[`.${blockId} .premium-blog-meta-data svg`] = {
            display: "none",
        };
    }

    styles[
        `.${blockId} .premium-blog-entry-meta .premium-blog-meta-separator`
    ] = {
        color: sepColor,
    };

    // Title Styles
    styles[
        `.${blockId} .premium-blog-post-container .premium-blog-entry-title`
    ] = {
        "margin-bottom": handleResponsiveSingleValue(
            deviceType,
            titleBottomSpacing,
        ),
        color: titleColor,
        ...getTypoCss(titleTypography, deviceType),
    };

    styles[
        `.${blockId} .premium-blog-post-container .premium-blog-entry-title > *`
    ] = {
        ...getTypoCss(titleTypography, deviceType),
    };

    styles[
        `.${blockId} .premium-blog-post-container .premium-blog-entry-title:hover`
    ] = {
        color: titleHoverColor,
    };

    // Shape Bottom Styles
    styles[
        `.${blockId} .premium-blog-thumbnail-container .premium-bottom-shape svg`
    ] = {
        width: `${handleResponsiveSingleValue(deviceType, shapeBottom.width)}`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            shapeBottom.height,
        )}`,
        fill: shapeBottom.color,
    };

    // Image Styles
    styles[`.${blockId} .premium-blog-post-outer-container img`] = {
        "object-fit": thumbnail,
        ...(["zoomin", "zoomout", "scale", "trans"].includes(hoverEffect)
            ? getFiltersCss(filter)
            : {}),
    };

    styles[`.${blockId} .premium-blog-post-outer-container:hover img `] = {
        ...(["zoomin", "zoomout", "scale", "trans"].includes(hoverEffect)
            ? getFiltersCss(Hoverfilter)
            : {}),
    };

    styles[`.${blockId} .premium-blog-thumbnail-container img`] = {
        height: `${handleResponsiveSingleValue(deviceType, height)} !important`,
    };

    styles[
        `.${blockId} .premium-blog-framed-effect, .${blockId} .premium-blog-bordered-effect,.${blockId} .premium-blog-squares-effect:before , .${blockId} .premium-blog-squares-effect:after , .${blockId} .premium-blog-squares-square-container:before, .${blockId} .premium-blog-squares-square-container:after, .${blockId} .premium-blog-thumbnail-overlay  `
    ] = {
        "background-color": `${colorOverlay} !important`,
    };

    styles[
        `.${blockId} .premium-blog-post-container:hover  .premium-blog-framed-effect, .${blockId}  .premium-blog-post-container:hover .premium-blog-bordered-effect, .${blockId}  .premium-blog-post-container:hover .premium-blog-squares-effect:before , .${blockId} .premium-blog-post-container:hover .premium-blog-squares-effect:after , .${blockId}  .premium-blog-post-container:hover .premium-blog-squares-square-container:before, .${blockId}  .premium-blog-post-container:hover .premium-blog-squares-square-container:after, .${blockId}  .premium-blog-post-container:hover .premium-blog-thumbnail-overlay  `
    ] = {
        "background-color": `${colorOverlayHover} !important`,
    };

    styles[
        `.${blockId} .premium-blog-thumbnail-container:before, .${blockId} .premium-blog-thumbnail-container:after`
    ] = {
        "background-color": plusColor,
    };
    styles[
        `.${blockId} .premium-blog-post-link:before, .${blockId} .premium-blog-post-link:after`
    ] = {
        "border-color": borderedColor,
    };
    styles[
        `.${blockId} .premium-blog-skin-modern .premium-blog-content-wrapper`
    ] = {
        top: `${handleResponsiveSingleValue(deviceType, contentOffset)}`,
    };
    styles[`.${blockId} .premium-blog-author-thumbnail`] = {
        top: `${handleResponsiveSingleValue(deviceType, authorImgPosition)}`,
    };

    // Categories Styles For Banner
    styles[`.${blockId} .premium-blog-cats-container a`] = {
        color: catColor,
        "background-color": backCat,
        ...getTypoCss(catTypography, deviceType),
        ...getBorderCss(catBorder, deviceType),
        ...getPaddingCss(catPadding, deviceType),
    };

    styles[`.${blockId} .premium-blog-cats-container a:hover`] = {
        color: hoverCatColor,
        "background-color": backHoverCat,
    };

    // Pagination Styles
    styles[`.${blockId} .premium-blog-pagination-container`] = {
        "justify-content": getAlignCss(paginationPosition, deviceType),
    };
    styles[`.${blockId} .premium-blog-pagination-container .page-numbers`] = {
        color: paginationColor,
        "background-color": paginationBackColor,
        ...getBorderCss(paginationBorder, deviceType),
        ...getTypoCss(paginationTypography, deviceType),
        ...getMarginCss(paginationMargin, deviceType),
        ...getPaddingCss(paginationPadding, deviceType),
    };
    styles[
        `.${blockId} .premium-blog-pagination-container .page-numbers:hover`
    ] = {
        color: paginationHoverColor,
        "background-color": paginationHoverback,
        ...getBorderCss(paginationHoverBorder, deviceType),
    };
    styles[
        ` .${blockId} .premium-blog-pagination-container span.page-numbers.current`
    ] = {
        color: paginationActiveColor,
        "background-color": paginationActiveBack,
        ...getBorderCss(paginationActiveBorder, deviceType),
    };

    // Filter Tabs styles
    styles[`.${blockId} .premium-post-grid-taxonomy-filter-list`] = {
        "justify-content": handleResponsiveSingleValue(
            deviceType,
            filtersAlign,
        ),
        "margin-bottom": handleResponsiveSingleValue(
            deviceType,
            filtersSpacingBottom,
        ),
        gap: handleResponsiveSingleValue(deviceType, filtersGap),
    };
    styles[`.${blockId} .premium-post-grid-taxonomy-filter-list-item`] = {
        color: filtersColor,
        ...getShadowCss(filtersShadow, "text-shadow"),
        ...getShadowCss(filtersBoxShadow, "box-shadow"),
        ...getTypoCss(filtersTypography, deviceType),
        ...getBackgroundCss(filtersBack, deviceType),
        ...getBorderCss(filtersBorder, deviceType),
        ...getPaddingCss(filtersPadding, deviceType),
    };
    styles[`.${blockId} .premium-post-grid-taxonomy-filter-list-item:hover`] = {
        color: filtersHoverColor,
        ...getShadowCss(filtersHoverShadow, "text-shadow"),
        ...getShadowCss(filtersHoverBoxShadow, "box-shadow"),
        ...getBackgroundCss(filtersHoverBack, deviceType),
        ...getBorderCss(filtersHoverBorder, deviceType),
    };
    styles[`.${blockId} .premium-post-grid-taxonomy-filter-list-item.active`] =
        {
            color: filtersActiveColor,
            ...getShadowCss(filtersActiveShadow, "text-shadow"),
            ...getShadowCss(filtersActiveBoxShadow, "box-shadow"),
            ...getBackgroundCss(filtersActiveBack, deviceType),
            ...getBorderCss(filtersActiveBorder, deviceType),
        };

    // Carousel Styles
    styles[`.${blockId} .splide .splide__arrows .splide__arrow`] = {
        "background-color": arrowBack,
        "border-radius": `${arrowBorderRadius}px !important`,
        ...getPaddingCss(arrowPadding, deviceType),
    };

    styles[`.${blockId} .splide .splide__arrows .splide__arrow svg`] = {
        width: `${arrowSize}px`,
        height: `${arrowSize}px`,
        fill: arrowColor,
    };
    styles[
        `.${blockId} .splide .splide__pagination .splide__pagination__page`
    ] = {
        "background-color": dotsColor,
        ...getMarginCss(dotMargin, deviceType),
    };
    styles[
        `.${blockId} .splide .splide__pagination .splide__pagination__page.is-active`
    ] = {
        "background-color": dotsActiveColor,
    };
    styles[
        `.${blockId} .splide .splide__arrows.splide__arrows--ltr .splide__arrow--prev, .${blockId} .splide .splide__arrows.splide__arrows--rtl .splide__arrow--next`
    ] = {
        left: handleResponsiveSingleValue(deviceType, arrowPosition),
    };
    styles[
        `.${blockId} .splide .splide__arrows.splide__arrows--ltr .splide__arrow--next, .${blockId} .splide .splide__arrows.splide__arrows--rtl .splide__arrow--prev`
    ] = {
        right: handleResponsiveSingleValue(deviceType, arrowPosition),
    };

    return generateCss(styles);
};
export default loadStyles;
