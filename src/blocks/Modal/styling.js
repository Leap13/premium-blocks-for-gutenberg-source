/**
 * Internal dependencies
 */
import {
    generateCss,
    handleResponsiveSingleValue,
    getBackgroundCss,
    getBorderCss,
    getPaddingCss,
    getMarginCss,
    getTypoCss,
    getShadowCss,
    getFiltersCss,
} from "@pbg/helpers";

const LoadStyles = (attributes, deviceType) => {
    const {
        blockId,
        imageWidth,
        triggerSettings,
        triggerStyles,
        triggerBorder,
        triggerBorderH,
        triggerPadding,
        upperStyles,
        upperBorder,
        upperPadding,
        modalBorder,
        modalPadding,
        modalBackground,
        modalWidth,
        modalHeight,
        triggerShadow,
        modalShadow,
        triggerTextShadow,
        triggerTypography,
        imgWidth,
        upperIconWidth,
        iconSize,
        containerBackground,
        iconBG,
        iconHoverBG,
        borderHoverColor,
        iconBorder,
        iconMargin,
        iconPadding,
        iconColor,
        iconHoverColor,
        triggerFilter,
        triggerHoverFilter,
        align,
        closePosition,
    } = attributes;

    const styles = {};

    styles[`.${blockId} .premium-modal-trigger-container`] = {
        "text-align": handleResponsiveSingleValue(deviceType, align),
    };

    // Trigger Button Normal State
    styles[
        `.${blockId} .premium-modal-trigger-container .premium-modal-trigger-btn.wp-block-button__link`
    ] = {
        ...getPaddingCss(triggerPadding, deviceType),
        ...getBorderCss(triggerBorder, deviceType),
        ...getShadowCss(triggerShadow, "box-shadow"),
        ...getTypoCss(triggerTypography, deviceType),
        color: triggerStyles?.[0]?.color,
        "background-color": triggerStyles?.[0]?.triggerBack,
    };

    // Trigger Button Hover State
    styles[
        `.${blockId} .premium-modal-trigger-container .premium-modal-trigger-btn:hover`
    ] = {
        ...getBorderCss(triggerBorderH, deviceType),
        "background-color": triggerStyles?.[0]?.triggerHoverBack,
        color: triggerStyles?.[0]?.hoverColor,
    };

    // Icon Styles For Button Trigger.
    styles[
        `.${blockId} .premium-modal-trigger-container .premium-modal-trigger-btn .premium-modal-box-icon`
    ] = {
        color: iconColor,
        fill: iconColor,
        ...getBackgroundCss(iconBG, deviceType),
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[
        `.${blockId} .premium-modal-trigger-container .premium-modal-trigger-btn .premium-modal-box-icon svg`
    ] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            iconSize,
        )} !important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            iconSize,
        )} !important`,
    };

    styles[
        `.${blockId} .premium-modal-trigger-container .premium-modal-trigger-btn .premium-modal-box-icon:not(.icon-type-fe) svg`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[
        ` .${blockId} .premium-modal-trigger-container .premium-modal-trigger-btn img`
    ] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            imgWidth,
        )} !important`,
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[
        ` .${blockId} .premium-modal-trigger-container .premium-modal-trigger-btn .premium-lottie-animation svg`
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
    };

    styles[
        ` .${blockId} .premium-modal-trigger-container .premium-modal-trigger-btn .premium-modal-svg-class svg`
    ] = {
        width: `${handleResponsiveSingleValue(deviceType, iconSize)}!important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            iconSize,
        )} !important`,
        color: iconColor,
        fill: iconColor,
        ...getBackgroundCss(iconBG, deviceType),
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[
        ` .${blockId} .premium-modal-trigger-container .premium-modal-trigger-btn .premium-modal-box-icon:not(.icon-type-fe) svg *`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[
        ` .${blockId} .premium-modal-trigger-container .premium-modal-trigger-btn .premium-modal-svg-class svg *`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[
        ` .${blockId} .premium-modal-trigger-container .premium-modal-trigger-btn:hover .premium-modal-box-icon, .${blockId} .premium-modal-trigger-container .premium-modal-trigger-btn:hover .premium-modal-svg-class svg`
    ] = {
        color: iconHoverColor,
        fill: iconHoverColor,
        ...getBackgroundCss(iconHoverBG, deviceType),
        "border-color": borderHoverColor,
    };

    styles[
        ` .${blockId} .premium-modal-trigger-container .premium-modal-trigger-btn:hover .premium-modal-box-icon:not(.icon-type-fe) svg *`
    ] = {
        color: iconHoverColor,
        fill: iconHoverColor,
    };

    styles[
        ` .${blockId} .premium-modal-trigger-container .premium-modal-trigger-btn:hover .premium-modal-svg-class svg *`
    ] = {
        color: iconHoverColor,
        fill: iconHoverColor,
    };

    styles[
        ` .${blockId} .premium-modal-trigger-container .premium-modal-trigger-btn:hover .premium-lottie-animation svg`
    ] = {
        ...getBackgroundCss(iconHoverBG, deviceType),
        "border-color": borderHoverColor,
    };

    // Icon Spacing
    styles[
        `.${blockId} .premium-modal-trigger-container .premium-modal-trigger-btn.premium-button__${triggerSettings?.[0]?.iconPosition} .premium-modal-box-icon, .${blockId} .premium-modal-trigger-container .premium-modal-trigger-btn.premium-button__${triggerSettings?.[0]?.iconPosition} img, .${blockId} .premium-modal-trigger-container .premium-modal-trigger-btn.premium-button__${triggerSettings?.[0]?.iconPosition} .premium-modal-svg-class, .${blockId} .premium-modal-trigger-container .premium-modal-trigger-btn.premium-button__${triggerSettings?.[0]?.iconPosition} .premium-lottie-animation`
    ] = {
        [triggerSettings?.[0]?.iconPosition === "before"
            ? "margin-right"
            : "margin-left"]: `${triggerSettings?.[0]?.iconSpacing}px`,
    };

    // Trigger Image
    styles[
        `.${blockId} .premium-modal-trigger-container .premium-modal-trigger-img`
    ] = {
        width: handleResponsiveSingleValue(deviceType, imageWidth),
        ...getBorderCss(triggerBorder, deviceType),
        ...getShadowCss(triggerShadow, "box-shadow"),
    };

    // Trigger image hover
    styles[
        `.${blockId} .premium-modal-trigger-container .premium-modal-trigger-img:hover`
    ] = {
        ...getBorderCss(triggerBorderH, deviceType),
    };

    // Trigger text styles
    styles[
        `.${blockId} .premium-modal-trigger-container .premium-modal-trigger-text`
    ] = {
        color: triggerStyles?.[0]?.color,
        ...getBorderCss(triggerBorder, deviceType),
        ...getPaddingCss(triggerPadding, deviceType),
        ...getTypoCss(triggerTypography, deviceType),
        ...getShadowCss(triggerTextShadow, "text-shadow"),
    };

    // Trigger text hover
    styles[
        `.${blockId} .premium-modal-trigger-container .premium-modal-trigger-text:hover`
    ] = {
        color: triggerStyles?.[0]?.hoverColor,
        ...getBorderCss(triggerBorderH, deviceType),
    };

    // Trigger Lottie
    styles[
        `.${blockId} .premium-modal-trigger-container > .premium-lottie-animation svg`
    ] = {
        width: `${handleResponsiveSingleValue(deviceType, imageWidth)} !important`,
        height: `${handleResponsiveSingleValue(deviceType, imageWidth)} !important`,
    };

    // Trigger Lottie filter
    styles[
        `.${blockId} .premium-modal-trigger-container > .premium-lottie-animation`
    ] = {
        ...getFiltersCss(triggerFilter),
    };

    // Trigger Lottie hover filter
    styles[
        `.${blockId} .premium-modal-trigger-container > .premium-lottie-animation:hover`
    ] = {
        ...getFiltersCss(triggerHoverFilter),
    };

    // Close button
    styles[
        `.${blockId} .premium-modal-box-close-button-container .premium-modal-box-modal-close`
    ] = {
        color: upperStyles?.[0]?.color,
        fill: upperStyles?.[0]?.color,
        "background-color": upperStyles?.[0]?.backColor,
        ...getBorderCss(upperBorder, deviceType),
        ...getPaddingCss(upperPadding, deviceType),
    };

    styles[
        `.${blockId} .premium-modal-box-close-button-container .premium-modal-box-modal-close svg`
    ] = {
        width: handleResponsiveSingleValue(deviceType, upperIconWidth),
        height: handleResponsiveSingleValue(deviceType, upperIconWidth),
    };

    styles[
        `.${blockId} .premium-modal-box-close-button-container:hover .premium-modal-box-modal-close`
    ] = {
        color: upperStyles?.[0]?.hoverColor,
        fill: upperStyles?.[0]?.hoverColor,
        "background-color": upperStyles?.[0]?.hoverBackColor,
    };

    // Modal content padding
    styles[
        `.${blockId} .premium-popup__modal_wrap .premium-modal-box-modal-body > .block-editor-inner-blocks`
    ] = {
        ...getPaddingCss(modalPadding, deviceType),
    };

    // Modal overlay
    styles[
        `.${blockId} .premium-popup__modal_wrap .premium-popup__modal_wrap_overlay`
    ] = {
        ...getBackgroundCss(modalBackground, deviceType),
    };

    // Modal content
    styles[
        `.${blockId} .premium-popup__modal_wrap .premium-popup__modal_content`
    ] = {
        ...getBorderCss(modalBorder, deviceType),
        ...getShadowCss(modalShadow, "box-shadow"),
        width: handleResponsiveSingleValue(deviceType, modalWidth),
        ...getBackgroundCss(containerBackground, deviceType),
        "max-height": handleResponsiveSingleValue(deviceType, modalHeight),
    };

    // // Modal body background
    // styles[
    //     `.${blockId} .premium-popup__modal_wrap .premium-modal-box-modal-body`
    // ] = {
    //     ...getBackgroundCss(containerBackground, deviceType),
    // };

    // Close button position
    if (closePosition === "top-right") {
        styles[
            `.${blockId} .premium-popup__modal_wrap .premium-popup__modal_content .premium-modal-box-close-button-container`
        ] = {
            left: "100%",
        };
    }

    if (closePosition === "top-left") {
        styles[
            `.${blockId} .premium-popup__modal_wrap .premium-popup__modal_content .premium-modal-box-close-button-container`
        ] = {
            right: "100%",
        };
    }

    return generateCss(styles);
};

export default LoadStyles;
