/**
 * Internal dependencies
 */
import {
    generateCss,
    handleResponsiveSingleValue,
    getBorderCss,
    getPaddingCss,
    getMarginCss,
    getAlignCss,
} from "@pbg/helpers";

function LoadStyles(attributes, deviceType) {
    const {
        blockId,
        align,
        iconsSize,
        iconsGap,
        groupIconBorder,
        groupIconMargin,
        groupIconPadding,
        groupIconColor,
        groupIconBack,
        groupIconHoverColor,
        groupIconHoverBack,
    } = attributes;

    const styles = {};

    styles[`.${blockId}`] = {
        "text-align": handleResponsiveSingleValue(deviceType, align),
        "align-self": getAlignCss(align, deviceType),
    };

    styles[
        `.${blockId}.wp-block-premium-icon-group .premium-icon-group-horizontal`
    ] = {
        "justify-content": getAlignCss(align, deviceType),
    };

    styles[
        `.${blockId}.wp-block-premium-icon-group .premium-icon-group-vertical`
    ] = {
        "align-items": getAlignCss(align, deviceType),
    };

    styles[
        `.${blockId} .premium-icon-group-container .block-editor-inner-blocks .block-editor-block-list__layout`
    ] = {
        gap: handleResponsiveSingleValue(deviceType, iconsGap),
    };

    styles[`.${blockId} .premium-icon-container .premium-icon-type`] = {
        color: groupIconColor,
        fill: groupIconColor,
        "background-color": groupIconBack,
        ...getBorderCss(groupIconBorder, deviceType),
        ...getPaddingCss(groupIconPadding, deviceType),
        ...getMarginCss(groupIconMargin, deviceType),
    };

    styles[`.${blockId} .premium-icon-container .premium-icon-type svg`] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            iconsSize,
        )} !important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            iconsSize,
        )} !important`,
    };

    styles[
        `.${blockId} .premium-icon-container .premium-icon-type:not(.icon-type-fe) svg`
    ] = {
        color: groupIconColor,
        fill: groupIconColor,
    };

    styles[`.${blockId} .premium-icon-container img`] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            iconsSize,
        )} !important`,
        ...getBorderCss(groupIconBorder, deviceType),
        ...getPaddingCss(groupIconPadding, deviceType),
        ...getMarginCss(groupIconMargin, deviceType),
    };

    styles[
        `.${blockId} .premium-icon-container .premium-lottie-animation svg`
    ] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            iconsSize,
        )} !important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            iconsSize,
        )} !important`,
        "background-color": groupIconBack,
        ...getBorderCss(groupIconBorder, deviceType),
        ...getPaddingCss(groupIconPadding, deviceType),
        ...getMarginCss(groupIconBorder, deviceType),
    };

    styles[`.${blockId} .premium-icon-container .premium-icon-svg-class svg`] =
        {
            width: `${handleResponsiveSingleValue(
                deviceType,
                iconsSize,
            )}!important`,
            height: `${handleResponsiveSingleValue(
                deviceType,
                iconsSize,
            )} !important`,
            color: groupIconColor,
            fill: groupIconColor,
            "background-color": groupIconBack,
            ...getBorderCss(groupIconBorder, deviceType),
            ...getPaddingCss(groupIconPadding, deviceType),
            ...getMarginCss(groupIconMargin, deviceType),
        };

    styles[
        `.${blockId} .premium-icon-container .premium-icon-type:not(.icon-type-fe) svg *`
    ] = {
        color: groupIconColor,
        fill: groupIconColor,
    };

    styles[
        `.${blockId} .premium-icon-container .premium-icon-svg-class svg *`
    ] = {
        color: groupIconColor,
        fill: groupIconColor,
    };

    styles[
        `.${blockId} .premium-icon-container .premium-icon-type:hover, .${blockId} .premium-icon-container .premium-icon-svg-class:hover svg`
    ] = {
        color: groupIconHoverColor,
        fill: groupIconHoverColor,
        "background-color": groupIconHoverBack,
    };

    styles[
        `.${blockId} .premium-icon-container .premium-icon-type:not(.icon-type-fe):hover svg *`
    ] = {
        color: groupIconHoverColor,
        fill: groupIconHoverColor,
    };

    styles[
        `.${blockId} .premium-icon-container .premium-icon-svg-class:hover svg *`
    ] = {
        color: groupIconHoverColor,
        fill: groupIconHoverColor,
    };

    styles[
        `.${blockId} .premium-icon-container .premium-lottie-animation:hover svg`
    ] = {
        "background-color": groupIconHoverBack,
    };

    return generateCss(styles);
}

export default LoadStyles;
