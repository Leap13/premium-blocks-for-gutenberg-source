/**
 * Internal dependencies
 */
import { handleResponsiveSingleValue, generateCss } from "@pbg/helpers";

function loadStyles(attributes, deviceType) {
    const {
        blockId,
        itemBackgroundColor,
        itemBackgroundHoverColor,
        iconColor,
        iconHoverColor,
        titleColor,
        titleHoverColor,
        descriptionColor,
        descriptionHoverColor,
        iconSize,
    } = attributes;

    const styles = {};

    styles[
        `.${blockId}.wp-block-premium-list-item.premium-bullet-list__wrapper`
    ] = {
        "background-color": itemBackgroundColor,
    };

    styles[
        `.${blockId}.wp-block-premium-list-item.premium-bullet-list__wrapper:hover`
    ] = {
        "background-color": `${itemBackgroundHoverColor} !important`,
    };

    styles[
        `.${blockId}.wp-block-premium-list-item .premium-bullet-list__label`
    ] = {
        color: titleColor,
    };

    styles[
        `.${blockId}.wp-block-premium-list-item.premium-bullet-list__wrapper:hover .premium-bullet-list__label`
    ] = {
        color: `${titleHoverColor} !important`,
    };

    styles[
        `.${blockId}.wp-block-premium-list-item .premium-bullet-list__description`
    ] = {
        color: descriptionColor,
    };

    styles[
        `.${blockId}.wp-block-premium-list-item.premium-bullet-list__wrapper:hover .premium-bullet-list__description`
    ] = {
        color: `${descriptionHoverColor} !important`,
    };

    // Icon styles
    styles[
        `.${blockId}.wp-block-premium-list-item .premium-bullet-list__icon-wrap .premium-bullet-list-icon`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[
        `.${blockId}.wp-block-premium-list-item .premium-bullet-list__icon-wrap .premium-bullet-list-icon svg`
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
        `.${blockId}.wp-block-premium-list-item .premium-bullet-list__icon-wrap .premium-bullet-list-icon:not(.icon-type-fe) svg`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[
        `.${blockId}.wp-block-premium-list-item .premium-bullet-list__icon-wrap img`
    ] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            iconSize,
        )} !important`,
    };
    styles[
        `.${blockId}.wp-block-premium-list-item .premium-bullet-list__icon-wrap .premium-list-item-svg-class svg`
    ] = {
        width: `${handleResponsiveSingleValue(deviceType, iconSize)}!important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            iconSize,
        )} !important`,
        color: iconColor,
        fill: iconColor,
    };
    styles[
        `.${blockId}.wp-block-premium-list-item .premium-bullet-list__icon-wrap .premium-lottie-animation svg`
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
        `.${blockId}.wp-block-premium-list-item .premium-bullet-list__icon-wrap .premium-bullet-list-icon:not(.icon-type-fe) svg *`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[
        `.${blockId}.wp-block-premium-list-item .premium-bullet-list__icon-wrap .premium-list-item-svg-class svg *`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[
        `.${blockId}.wp-block-premium-list-item.premium-bullet-list__wrapper:hover .premium-bullet-list-icon, .${blockId}.premium-bullet-list__wrapper:hover .premium-list-item-svg-class svg`
    ] = {
        color: `${iconHoverColor} !important`,
        fill: `${iconHoverColor} !important`,
    };

    styles[
        ` .${blockId}.wp-block-premium-list-item.premium-bullet-list__wrapper:hover .premium-bullet-list-icon:not(.icon-type-fe) svg *`
    ] = {
        color: `${iconHoverColor} !important`,
        fill: `${iconHoverColor} !important`,
    };

    styles[
        ` .${blockId}.wp-block-premium-list-item.premium-bullet-list__wrapper:hover .premium-list-item-svg-class svg *`
    ] = {
        color: `${iconHoverColor} !important`,
        fill: `${iconHoverColor} !important`,
    };

    return generateCss(styles);
}

export default loadStyles;
