/**
 * Internal dependencies
 */
import {
    handleResponsiveSingleValue,
    generateCss,
    getTypoCss,
} from "@pbg/helpers";

function LoadStyles(attributes, deviceType) {
    const {
        blockId,
        color,
        typography,
        position,
        vOffset,
        hOffset,
        backgroundColor,
        textWidth,
        badgeSize,
        badgeCircleSize,
    } = attributes;

    const styles = {};

    styles[`.${blockId} .premium-badge-wrap span`] = {
        ...getTypoCss(typography, deviceType),
        color: color,
    };

    styles[`.${blockId}.premium-badge-triangle .premium-badge-wrap span`] = {
        width: handleResponsiveSingleValue(deviceType, textWidth),
    };

    styles[
        `.${blockId}.premium-badge-triangle .premium-badge-wrap span, .${blockId}.premium-badge-circle`
    ] = {
        top: `${handleResponsiveSingleValue(deviceType, vOffset)} !important`,
        ...(position === "left"
            ? {
                  left: `${handleResponsiveSingleValue(
                      deviceType,
                      hOffset,
                  )} !important`,
              }
            : {
                  right: `${handleResponsiveSingleValue(
                      deviceType,
                      hOffset,
                  )} !important`,
              }),
    };

    styles[`.${blockId}.premium-badge-flag`] = {
        top: `${handleResponsiveSingleValue(deviceType, vOffset)} !important`,
    };

    styles[`.${blockId}.premium-badge-triangle .premium-badge-wrap`] = {
        "border-right-width": `${handleResponsiveSingleValue(
            deviceType,
            badgeSize,
        )} !important`,
        ...(position === "left"
            ? {
                  "border-top-width": `${handleResponsiveSingleValue(
                      deviceType,
                      badgeSize,
                  )} !important`,
              }
            : {
                  "border-bottom-width": `${handleResponsiveSingleValue(
                      deviceType,
                      badgeSize,
                  )} !important`,
              }),
    };

    styles[`.${blockId}.premium-badge-circle .premium-badge-wrap`] = {
        "min-width": `${handleResponsiveSingleValue(
            deviceType,
            badgeCircleSize,
        )} !important`,
        "min-height": `${handleResponsiveSingleValue(
            deviceType,
            badgeCircleSize,
        )} !important`,
        "line-height": `${handleResponsiveSingleValue(
            deviceType,
            badgeCircleSize,
        )} !important`,
        "background-color": backgroundColor,
    };

    styles[
        `.${blockId}.premium-badge-stripe .premium-badge-wrap, .${blockId}.premium-badge-flag .premium-badge-wrap`
    ] = {
        "background-color": backgroundColor,
    };

    styles[
        `.${blockId}.premium-badge-flag.premium-badge-right .premium-badge-wrap:before`
    ] = {
        "border-left-color": backgroundColor,
    };

    styles[
        `.${blockId}.premium-badge-flag.premium-badge-left .premium-badge-wrap:before`
    ] = {
        "border-right-color": backgroundColor,
    };

    return generateCss(styles);
}

export default LoadStyles;
