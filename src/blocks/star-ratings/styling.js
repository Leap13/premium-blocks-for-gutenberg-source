/**
 * Internal dependencies
 */
import {
    generateCss,
    handleResponsiveSingleValue,
    getTypoCss
} from "@pbg/helpers";

function LoadStyles(attributes, deviceType) {
    const {
        blockId,
        ratePosition,
        rateGap,
        titleGap,
        rateAlign,
        rateColor,
        unmarkedColor,
        rateSize,
        typography,
        textColor,
        showTitle,
    } = attributes;

    // Ensure ratePosition exists and has the current device type
    const currentPosition = ratePosition?.[deviceType];
    
    // Get current rateAlign value for the current device type
    const currentAlign = handleResponsiveSingleValue(deviceType, rateAlign);

    const flexDirection = currentPosition === "top"
        ? "column-reverse" : currentPosition === "bottom"
            ? "column"
            : currentPosition === "left"
                ? "row-reverse"
                : "row";

    const styles = {};

    styles[`.${blockId}`] = {
        "text-align": handleResponsiveSingleValue(deviceType, rateAlign),
    };

    const containerStyles = {
        'flex-direction': flexDirection,
        'gap': `${handleResponsiveSingleValue(
            deviceType,
            titleGap,
        )}`,
    };

    // Only add align-items when alignment is center
    if (currentAlign === "center") {
        containerStyles['align-items'] = 'center';
    }

    styles[`.${blockId} .premium-star-ratings-container`] = containerStyles;

    const iconsStyles = {
        'gap': `${handleResponsiveSingleValue(
            deviceType,
            rateGap,
        )}`
    };

    // Reverse the order of stars when alignment is right
    if (currentAlign === "right") {
        iconsStyles['flex-direction'] = 'row-reverse';
    }

    styles[`.${blockId} .premium-star-ratings-container .premium-star-ratings-icons`] = iconsStyles;

    if (showTitle) {
        styles[`.${blockId} .premium-star-ratings-container .premium-star-ratings-title`] = {
            color: textColor,
            ...getTypoCss(typography, deviceType),
        };
    }

    styles[`.${blockId} .premium-star-ratings-container .premium-star-ratings-icons .premium-star-ratings-filled, .${blockId} .premium-star-ratings-container .premium-star-ratings-icons .premium-star-ratings-filled svg *`] = {
        color: `${rateColor} !important`,
        fill: `${rateColor} !important`,
    };

    styles[`.${blockId} .premium-star-ratings-container .premium-star-ratings-icons .premium-star-ratings-empty, .${blockId} .premium-star-ratings-container .premium-star-ratings-icons .premium-star-ratings-empty svg *`] = {
        color: `${unmarkedColor} !important`,
        fill: `${unmarkedColor} !important`,
    };

    styles[`.${blockId} .premium-star-ratings-container .premium-star-ratings-icons .premium-icon-star-ratings, .${blockId} .premium-star-ratings-container .premium-star-ratings-icons svg`] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            rateSize,
        )} !important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            rateSize,
        )} !important`,
    };

    return generateCss(styles);
}

export default LoadStyles;