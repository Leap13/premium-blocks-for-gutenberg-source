/**
 * Internal dependencies
 */
import {
    handleResponsiveSingleValue,
    handleResponsiveMultiValue,
    generateCss,
    getPaddingCss,
    getAlignCss,
} from "@pbg/helpers";

function LoadStyles(attributes, deviceType) {
    const { blockId, align, contentPadding, bottomOffset } = attributes;
    const styles = {};

    styles[`.${blockId}`] = {
        ...getPaddingCss(contentPadding, deviceType),
        "text-align": handleResponsiveSingleValue(deviceType, align),
    };
    styles[`.${blockId} .premium-icon-group-horizontal`] = {
        "justify-content": getAlignCss(align, deviceType),
    };
    styles[`.${blockId} .premium-icon-group-vertical`] = {
        "align-items": getAlignCss(align, deviceType),
    };
    styles[`.${blockId} .premium-image-container`] = {
        "justify-content": getAlignCss(align, deviceType),
    };
    styles[`.${blockId} .is-style-style2 .premium-person-overall-container`] = {
        bottom: `${handleResponsiveSingleValue(deviceType, bottomOffset)}`,
    };
    return generateCss(styles);
}

export default LoadStyles;
