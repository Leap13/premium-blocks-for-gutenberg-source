/**
 * Internal dependencies
 */
import {
    generateCss,
    handleResponsiveSingleValue,
    getPaddingCss,
    getBorderCss,
    getTypoCss,
    getShadowCss,
} from "@pbg/helpers";

const LoadStyles = (attributes, deviceType) => {
    const {
        blockId,
        titleStyles,
        titleHoverColor,
        titleHoverBack,
        titleActiveColor,
        titleActiveBack,
        arrowStyles,
        arrowHoverColor,
        arrowHoverBack,
        arrowActiveColor,
        arrowActiveBack,
        descStyles,
        textShadow,
        titleTextShadow,
        titleBorder,
        titlePadding,
        titleMargin,
        descPadding,
        descBorder,
        titleTypography,
        descTypography,
        descAlign,
    } = attributes;

    const styles = {};

    // Title wrap styles
    styles[`.${blockId} .premium-accordion__title_wrap`] = {
        "background-color": titleStyles?.[0]?.titleBack,
        ...getPaddingCss(titlePadding, deviceType),
        ...getBorderCss(titleBorder, deviceType),
    };

    // Title text styles - Normal
    styles[
        `.${blockId} .premium-accordion__title_wrap .premium-accordion__title_text`
    ] = {
        color: titleStyles?.[0]?.titleColor,
        ...getTypoCss(titleTypography, deviceType),
        ...getShadowCss(titleTextShadow, "text-shadow"),
    };

    // Title text styles - Hover
    styles[
        `.${blockId} .premium-accordion__title_wrap:hover .premium-accordion__title_text`
    ] = {
        color: titleHoverColor,
    };

    styles[`.${blockId} .premium-accordion__title_wrap:hover`] = {
        "background-color": titleHoverBack,
    };

    // Title text styles - Active
    styles[
        `.${blockId} .is-active .premium-accordion__title_wrap .premium-accordion__title_text`
    ] = {
        color: titleActiveColor,
    };

    styles[`.${blockId} .is-active .premium-accordion__title_wrap`] = {
        "background-color": titleActiveBack,
    };

    // Content wrap margin
    styles[`.${blockId} .premium-accordion__content_wrap:not(:last-child)`] = {
        "margin-bottom": `${handleResponsiveSingleValue(
            deviceType,
            titleMargin,
        )} !important`,
    };

    // Icon wrap styles
    styles[
        `.${blockId} .premium-accordion__title_wrap .premium-accordion__icon_wrap`
    ] = {
        fill: arrowStyles?.[0]?.arrowColor,
        "background-color": arrowStyles?.[0]?.arrowBack,
        padding: `${arrowStyles?.[0]?.arrowPadding}px`,
        "border-radius": `${arrowStyles?.[0]?.arrowRadius}px`,
    };

    // Icon styles - Normal
    styles[
        `.${blockId} .premium-accordion__title_wrap .premium-accordion__icon_wrap svg.premium-accordion__icon`
    ] = {
        width: `${arrowStyles?.[0]?.arrowSize}px`,
        height: `${arrowStyles?.[0]?.arrowSize}px`,
    };

    // Icon styles - Hover
    styles[
        `.${blockId} .premium-accordion__title_wrap:hover .premium-accordion__icon_wrap`
    ] = {
        fill: arrowHoverColor,
        "background-color": arrowHoverBack,
    };

    // Icon styles - Active
    styles[
        `.${blockId} .is-active .premium-accordion__title_wrap .premium-accordion__icon_wrap`
    ] = {
        fill: arrowActiveColor,
        "background-color": arrowActiveBack,
    };

    // Description wrap styles
    styles[`.${blockId} .premium-accordion__desc_wrap`] = {
        "text-align": handleResponsiveSingleValue(deviceType, descAlign),
        "background-color": descStyles?.[0]?.descBack,
        ...getPaddingCss(descPadding, deviceType),
        ...getBorderCss(descBorder, deviceType),
        ...getShadowCss(textShadow, "text-shadow"),
    };

    // Description text styles
    styles[
        `.${blockId} .premium-accordion__desc_wrap .premium-accordion__desc`
    ] = {
        color: descStyles?.[0]?.descColor,
        ...getTypoCss(descTypography, deviceType),
        ...getShadowCss(textShadow, "text-shadow"),
    };

    return generateCss(styles);
};

export default LoadStyles;
