/**
 * Internal dependencies
 */
import {
    generateCss,
    handleResponsiveSingleValue,
    getBackgroundCss,
    getShadowCss,
    getBorderCss,
    getPaddingCss,
    getMarginCss,
    getTypoCss,
    getAlignCss,
} from "@pbg/helpers";

const LoadStyles = (attributes, deviceType) => {
    const {
        blockId,
        align,
        display,
        labelSpacing,
        containerRadius,
        containerRadiusUnit,
        switchRadius,
        switchRadiusUnit,
        containerShadow,
        switchShadow,
        controllerOneBackground,
        containerborder,
        containerPadding,
        containerMargin,
        containerBackground,
        containerBoxShadow,
        switchSize,
        switcherBackground,
        firstLabelTypography,
        firstLabelborder,
        firstLabelPadding,
        labelStyles,
        firstLabelShadow,
        firstLabelBoxShadow,
        secondLabelTypography,
        secondLabelborder,
        secondLabelPadding,
        secondLabelShadow,
        secondLabelBoxShadow,
        boxBackground,
        boxBoxShadow,
        boxBorder,
        boxPadding,
        switcherPadding,
        switcherMargin,
        firstIconColor,
        secondIconColor,
        controllerTwoBackground,
        switcherTwoBackground,
    } = attributes;

    const styles = {};

    const alignValue = handleResponsiveSingleValue(deviceType, align);

    // Root block alignment
    styles[`.${blockId}`] = {
        "text-align": alignValue,
    };

    // Main container styles
    styles[`.${blockId} .premium-content-switcher`] = {
        ...getBorderCss(containerborder, deviceType),
        ...getPaddingCss(containerPadding, deviceType),
        ...getMarginCss(containerMargin, deviceType),
        ...getBackgroundCss(containerBackground, deviceType),
        ...getShadowCss(containerBoxShadow, "box-shadow"),
        "text-align": alignValue,
    };

    // Toggle container alignment
    const justifyContent = getAlignCss(align, deviceType);
    const alignItems =
        display === "inline" ? "center" : getAlignCss(align, deviceType);

    styles[`.${blockId} .premium-content-switcher-toggle-${display}`] = {
        gap: handleResponsiveSingleValue(deviceType, labelSpacing),
        "text-align": alignValue,
        "justify-content": justifyContent,
        "align-items": alignItems,
    };

    // Switch size
    styles[`.${blockId} .premium-content-switcher-toggle-switch`] = {
        "font-size": `${handleResponsiveSingleValue(deviceType, switchSize)}`,
    };

    // Switcher background and styles
    styles[
        `.${blockId} .premium-content-switcher-toggle-switch-slider, .${blockId} .premium-content-switcher-toggle-wrapper .premium-content-switcher-toggle-btn`
    ] = {
        ...getBackgroundCss(switcherBackground, deviceType),
        ...getShadowCss(switchShadow, "box-shadow"),
        "border-radius": `${switchRadius}${switchRadiusUnit} !important`,
    };

    // Controller background and radius
    styles[
        `.${blockId} .premium-content-switcher-toggle-switch-slider:before, .${blockId} .premium-content-switcher-toggle-wrapper .premium-content-switcher-toggle-btn-active`
    ] = {
        ...getBackgroundCss(controllerOneBackground, deviceType),
        ...getShadowCss(containerShadow, "box-shadow"),
        "border-radius": `${containerRadius}${containerRadiusUnit} !important`,
    };

    styles[
        `.${blockId} .premium-content-switcher-toggle-switch-slider img`
    ] = {
        "border-radius": `${containerRadius}${containerRadiusUnit} !important`,
    };

    styles[
        `.${blockId} .premium-content-switcher-toggle-wrapper .premium-content-switcher-first-label.premium-content-switcher-toggle-btn-active`
    ] = {
        ...getBackgroundCss(controllerOneBackground, deviceType),
    };

    styles[
        `.${blockId} .premium-content-switcher-toggle-wrapper .premium-content-switcher-first-label.premium-content-switcher-toggle-btn-active .premium-content-switcher-${display}-editing`
    ] = {
        color: labelStyles?.firstLabelColor
    };

    styles[
        `.${blockId} .premium-content-switcher-toggle-wrapper .premium-content-switcher-second-label.premium-content-switcher-toggle-btn-active`
    ] = {
        ...getBackgroundCss(controllerTwoBackground, deviceType),
    };

    styles[
        `.${blockId} .premium-content-switcher-toggle-wrapper .premium-content-switcher-second-label.premium-content-switcher-toggle-btn-active .premium-content-switcher-${display}-editing`
    ] = {
        color: labelStyles?.secondLabelColor
    };

    // First label styles
    styles[
        `.${blockId} .premium-content-switcher-toggle-${display} .premium-content-switcher-first-label .premium-content-switcher-${display}-editing`
    ] = {
        margin: "0",
        color: labelStyles?.firstLabelInactiveColor,
        background: labelStyles?.firstLabelBGColor,
        ...getTypoCss(firstLabelTypography, deviceType),
        ...getBorderCss(firstLabelborder, deviceType),
        ...getPaddingCss(firstLabelPadding, deviceType),
        ...getShadowCss(firstLabelShadow, "text-shadow"),
        ...getShadowCss(firstLabelBoxShadow, "box-shadow"),
    };

    styles[
        `.${blockId} .premium-content-switcher-toggle-${display} .premium-content-switcher-first-label.premium-content-switcher-first-label-active .premium-content-switcher-${display}-editing`
    ] = {
        color: labelStyles?.firstLabelColor
    };

    // Second label styles
    styles[
        `.${blockId} .premium-content-switcher-toggle-${display} .premium-content-switcher-second-label .premium-content-switcher-${display}-editing`
    ] = {
        margin: "0",
        color: labelStyles?.secondLabelInactiveColor,
        background: labelStyles?.secondLabelBGColor,
        ...getTypoCss(secondLabelTypography, deviceType),
        ...getBorderCss(secondLabelborder, deviceType),
        ...getPaddingCss(secondLabelPadding, deviceType),
        ...getShadowCss(secondLabelShadow, "text-shadow"),
        ...getShadowCss(secondLabelBoxShadow, "box-shadow"),
    };

    styles[
        `.${blockId} .premium-content-switcher-toggle-${display} .premium-content-switcher-second-label.premium-content-switcher-second-label-active .premium-content-switcher-${display}-editing`
    ] = {
        color: labelStyles?.secondLabelColor
    };

    styles[
        `.${blockId} .premium-content-switcher-toggle-${display} .premium-content-switcher-toggle-wrapper`
    ] = {
        ...getBackgroundCss(boxBackground, deviceType),
        ...getShadowCss(boxBoxShadow, "box-shadow"),
        ...getBorderCss(boxBorder, deviceType),
        ...getPaddingCss(boxPadding, deviceType),
    };

    styles[
        `.${blockId} .premium-content-switcher-toggle-wrapper .premium-content-switcher-toggle-btn`
    ] = {
        ...getPaddingCss(switcherPadding, deviceType),
        ...getMarginCss(switcherMargin, deviceType),
    };

    styles[`.${blockId} .premium-content-switcher-icon-first:not(.premium-lottie-animation) svg, .${blockId} .premium-content-switcher-icon-first:not(.premium-lottie-animation) svg *, .${blockId} .premium-content-switcher-icon-first:not(.icon-type-fe):not(.premium-lottie-animation) svg, .${blockId} .premium-content-switcher-icon-first:not(.icon-type-fe):not(.premium-lottie-animation) svg *`] = {
        color: firstIconColor,
        fill: firstIconColor,
    };

    styles[`.${blockId} .premium-content-switcher-icon-second:not(.premium-lottie-animation) svg, .${blockId} .premium-content-switcher-icon-second:not(.premium-lottie-animation) svg *, .${blockId} .premium-content-switcher-icon-second:not(.icon-type-fe):not(.premium-lottie-animation) svg, .${blockId} .premium-content-switcher-icon-second:not(.icon-type-fe):not(.premium-lottie-animation) svg *`] = {
        color: secondIconColor,
        fill: secondIconColor,
    };

    styles[`.${blockId} .premium-content-switcher-toggle-switch-label input:checked+.premium-content-switcher-toggle-switch-slider::before`] = {
        ...getBackgroundCss(controllerTwoBackground, deviceType),
    };

    styles[
        `.${blockId} .premium-content-switcher-toggle-switch-label input:checked+.premium-content-switcher-toggle-switch-slider`
    ] = {
        ...getBackgroundCss(switcherTwoBackground, deviceType),
    };

    styles[
        `.${blockId} .premium-content-switcher-toggle-wrapper .premium-content-switcher-first-label`
    ] = {
        ...getBackgroundCss(switcherBackground, deviceType),
    };

    styles[
        `.${blockId} .premium-content-switcher-toggle-wrapper .premium-content-switcher-second-label`
    ] = {
        ...getBackgroundCss(switcherTwoBackground, deviceType),
    };

    return generateCss(styles);
};

export default LoadStyles;
