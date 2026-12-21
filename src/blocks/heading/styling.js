/**
 * Internal dependencies
 */
import {
    generateCss,
    handleResponsiveSingleValue,
    getPaddingCss,
    getMarginCss,
    getBackgroundCss,
    getTypoCss,
    getShadowCss,
    getBorderCss,
    getAlignCss,
} from "@pbg/helpers";

function LoadStyles(attributes, deviceType) {
    const {
        blockId,
        align,
        iconAlign,
        strokeStyles,
        titleStyles,
        titleBorder,
        iconBG,
        iconBorder,
        textStyles,
        iconPadding,
        iconMargin,
        BackText,
        textWidth,
        blend,
        zIndex,
        strokeFull,
        iconSize,
        rotateText,
        verticalText,
        horizontalText,
        textBackshadow,
        textTypography,
        stripeBottomSpacing,
        stripeTopSpacing,
        stripeHeight,
        stripeWidth,
        titlePadding,
        titleMargin,
        titleTypography,
        titleShadow,
        iconHoverColor,
        borderHoverColor,
        iconColor,
        iconHoverBG,
        imgWidth,
        stripeAlign,
        clipBackground,
        rotateHeading,
        noiseColor2,
        noiseColor1,
    } = attributes;

    const styles = {};

    styles[`.${blockId}`] = {
        "text-align": handleResponsiveSingleValue(deviceType, align),
        transform:
            handleResponsiveSingleValue(deviceType, rotateHeading) &&
            `rotate(${handleResponsiveSingleValue(deviceType, rotateHeading)})`,
    };

    styles[`.${blockId} .premium-title-container`] = {
        ...getMarginCss(titleMargin, deviceType),
    };

    styles[
        `.${blockId} .premium-title-style8__wrap .premium-title-text-title[data-animation='shiny']`
    ] = {
        "--base-color": `${titleStyles[0].titleColor}!important`,
        "--shiny-color": `${titleStyles[0].shinyColor}!important`,
        "--animation-speed": `${titleStyles[0].animateduration}s!important`,
    };
    styles[`.${blockId} .premium-title-container .premium-title-header`] = {
        "--shadow-color": `${titleStyles[0].blurColor}!important`,
        "--shadow-value": `${titleStyles[0].blurShadow}px!important`,
        "justify-content": `${getAlignCss(align, deviceType)} !important`,
        ...getPaddingCss(titlePadding, deviceType),
    };

    styles[`.${blockId} .premium-title-header.top`] = {
        "align-items": `${getAlignCss(iconAlign, deviceType)} !important`,
    };

    styles[
        `.${blockId} .premium-title-header .premium-title-text-title, .${blockId} .premium-title-header .premium-letters-container`
    ] = {
        color: titleStyles[0].titleColor,
        ...(titleStyles[0].clip && !clipBackground?.backgroundType && {
            "-webkit-text-fill-color":
                titleStyles[0].titleColor || "currentColor",
        }),
        ...getTypoCss(titleTypography, deviceType),
        ...getShadowCss(titleShadow, "text-shadow"),
    };

    styles[`.${blockId} .premium-title-style9-letter`] = {
        color: titleStyles[0].titleColor,
    };

    styles[`.${blockId} .premium-title-style7-inner-title`] = {
        "align-items": `${getAlignCss(iconAlign, deviceType)} !important`,
    };

    styles[`.${blockId} .default .premium-title-header`] = {
        ...getBorderCss(titleBorder, deviceType),
    };

    styles[`.${blockId} .style1 .premium-title-header`] = {
        ...getBorderCss(titleBorder, deviceType),
        "border-left-style": `${titleBorder?.borderType == "none"
            ? "solid"
            : titleBorder?.borderType
            }`,
    };

    styles[
        `.${blockId} .style2, .${blockId} .style3, .${blockId} .style4, .${blockId} .style5, .${blockId} .style6`
    ] = {
        ...getBorderCss(titleBorder, deviceType),
        "border-bottom-style": `${titleBorder?.borderType == "none"
            ? "solid"
            : titleBorder?.borderType
            }`,
    };

    styles[`.${blockId} .premium-title-style2__wrap`] = {
        "background-color": `${titleStyles[0].BGColor}!important`,
    };

    styles[`.${blockId} .style3`] = {
        "background-color": `${titleStyles[0].BGColor}!important`,
    };

    styles[
        `.${blockId} .premium-title-style5__wrap, .${blockId} .premium-title-style6__wrap`
    ] = {
        "border-bottom": `2px solid ${titleStyles[0].lineColor}!important`,
    };

    styles[`.${blockId} .premium-title-style6__wrap:before`] = {
        "border-bottom-color": `${titleStyles[0].triangleColor}!important`,
    };

    styles[
        `.${blockId} .premium-title-icon:hover, .${blockId} .premium-title-svg-class:hover svg`
    ] = {
        color: iconHoverColor,
        fill: iconHoverColor,
        ...getBackgroundCss(iconHoverBG, deviceType),
        "border-color": borderHoverColor,
    };

    styles[`.${blockId} .premium-title-icon:not(.icon-type-fe):hover svg *`] = {
        color: iconHoverColor,
        fill: iconHoverColor,
    };

    styles[`.${blockId} .premium-title-svg-class:hover svg *`] = {
        color: iconHoverColor,
        fill: iconHoverColor,
    };

    styles[`.${blockId} .premium-lottie-animation:hover svg`] = {
        ...getBackgroundCss(iconHoverBG, deviceType),
        "border-color": borderHoverColor,
    };

    styles[`.${blockId} .premium-title-icon`] = {
        color: iconColor,
        fill: iconColor,
        ...getBackgroundCss(iconBG, deviceType),
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[`.${blockId} .premium-title-icon svg`] = {
        width: `${handleResponsiveSingleValue(deviceType, iconSize)}!important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            iconSize
        )}!important`,
    };

    styles[`.${blockId} .premium-title-icon:not(.icon-type-fe) svg`] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[`.${blockId} .premium-title-header img`] = {
        width: `${handleResponsiveSingleValue(deviceType, imgWidth)}!important`,
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[`.${blockId} .premium-lottie-animation svg`] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            imgWidth
        )} !important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            imgWidth
        )} !important`,
        ...getBackgroundCss(iconBG, deviceType),
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[`.${blockId} .premium-title-svg-class svg`] = {
        color: iconColor,
        fill: iconColor,
        width: `${handleResponsiveSingleValue(
            deviceType,
            iconSize
        )} !important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            iconSize
        )} !important`,
        ...getBackgroundCss(iconBG, deviceType),
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[`.${blockId} .premium-title-icon:not(.icon-type-fe) svg *`] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[`.${blockId} .premium-title-svg-class svg *`] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[`.${blockId} .premium-title-bg-text:before`] = {
        content: `${BackText}`,
        width: `${textWidth}`,
        color: `${textStyles[0].textBackColor}`,
        ...getTypoCss(textTypography, deviceType),
        "mix-blend-mode": `${blend} !important`,
        ...getShadowCss(textBackshadow, "text-shadow"),
        "z-index": `${zIndex} !important`,
        top: `${handleResponsiveSingleValue(
            deviceType,
            verticalText
        )} !important`,
        left: `${handleResponsiveSingleValue(
            deviceType,
            horizontalText
        )} !important`,
        transform: `rotate(${handleResponsiveSingleValue(
            deviceType,
            rotateText
        )}) !important`,
        "-webkit-text-stroke-color": `${strokeStyles[0].strokeColor} !important`,
        "-webkit-text-stroke-width": `${handleResponsiveSingleValue(
            deviceType,
            strokeFull
        )} !important`,
    };

    styles[`.${blockId} .premium-title-style7-stripe-span`] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            stripeWidth
        )}!important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            stripeHeight
        )}!important`,
        "background-color": `${titleStyles[0].stripeColor}!important`,
    };

    styles[`.${blockId} .premium-title-style7-stripe__wrap`] = {
        "margin-top": `${handleResponsiveSingleValue(
            deviceType,
            stripeTopSpacing
        )}`,
        "margin-bottom": `${handleResponsiveSingleValue(
            deviceType,
            stripeBottomSpacing
        )}`,
        "justify-content": `${getAlignCss(stripeAlign, deviceType)}`,
    };

    styles[
        `.${blockId} .premium-title-container:not(.style8) .premium-title-header .premium-title-text-title:not(.premium-headinga-true)`
    ] = {
        ...getBackgroundCss(clipBackground, deviceType),
    };

    styles[
        `.${blockId} .premium-title-container .premium-title-header .premium-headingc-true.premium-headings-true`
    ] = {
        "-webkit-text-stroke-color": `${titleStyles?.[0]?.strokeColor}`,
        "-webkit-text-fill-color": `${titleStyles?.[0]?.strokeFill}`,
    };

    styles[
        `.${blockId} .premium-title-container-noise-true .premium-title-text-title:before`
    ] = {
        "text-shadow": `1px 0 ${noiseColor1}`,
    };

    styles[
        `.${blockId} .premium-title-container-noise-true .premium-title-text-title:after`
    ] = {
        "text-shadow": `-1px 0 ${noiseColor2}`,
    };

    return generateCss(styles);
}

export default LoadStyles;
