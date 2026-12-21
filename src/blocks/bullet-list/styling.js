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
    getAlignCss,
    getTypoCss,
} from "@pbg/helpers";

function loadStyles(attributes, deviceType) {
    const {
        blockId,
        iconPosition,
        align,
        bulletAlign,
        iconBorder,
        generalmargin,
        itemBorder,
        itemHoverBorderColor,
        itempadding,
        itemmargin,
        iconMargin,
        titlemargin,
        generalpadding,
        iconPadding,
        titleStyles,
        generalStyles,
        generalBorder,
        dividerStyle,
        dividerStyles,
        titlesTextShadow,
        boxShadow,
        hoverBoxShadow,
        iconSize,
        dividerWidth,
        dividerHeight,
        titleTypography,
        borderHoverColor,
        iconBG,
        iconColor,
        iconHoverBG,
        iconHoverColor,
        descriptionStyles,
        descriptionTypography,
        descriptionMargin,
    } = attributes;

    const styles = {};

    // General styles
    styles[`.${blockId}`] = {
        "text-align": handleResponsiveSingleValue(deviceType, align),
    };

    styles[`.${blockId} .premium-bullet-list`] = {
        "justify-content": getAlignCss(align, deviceType),
        ...getBorderCss(generalBorder, deviceType),
        ...getPaddingCss(generalpadding, deviceType),
        ...getMarginCss(generalmargin, deviceType),
    };

    styles[`.${blockId} .premium-bullet-list__wrapper`] = {
        "background-color": generalStyles?.[0].generalBackgroundColor,
        "justify-content": getAlignCss(align, deviceType),
        ...getShadowCss(boxShadow, "box-shadow"),
        ...getBorderCss(itemBorder, deviceType),
        ...getPaddingCss(itempadding, deviceType),
        ...getMarginCss(itemmargin, deviceType),
    };

    styles[`.${blockId} .premium-bullet-list__wrapper:hover`] = {
        "background-color": `${generalStyles?.[0]?.generalHoverBackgroundColor} !important`,
        "border-color": itemHoverBorderColor,
        ...getShadowCss(hoverBoxShadow, "box-shadow"),
    };

    styles[`.${blockId} .premium-bullet-list__content-wrap`] = {
        "flex-direction":
            iconPosition === "top"
                ? "column"
                : iconPosition === "after"
                ? "row-reverse"
                : "",
        "justify-content": getAlignCss(align, deviceType),
    };

    styles[`.${blockId} .premium-bullet-list__icon-wrap`] = {
        "align-self": handleResponsiveSingleValue(deviceType, bulletAlign),
    };

    // Icon styles
    styles[
        `.${blockId} .premium-bullet-list__icon-wrap .premium-bullet-list-icon`
    ] = {
        color: iconColor,
        fill: iconColor,
        ...getBackgroundCss(iconBG, deviceType),
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[
        `.${blockId} .premium-bullet-list__icon-wrap .premium-bullet-list-icon svg`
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
        `.${blockId} .premium-bullet-list__icon-wrap .premium-bullet-list-icon:not(.icon-type-fe) svg`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[`.${blockId} .premium-bullet-list__icon-wrap img`] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            iconSize,
        )} !important`,
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };
    styles[
        `.${blockId} .premium-bullet-list__icon-wrap .premium-list-item-svg-class svg`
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
        `.${blockId} .premium-bullet-list__icon-wrap .premium-lottie-animation svg`
    ] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            iconSize,
        )} !important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            iconSize,
        )} !important`,
        ...getBackgroundCss(iconBG, deviceType),
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[
        `.${blockId} .premium-bullet-list__icon-wrap .premium-bullet-list-icon:not(.icon-type-fe) svg *`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[
        `.${blockId} .premium-bullet-list__icon-wrap .premium-list-item-svg-class svg *`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[
        `.${blockId} .premium-bullet-list__wrapper:hover .premium-bullet-list-icon, .${blockId} .premium-bullet-list__wrapper:hover .premium-list-item-svg-class svg`
    ] = {
        color: `${iconHoverColor} !important`,
        fill: `${iconHoverColor} !important`,
        ...getBackgroundCss(iconHoverBG, deviceType),
        "border-color": borderHoverColor,
    };

    styles[
        ` .${blockId} .premium-bullet-list__wrapper:hover .premium-bullet-list-icon:not(.icon-type-fe) svg *`
    ] = {
        color: `${iconHoverColor} !important`,
        fill: `${iconHoverColor} !important`,
    };

    styles[
        ` .${blockId} .premium-bullet-list__wrapper:hover .premium-list-item-svg-class svg *`
    ] = {
        color: `${iconHoverColor} !important`,
        fill: `${iconHoverColor} !important`,
    };

    styles[
        ` .${blockId} .premium-bullet-list__wrapper:hover .premium-lottie-animation svg`
    ] = {
        ...getBackgroundCss(iconHoverBG, deviceType),
        "border-color": borderHoverColor,
    };

    // Title styles
    styles[`.${blockId} .premium-bullet-list__label`] = {
        color: titleStyles?.[0]?.titleColor,
        ...getTypoCss(titleTypography, deviceType),
        ...getShadowCss(titlesTextShadow, "text-shadow"),
        ...getMarginCss(titlemargin, deviceType),
    };

    styles[
        `.${blockId} .premium-bullet-list__wrapper:hover .premium-bullet-list__label`
    ] = {
        color: `${titleStyles?.[0]?.titleHoverColor} !important`,
    };

    // Description styles
    styles[`.${blockId} .premium-bullet-list__description`] = {
        color: descriptionStyles.color,
        ...getTypoCss(descriptionTypography, deviceType),
        ...getMarginCss(descriptionMargin, deviceType),
    };

    styles[
        `.${blockId} .premium-bullet-list__wrapper:hover .premium-bullet-list__description`
    ] = {
        color: `${descriptionStyles.hoverColor} !important`,
    };

    // Divider styles
    styles[
        `.${blockId} .premium-bullet-list-divider-block:not(:last-child)::after`
    ] = {
        "border-top-width": handleResponsiveSingleValue(
            deviceType,
            dividerHeight,
        ),
        "border-top-style": dividerStyle,
        "border-top-color": dividerStyles?.[0]?.dividerColor,
        width: handleResponsiveSingleValue(deviceType, dividerWidth),
    };

    styles[
        `.${blockId} .premium-bullet-list-divider-inline:not(:last-child)::after`
    ] = {
        "border-left-width": handleResponsiveSingleValue(
            deviceType,
            dividerWidth,
        ),
        "border-left-style": dividerStyle,
        "border-left-color": dividerStyles?.[0]?.dividerColor,
        height: handleResponsiveSingleValue(deviceType, dividerHeight),
    };

    return generateCss(styles);
}

export default loadStyles;
