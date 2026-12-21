/**
 * Internal dependencies
 */
import {
    handleResponsiveSingleValue,
    handleResponsiveMultiValue,
    generateCss,
    getBorderCss,
    getMarginCss,
    getPaddingCss,
    getTypoCss,
    getShadowCss,
} from "@pbg/helpers";

const classNames = "premium-maps__wrap";

const LoadStyles = (attributes, deviceType) => {
    const {
        blockId,
        mapMargin,
        mapPadding,
        mapBorder,
        mapBoxShadow,
        titleColor,
        descColor,
        boxAlign,
        titleTypography,
        descriptionTypography,
        titleMargin,
        titlePadding,
        descriptionMargin,
        descriptionPadding,
        height,
    } = attributes;

    const styles = {};

    // Map container wrapper styles
    styles[`.${blockId} .premium-map-container`] = {
        height: `${height}px`,
        ...getShadowCss(mapBoxShadow, "box-shadow"),
        ...getBorderCss(mapBorder, deviceType),
        ...getMarginCss(mapMargin, deviceType),
        ...getPaddingCss(mapPadding, deviceType),
    };

    styles[
        `.${blockId} .premium-map-container > div, .${blockId} .premium-map-container > iframe`
    ] = {
        "border-radius": handleResponsiveMultiValue(
            deviceType,
            mapBorder?.borderRadius,
        ),
    };

    // Title styles
    styles[`.${blockId} .${classNames}__title`] = {
        color: titleColor,
        ...getTypoCss(titleTypography, deviceType),
        ...getMarginCss(titleMargin, deviceType),
        ...getPaddingCss(titlePadding, deviceType),
    };

    // Description styles
    styles[`.${blockId} .${classNames}__desc`] = {
        color: descColor,
        "text-align": handleResponsiveSingleValue(deviceType, boxAlign),
        ...getTypoCss(descriptionTypography, deviceType),
        ...getPaddingCss(descriptionPadding, deviceType),
        ...getMarginCss(descriptionMargin, deviceType),
    };

    return generateCss(styles);
};

export default LoadStyles;
