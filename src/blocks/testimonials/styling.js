/**
 * Internal dependencies
 */
import {
    generateCss,
    handleResponsiveSingleValue,
    handleResponsiveMultiValue,
    getPaddingCss,
    getBackgroundCss,
    getAlignCss,
    getShadowCss,
    getBorderCss,
} from "@pbg/helpers";

function loadStyles(attributes, deviceType) {
    const {
        blockId,
        align,
        topPosition,
        bottomPosition,
        background,
        padding,
        boxShadow,
        quotSize,
        quoteStyles,
        containerBorder,
    } = attributes;

    const styles = {};

    styles[`.${blockId}`] = {
        "text-align": handleResponsiveSingleValue(deviceType, align),
        ...getBackgroundCss(background, deviceType),
        ...getPaddingCss(padding, deviceType),
        ...getShadowCss(boxShadow, "box-shadow"),
        ...getBorderCss(containerBorder, deviceType),
    };
    styles[
        ` .${blockId} .premium-testimonial__upper svg, .${blockId} .premium-testimonial__lower svg`
    ] = {
        width: handleResponsiveSingleValue(deviceType, quotSize),
        fill: quoteStyles?.[0]?.quotColor,
        opacity: `${quoteStyles?.[0]?.quotOpacity / 100}`,
    };
    styles[` .${blockId} .premium-testimonial__upper`] = {
        top: handleResponsiveMultiValue(deviceType, topPosition, "top"),
        left: handleResponsiveMultiValue(deviceType, topPosition, "left"),
    };
    styles[` .${blockId} .premium-testimonial__lower`] = {
        right: handleResponsiveMultiValue(deviceType, bottomPosition, "right"),
        bottom: handleResponsiveMultiValue(
            deviceType,
            bottomPosition,
            "bottom"
        ),
    };
    styles[` .${blockId} .premium-image-container`] = {
        "justify-content": getAlignCss(align, deviceType),
    };
    styles[` .${blockId} .premium-text-wrap`] = {
        "text-align": handleResponsiveSingleValue(deviceType, align),
    };
    styles[` .${blockId} .premium-icon-container`] = {
        "text-align": handleResponsiveSingleValue(deviceType, align),
    };

    return generateCss(styles);
}

export default loadStyles;
