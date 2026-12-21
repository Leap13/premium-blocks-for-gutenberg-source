/**
 * Internal dependencies
 */
import {
    generateCss,
    handleResponsiveSingleValue,
    getBackgroundCss,
    getBorderCss,
    getMarginCss,
    getPaddingCss,
    getFiltersCss,
} from "@pbg/helpers";

const LoadStyles = (attributes, deviceType) => {
    const {
        blockId,
        iconAlign,
        imgFilter,
        imgFilterHover,
        iconStyles,
        iconBorder,
        iconPadding,
        iconMargin,
        imgWidth,
        imgHeight,
        iconBG,
        iconColor,
        iconHoverBG,
        iconHoverColor,
        borderHoverColor,
        gutter,
        iconTypeSelect,
    } = attributes;

    const styles = {};

    // Container
    styles[`.${blockId}`] = {
        "text-align": handleResponsiveSingleValue(deviceType, iconAlign),
    };

    styles[`.${blockId} .premium-image-separator-container`] = {
        "text-align": handleResponsiveSingleValue(deviceType, iconAlign),
        transform: `translateY(${gutter}%)`,
        ...(iconTypeSelect === "img"
            ? {
                  ...getFiltersCss(imgFilter),
              }
            : {}),
    };

    if (iconTypeSelect === "img") {
        styles[`.${blockId} .premium-image-separator-container:hover`] = {
            ...getFiltersCss(imgFilterHover),
        };
    }

    styles[
        `.${blockId} .premium-image-separator-container .premium-image-separator-icon`
    ] = {
        color: iconColor,
        fill: iconColor,
        ...getBackgroundCss(iconBG, deviceType),
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
        ...(iconStyles?.[0]?.advancedBorder
            ? {
                  "border-radius": `${iconStyles?.[0]?.advancedBorderValue} !important`,
              }
            : {}),
    };

    styles[
        `.${blockId} .premium-image-separator-container .premium-image-separator-icon svg`
    ] = {
        width: `${handleResponsiveSingleValue(deviceType, imgWidth)} !important`,
        height: `${handleResponsiveSingleValue(deviceType, imgWidth)} !important`,
    };

    styles[
        `.${blockId} .premium-image-separator-container .premium-image-separator-icon:not(.icon-type-fe) svg`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    // Image styles
    styles[`.${blockId} .premium-image-separator-container img`] = {
        width: `${handleResponsiveSingleValue(deviceType, imgWidth)} !important`,
        height: `${handleResponsiveSingleValue(deviceType, imgHeight)} !important`,
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
        ...(iconStyles?.[0]?.advancedBorder
            ? {
                  "border-radius": `${iconStyles?.[0]?.advancedBorderValue} !important`,
              }
            : {}),
        "mask-size": attributes.maskSize,
        "mask-position": attributes.maskPosition,
        "mask-image": attributes.imgMaskURL
            ? `url("${attributes.imgMaskURL}")`
            : undefined,
        "-webkit-mask-image": attributes.imgMaskURL
            ? `url("${attributes.imgMaskURL}")`
            : undefined,
        "-webkit-mask-size": attributes.maskSize,
        "-webkit-mask-position": attributes.maskPosition,
        "object-fit": attributes.imgFit,
    };

    // Lottie styles
    styles[
        `.${blockId} .premium-image-separator-container .premium-lottie-animation svg`
    ] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            imgWidth,
        )} !important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            imgWidth,
        )} !important`,
        ...getBackgroundCss(iconBG, deviceType),
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
        ...(iconStyles?.[0]?.advancedBorder
            ? {
                  "border-radius": `${iconStyles?.[0]?.advancedBorderValue} !important`,
              }
            : {}),
    };

    styles[
        `.${blockId} .premium-image-separator-container .premium-image-separator-svg-class svg`
    ] = {
        width: `${handleResponsiveSingleValue(deviceType, imgWidth)} !important`,
        height: `${handleResponsiveSingleValue(deviceType, imgWidth)} !important`,
        color: iconColor,
        fill: iconColor,
        ...getBackgroundCss(iconBG, deviceType),
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
        ...(iconStyles?.[0]?.advancedBorder
            ? {
                  "border-radius": `${iconStyles?.[0]?.advancedBorderValue} !important`,
              }
            : {}),
    };

    styles[
        `.${blockId} .premium-image-separator-container .premium-image-separator-icon:not(.icon-type-fe) svg *`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[
        `.${blockId} .premium-image-separator-container .premium-image-separator-svg-class svg *`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[
        `.${blockId} .premium-image-separator-container .premium-image-separator-icon:hover, .${blockId} .premium-image-separator-container .premium-image-separator-svg-class:hover svg`
    ] = {
        color: iconHoverColor,
        fill: iconHoverColor,
        ...getBackgroundCss(iconHoverBG, deviceType),
        "border-color": borderHoverColor,
    };

    styles[
        `.${blockId} .premium-image-separator-container .premium-image-separator-icon:not(.icon-type-fe):hover svg *`
    ] = {
        color: iconHoverColor,
        fill: iconHoverColor,
    };

    styles[
        `.${blockId} .premium-image-separator-container .premium-image-separator-svg-class:hover svg *`
    ] = {
        color: iconHoverColor,
        fill: iconHoverColor,
    };

    styles[
        `.${blockId} .premium-image-separator-container .premium-lottie-animation:hover svg`
    ] = {
        ...getBackgroundCss(iconHoverBG, deviceType),
        "border-color": borderHoverColor,
    };

    return generateCss(styles);
};

export default LoadStyles;
