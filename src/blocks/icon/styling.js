/**
 * Internal dependencies
 */
import {
    generateCss,
    handleResponsiveSingleValue,
    getBackgroundCss,
    getShadowCss,
    getBorderCss,
    getMarginCss,
    getPaddingCss,
} from "@pbg/helpers";

function LoadStyles(attributes, deviceType) {
    const {
        blockId,
        iconAlign,
        iconSize,
        iconPadding,
        iconMargin,
        wrapPadding,
        wrapMargin,
        containerBorder,
        iconBorder,
        containerBackground,
        containerShadow,
        borderHoverColor,
        imgWidth,
        iconBG,
        iconColor,
        iconHoverBG,
        iconHoverColor,
    } = attributes;

    const styles = {};

    styles[`.${blockId} .premium-icon-container`] = {
        ...getBackgroundCss(containerBackground, deviceType),
        ...getShadowCss(containerShadow, "box-shadow"),
        ...getBorderCss(containerBorder, deviceType),
        ...getPaddingCss(wrapPadding, deviceType),
        ...getMarginCss(wrapMargin, deviceType),
        "text-align": handleResponsiveSingleValue(deviceType, iconAlign),
    };

    styles[
        `.${blockId} .premium-icon-container .premium-icon-content .premium-icon-type`
    ] = {
        color: iconColor,
        fill: iconColor,
        ...getBackgroundCss(iconBG, deviceType),
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[
        `.${blockId} .premium-icon-container .premium-icon-content .premium-icon-type svg`
    ] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            iconSize,
        )} !important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            iconSize,
        )} !important`,
    };

    styles[
        `.${blockId} .premium-icon-container .premium-icon-content .premium-icon-type:not(.icon-type-fe) svg`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[` .${blockId} .premium-icon-container img`] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            imgWidth,
        )} !important`,
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[
        ` .${blockId} .premium-icon-container .premium-icon-content .premium-lottie-animation svg`
    ] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            imgWidth,
        )} !important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            imgWidth,
        )} !important`,
        ...getBackgroundCss(iconBG, deviceType),
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[
        ` .${blockId} .premium-icon-container .premium-icon-content .premium-icon-svg-class svg`
    ] = {
        width: `${handleResponsiveSingleValue(deviceType, iconSize)}!important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            iconSize,
        )} !important`,
        color: iconColor,
        fill: iconColor,
        ...getBackgroundCss(iconBG, deviceType),
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[
        ` .${blockId} .premium-icon-container .premium-icon-content .premium-icon-type:not(.icon-type-fe) svg *`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[
        ` .${blockId} .premium-icon-container .premium-icon-content .premium-icon-svg-class svg *`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[
        ` .${blockId} .premium-icon-container .premium-icon-content .premium-icon-type:hover, .${blockId} .premium-icon-container .premium-icon-content .premium-icon-svg-class:hover svg`
    ] = {
        color: iconHoverColor,
        fill: iconHoverColor,
        ...getBackgroundCss(iconHoverBG, deviceType),
        "border-color": borderHoverColor,
    };

    styles[
        ` .${blockId} .premium-icon-container .premium-icon-content .premium-icon-type:not(.icon-type-fe):hover svg *`
    ] = {
        color: iconHoverColor,
        fill: iconHoverColor,
    };

    styles[
        ` .${blockId} .premium-icon-container .premium-icon-content .premium-icon-svg-class:hover svg *`
    ] = {
        color: iconHoverColor,
        fill: iconHoverColor,
    };

    styles[
        ` .${blockId} .premium-icon-container .premium-icon-content .premium-lottie-animation:hover svg`
    ] = {
        ...getBackgroundCss(iconHoverBG, deviceType),
        "border-color": borderHoverColor,
    };

    return generateCss(styles);
}

export default LoadStyles;
