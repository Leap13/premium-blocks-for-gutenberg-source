/**
 * Internal dependencies
 */
import {
    generateCss,
    handleResponsiveSingleValue,
    getPaddingCss,
    getBorderCss,
    getFiltersCss,
} from "@pbg/helpers";

/**
 * Load styles for Lottie block
 *
 * @param {Object} attributes Block attributes
 * @param {string} deviceType Current device type
 * @return {string} Generated CSS
 */
const LoadStyles = (attributes, deviceType) => {
    const {
        blockId,
        lottieAlign,
        size,
        lottieStyles,
        border,
        padding,
        rotate,
        filter,
        filterHover,
    } = attributes;

    const styles = {};

    styles[`.${blockId}`] = {
        "text-align": `${handleResponsiveSingleValue(deviceType, lottieAlign)}`,
    };

    styles[`.${blockId} .premium-lottie-animation`] = {
        "background-color": `${lottieStyles?.[0]?.backColor}`,
        ...getFiltersCss(filter),
        ...getBorderCss(border, deviceType),
        ...getPaddingCss(padding, deviceType),
        transform: `rotate(${rotate}deg) !important`,
        width: `${handleResponsiveSingleValue(deviceType, size)} !important`,
        height: `${handleResponsiveSingleValue(deviceType, size)} !important`,
    };

    styles[`.${blockId} .premium-lottie-animation:hover`] = {
        "background-color": `${lottieStyles?.[0]?.backHColor}`,
        ...getFiltersCss(filterHover),
    };

    styles[`.${blockId} .premium-lottie-animation svg`] = {};

    return generateCss(styles);
};

export default LoadStyles;
