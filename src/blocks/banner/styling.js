/**
 * Internal dependencies
 */
import {
    generateCss,
    getBorderCss,
    getPaddingCss,
    getMarginCss,
    getTypoCss,
    getShadowCss,
    handleResponsiveSingleValue,
    getFiltersCss,
} from "@pbg/helpers";

const LoadStyles = (attributes, deviceType) => {
    const {
        blockId,
        sepSize,
        sepColor,
        background,
        hoverBackground,
        contentAlign,
        titleTypography,
        titleMargin,
        descTypography,
        titleTextShadow,
        descTextShadow,
        descMargin,
        containerShadow,
        border,
        padding,
        titleStyles,
        descStyles,
        filter,
        customHeight,
        height,
        effect,
        width,
    } = attributes;

    const styles = {};

    // Separator color for effect3
    styles[`.${blockId}`] = {
        "--pbg-banner-sep-size": `${sepSize}px`,
        "--pbg-banner-sep-color": sepColor,
    };

    // Banner wrapper
    styles[`.${blockId} .premium-banner`] = {
        ...getPaddingCss(padding, deviceType),
    };

    // Banner inner container
    styles[`.${blockId} .premium-banner__inner`] = {
        ...getBorderCss(border, deviceType),
        ...getShadowCss(containerShadow, "box-shadow"),
    };

    // Background overlay
    styles[`.${blockId} .premium-banner__inner .premium-banner__bg-overlay`] = {
        "background-color": background,
    };

    // Hover background overlay
    styles[
        `.${blockId} .premium-banner__inner:hover .premium-banner__bg-overlay`
    ] = {
        "background-color": hoverBackground,
    };

    styles[`.${blockId} .premium-banner__img_wrap .premium-banner__img`] = {
        ...getFiltersCss(filter),
        width: `${handleResponsiveSingleValue(deviceType, width)} !important`,
        ...(height === "custom"
            ? {
                height: handleResponsiveSingleValue(deviceType, customHeight),
            }
            : {}),
    };

    styles[`.${blockId} .premium-banner__inner .premium-banner__content`] = {
        "background-color":
            effect === "effect2"
                ? `${titleStyles?.[0]?.titleBack} !important`
                : "transparent !important",
    };

    // Title wrapper
    styles[`.${blockId} .premium-banner__title_wrap`] = {
        "text-align": handleResponsiveSingleValue(deviceType, contentAlign),
    };

    // Title typography and color
    styles[`.${blockId} .premium-banner__title_wrap .premium-banner__title`] = {
        color: titleStyles?.[0]?.titleColor,
        ...getTypoCss(titleTypography, deviceType),
        ...getShadowCss(titleTextShadow, "text-shadow"),
        ...getMarginCss(titleMargin, deviceType),
    };

    // Description wrapper
    styles[`.${blockId} .premium-banner__desc_wrap`] = {
        "text-align": handleResponsiveSingleValue(deviceType, contentAlign),
    };

    // Description typography and color
    styles[`.${blockId} .premium-banner__desc_wrap .premium-banner__desc`] = {
        color: descStyles?.[0]?.descColor,
        ...getTypoCss(descTypography, deviceType),
        ...getShadowCss(descTextShadow, "text-shadow"),
        ...getMarginCss(descMargin, deviceType),
    };

    return generateCss(styles);
};

export default LoadStyles;
