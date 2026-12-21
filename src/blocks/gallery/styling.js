/**
 * Internal dependencies
 */
import {
    generateCss,
    getBackgroundCss,
    getMarginCss,
    getPaddingCss,
    getBorderCss,
    getAlignCss,
    getShadowCss,
    getFiltersCss,
    handleResponsiveSingleValue,
    handleResponsiveMultiValue,
    gradientValue,
    getTypoCss,
    marginCss,
} from "../../components/HelperFunction";

const LoadStyles = (attributes, deviceType) => {
    const {
        blockId,
        layout,
        columns,
        Height,
        btnAlign,
        imgGap,
        gradientHeight,
        gradientPos,
        contentAlign,
        generalBG,
        generalBorder,
        generalShadow,
        generalMargin,
        generalPadding,
        imgfilter,
        imgHoverfilter,
        imgBorder,
        imgShadow,
        imgMargin,
        imgPadding,
        titleTypography,
        titleColor,
        titleSpacing,
        descColor,
        descTypography,
        contentBG,
        contentBorder,
        contentShadow,
        contentBoxShadow,
        contentMargin,
        contentPadding,
        iconPosition,
        iconSize,
        iconColor,
        iconBG,
        iconBorder,
        iconShadow,
        iconMargin,
        iconPadding,
        iconColorHover,
        iconBGHover,
        iconBorderHover,
        iconShadowHover,
        iconMarginHover,
        iconPaddingHover,
        filterTypography,
        filterColor,
        filterBG,
        filterBorder,
        filterColorHover,
        filterBGHover,
        filterBorderHover,
        filterColorActive,
        filterBGActive,
        filterBorderActive,
        filterShadow,
        filterMargin,
        filterPadding,
        catAlign,
        btnTypography,
        btnColor,
        btnTextShadow,
        btnBG,
        btnBorder,
        btnBoxShadow,
        btnMargin,
        btnPadding,
        btnColorHover,
        btnBGHover,
        btnBorderHover,
        btnBoxShadowHover,
        btnMarginHover,
        btnPaddingHover,
        thumbnail,
        backgroundColor,
        gradientColorTwo,
        gradientPosition,
        gradientLocationOne,
        gradientLocationTwo,
        gradientAngle,
        gradientType,
        overlayColor,
        skinHeight,
    } = attributes;
    const styles = {};

    styles[
        `.${blockId}.premium-img-gallery-masonry div.premium-gallery-item, .${blockId}.premium-img-gallery-fitRows div.premium-gallery-item`
    ] = {
        width: `${handleResponsiveSingleValue(deviceType, columns)} !important`,
    };

    styles[`.${blockId} .premium-gallery-img-container img`] = {
        "object-fit": thumbnail,
        ...getFiltersCss(imgfilter),
        ...(layout === "fitRows"
            ? { height: handleResponsiveSingleValue(deviceType, Height) }
            : {}),
    };
    styles[
        `.${blockId} .premium-gallery-img:not(.style2):hover .premium-gallery-icons-wrapper, .${blockId} .premium-gallery-img .premium-gallery-icons-caption-container, .${blockId} .premium-gallery-img:hover .premium-gallery-icons-caption-container`
    ] = {
        "background-color": overlayColor,
        "border-radius": `${handleResponsiveMultiValue(deviceType, imgBorder?.borderRadius)}`,
    };

    styles[`.${blockId} .premium-gallery-gradient-layer`] = {
        height: handleResponsiveSingleValue(deviceType, gradientHeight),
        bottom: handleResponsiveSingleValue(deviceType, gradientPos),
        background: gradientValue({
            backgroundType: "gradient",
            backgroundColor,
            gradientColorTwo,
            gradientPosition,
            gradientType,
            gradientLocationOne,
            gradientLocationTwo,
            gradientAngle,
            backgroundImageURL: undefined,
        }),
    };
    styles[`.${blockId} .premium-gallery-item`] = {
        padding:  `calc(${handleResponsiveSingleValue(deviceType, imgGap)} / 2)`,
    };
    styles[`.${blockId} .premium-gallery-container`] = {
        margin: `calc(-1 * ${handleResponsiveSingleValue(deviceType, imgGap)} / 2)`,
    };
    styles[`.${blockId} .premium-gallery-img.style1 .premium-gallery-caption`] =
        {
            bottom: handleResponsiveSingleValue(deviceType, skinHeight),
        };
    styles[`.${blockId} .premium-gallery-item:hover img`] = {
        ...getFiltersCss(imgHoverfilter),
    };

    styles[`.${blockId}.premium-img-gallery`] = {
        ...getBackgroundCss(generalBG, deviceType),
        ...getBorderCss(generalBorder, deviceType),
        ...getPaddingCss(generalPadding, deviceType),
        ...getShadowCss(generalShadow, "box-shadow"),
    };
    styles[`body .entry-content .${blockId}.premium-img-gallery`] = {
        ...getMarginCss(generalMargin, deviceType),
    };

    styles[`.${blockId}  .premium-gallery-img-container`] = {
        ...getBorderCss(imgBorder, deviceType),
        ...getShadowCss(imgShadow, "box-shadow"),
        ...getMarginCss(imgMargin, deviceType),
        ...getPaddingCss(imgPadding, deviceType),
    };

    styles[
        `.${blockId} .premium-gallery-img-name, .${blockId} .premium-gallery-img-name a`
    ] = {
        color: titleColor,
        ...getTypoCss(titleTypography, deviceType),
        "margin-bottom": handleResponsiveSingleValue(deviceType, titleSpacing),
    };
    styles[
        `.${blockId} .premium-gallery-img-desc, .${blockId} .premium-gallery-img-desc a`
    ] = {
        color: descColor,
        ...getTypoCss(descTypography, deviceType),
    };

    styles[`.${blockId} .premium-gallery-caption`] = {
        "text-align": handleResponsiveSingleValue(deviceType, contentAlign),
        ...getBackgroundCss(contentBG, deviceType),
        ...getBorderCss(contentBorder, deviceType),
        ...getShadowCss(contentShadow, "text-shadow"),
        ...getShadowCss(contentBoxShadow, "box-shadow"),
        ...getMarginCss(contentMargin, deviceType),
        ...getPaddingCss(contentPadding, deviceType),
    };
    styles[
        `.${blockId} .premium-gallery-img:not(.style2) .premium-gallery-icons-inner-container`
    ] = {
        top: handleResponsiveSingleValue(deviceType, iconPosition),
    };

    // Icon Styles
    styles[`.${blockId} .premium-gallery-img .premium-image-gallery-icon`] = {
        color: iconColor,
        fill: iconColor,
        "background-color": iconBG,
        ...getBorderCss(iconBorder, deviceType),
        ...getMarginCss(iconMargin, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getShadowCss(iconShadow, "box-shadow"),
    };

    styles[`.${blockId} .premium-gallery-img .premium-image-gallery-icon svg`] =
        {
            width: `${handleResponsiveSingleValue(deviceType, iconSize)}`,
            height: `${handleResponsiveSingleValue(deviceType, iconSize)}`,
        };
    styles[
        `.${blockId} .premium-gallery-img .premium-image-gallery-icon:not(.icon-type-fe) svg`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[
        `.${blockId} .premium-gallery-img .premium-image-gallery-icon:not(.icon-type-fe) svg *`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[
        `.${blockId} .premium-gallery-img .premium-image-gallery-icon:hover`
    ] = {
        color: iconColorHover,
        fill: iconColorHover,
        "background-color": iconBGHover,
        ...getBorderCss(iconBorderHover, deviceType),
        ...getMarginCss(iconMarginHover, deviceType),
        ...getPaddingCss(iconPaddingHover, deviceType),
        ...getShadowCss(iconShadowHover, "box-shadow"),
    };

    styles[
        `.${blockId} .premium-gallery-img .premium-image-gallery-icon:not(.icon-type-fe):hover svg *`
    ] = {
        color: iconColorHover,
        fill: iconColorHover,
    };

    // Filters Styles
    styles[`.${blockId} .premium-img-gallery-filter`] = {
        "justify-content": getAlignCss(catAlign, deviceType),
    };

    styles[`.${blockId} .premium-gallery-cats-container li .category`] = {
        ...getTypoCss(filterTypography, deviceType),
        color: filterColor,
        "background-color": filterBG,
        ...getBorderCss(filterBorder, deviceType),
        ...getShadowCss(filterShadow, "box-shadow"),
        ...getMarginCss(filterMargin, deviceType),
        ...getPaddingCss(filterPadding, deviceType),
    };
    styles[`.${blockId} .premium-gallery-cats-container li .category:hover`] = {
        "background-color": filterBGHover,
        ...getBorderCss(filterBorderHover, deviceType),
    };
    styles[`.${blockId} .premium-gallery-cats-container li .category:hover`] = {
        color: filterColorHover,
        "background-color": filterBGHover,
        ...getBorderCss(filterBorderHover, deviceType),
    };
    styles[`.${blockId} .premium-gallery-cats-container li .category.active`] =
        {
            color: filterColorActive,
            "background-color": filterBGActive,
            ...getBorderCss(filterBorderActive, deviceType),
        };
    styles[`.${blockId} .premium-gallery-load-more`] = {
        "text-align": handleResponsiveSingleValue(deviceType, btnAlign),
    };
    styles[
        `.${blockId} .premium-gallery-load-more .premium-gallery-load-more-btn`
    ] = {
        color: btnColor,
        ...getTypoCss(btnTypography, deviceType),
        ...getBackgroundCss(btnBG, deviceType),
        ...getBorderCss(btnBorder, deviceType),
        ...getMarginCss(btnMargin, deviceType),
        ...getPaddingCss(btnPadding, deviceType),
        ...getShadowCss(btnTextShadow, "text-shadow"),
        ...getShadowCss(btnBoxShadow, "box-shadow"),
    };
    styles[`.${blockId} .premium-gallery-load-more-btn:hover`] = {
        color: btnColorHover,
        ...getBackgroundCss(btnBGHover, deviceType),
        ...getBorderCss(btnBorderHover, deviceType),
        ...getMarginCss(btnMarginHover, deviceType),
        ...getPaddingCss(btnPaddingHover, deviceType),
        ...getShadowCss(btnBoxShadowHover, "box-shadow"),
    };

    return generateCss(styles);
};
export default LoadStyles;
