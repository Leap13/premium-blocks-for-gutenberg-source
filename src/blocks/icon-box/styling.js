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
} from "@pbg/helpers";

function LoadStyles(attributes, deviceType) {
    const {
        blockId,
        containerPadding,
        containerMargin,
        containerBorder,
        containerBackground,
        containerHoverBackground,
        containerShadow,
        containerHoverShadow,
        align,
        iconRange,
        iconHorRange,
        containerHoverBorder,
        verticalAlign,
        variation,
    } = attributes;

    const styles = {};
    styles[`.${blockId} .premium-icon-box-content`] = {
        ...getBackgroundCss(containerBackground, deviceType),
        ...getBorderCss(containerBorder, deviceType),
        ...getShadowCss(containerShadow, "box-shadow"),
        ...getPaddingCss(containerPadding, deviceType),
        ...getMarginCss(containerMargin, deviceType),
        "text-align": handleResponsiveSingleValue(deviceType, align),
    };
    styles[`.${blockId} .premium-icon-box-content:hover`] = {
        ...getBackgroundCss(containerHoverBackground, deviceType),
        ...getBorderCss(containerHoverBorder, deviceType),
        ...getShadowCss(containerHoverShadow, "box-shadow"),
    };

    styles[`.${blockId} .premium-icon-container`] = {
        "text-align": handleResponsiveSingleValue(deviceType, align),
    };

    styles[
        `.${blockId} .premium-icon-box-content .premium-button-group .premium-button-group_wrap .block-editor-block-list__layout`
    ] = {
        "justify-content": getAlignCss(align, deviceType),
    };

    styles[`.${blockId} .is-style-var1-icon`] = {
        left: `${iconRange}% !important`,
    };

    styles[`.${blockId} .is-style-horizontal1-icon`] = {
        top: `${iconHorRange}% !important`,
    };

    if (variation.name == "horizontal") {
        styles[`.${blockId} .premium-icon-box-content`] = {
            ...styles[`.${blockId} .premium-icon-box-content`],
            "align-items": handleResponsiveSingleValue(
                deviceType,
                verticalAlign,
            ),
        };
    }

    return generateCss(styles);
}

export default LoadStyles;
