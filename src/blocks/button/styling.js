/**
 * Internal dependencies
 */
import {
    generateCss,
    handleResponsiveSingleValue,
    getBackgroundCss,
    getBorderCss,
    getShadowCss,
    getPaddingCss,
    getMarginCss,
    getTypoCss,
} from "@pbg/helpers";

function LoadStyles(attributes, deviceType) {
    const {
        border,
        margin,
        padding,
        btnStyles,
        typography,
        textShadow,
        boxShadow,
        boxShadowHover,
        blockId,
        iconSize,
        iconMargin,
        iconColor,
        iconHoverColor,
        backgroundOptions,
        iconBG,
        iconBorder,
        iconHoverBG,
        iconPadding,
        borderHoverColor,
        imgWidth,
        btnWidth,
        backgroundHoverOptions,
    } = attributes;

    const styles = {};

    /**
     * The !important declarations are necessary to override theme-specific styles that might interfere with the button positioning.
     * This ensures compatibility with the GeneratePress theme
     */
    styles[`.${blockId}`] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            btnWidth,
        )} !important`,
        ...getMarginCss(margin, deviceType, "!important"),
    };

    styles[
        `.${blockId}.premium-button__wrap .premium-button.wp-block-button__link`
    ] = {
        ...getBackgroundCss(backgroundOptions, deviceType),
        ...getBorderCss(border, deviceType),
        ...getShadowCss(boxShadow, "box-shadow"),
        ...getPaddingCss(padding, deviceType),
    };

    styles[`.${blockId}.premium-button__wrap .premium-button:hover`] = {
        ...getBackgroundCss(backgroundHoverOptions, deviceType),
        ...getShadowCss(boxShadowHover, "box-shadow"),
        "border-color": `${btnStyles[0].borderHoverColor}!important`,
        color: `${btnStyles[0].textHoverColor}!important`,
    };

    styles[
        `.${blockId}.premium-button__slide .premium-button::before, .${blockId}.premium-button__shutter .premium-button::before, .${blockId}.premium-button__radial .premium-button::before`
    ] = {
        ...getBackgroundCss(backgroundHoverOptions, deviceType),
    };

    styles[
        `.${blockId}.premium-button__wrap .premium-button .premium-button-text-edit`
    ] = {
        ...getTypoCss(typography, deviceType),
        ...getShadowCss(textShadow, "text-shadow"),
    };

    styles[`.${blockId} .premium-button .premium-button-icon`] = {
        color: iconColor,
        fill: iconColor,
        ...getBackgroundCss(iconBG, deviceType),
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[`.${blockId} .premium-button .premium-button-icon svg`] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            iconSize,
        )} !important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            iconSize,
        )} !important`,
    };

    styles[`.${blockId} .premium-button-icon:not(.icon-type-fe) svg`] = {
        color: iconColor ? iconColor : btnStyles[0].textColor,
        fill: `${iconColor ? iconColor : btnStyles[0].textColor}`,
    };

    styles[`.${blockId} .premium-button img`] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            imgWidth,
        )} !important`,
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[`.${blockId} .premium-button .premium-lottie-animation svg`] = {
        width: `${handleResponsiveSingleValue(deviceType, imgWidth)}!important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            imgWidth,
        )}!important`,
        ...getBackgroundCss(iconBG, deviceType),
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[`.${blockId} .premium-button .premium-button-svg-class svg`] = {
        width: `${handleResponsiveSingleValue(deviceType, iconSize)}!important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            iconSize,
        )}!important`,
        color: `${iconColor ? iconColor : btnStyles[0].textColor}`,
        fill: `${iconColor ? iconColor : btnStyles[0].textColor}`,
        ...getBackgroundCss(iconBG, deviceType),
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[
        `.${blockId} .premium-button .premium-button-icon:not(.icon-type-fe) svg *`
    ] = {
        color: `${iconColor ? iconColor : btnStyles[0].textColor}`,
        fill: `${iconColor ? iconColor : btnStyles[0].textColor}`,
    };

    styles[`.${blockId} .premium-button .premium-button-svg-class svg *`] = {
        color: `${iconColor ? iconColor : btnStyles[0].textColor}`,
        fill: `${iconColor ? iconColor : btnStyles[0].textColor}`,
    };

    styles[
        `.${blockId}.premium-button__wrap .premium-button:hover .premium-button-icon , .${blockId}.premium-button__wrap .premium-button:hover .premium-button-svg-class svg `
    ] = {
        color: iconHoverColor,
        fill: iconHoverColor,
        ...getBackgroundCss(iconHoverBG, deviceType),
        "border-color": borderHoverColor,
    };

    styles[
        `.${blockId}.premium-button__wrap .premium-button:hover .premium-lottie-animation svg`
    ] = {
        ...getBackgroundCss(iconHoverBG, deviceType),
        "border-color": borderHoverColor,
    };

    styles[
        `.${blockId}.premium-button__wrap .premium-button:hover .premium-button-icon:not(.icon-type-fe) svg *`
    ] = {
        color: iconHoverColor,
        fill: iconHoverColor,
    };

    styles[
        `.${blockId}.premium-button__wrap .premium-button:hover .premium-button-svg-class svg *`
    ] = {
        color: iconHoverColor,
        fill: iconHoverColor,
    };

    return generateCss(styles);
}

export default LoadStyles;
