/**
 * Internal dependencies
 */
import {
    generateCss,
    handleResponsiveSingleValue,
    getMarginCss,
    getPaddingCss,
    getAlignCss,
    getTypoCss,
} from "@pbg/helpers";

function LoadStyles(attributes, deviceType) {
    const {
        blockId,
        align,
        typography,
        groupMargin,
        groupPadding,
        groupAlign,
        buttonGap,
    } = attributes;

    const styles = {};

    styles[`.${blockId}`] = {
        "text-align": handleResponsiveSingleValue(deviceType, align),
    };

    styles[`.${blockId} .premium-button-group_wrap`] = {
        ...getMarginCss(groupMargin, deviceType),
        "justify-content": getAlignCss(align, deviceType),
        "flex-direction":
            handleResponsiveSingleValue(deviceType, groupAlign) == "horizontal"
                ? "row"
                : "column",
    };

    styles[
        `.${blockId} .premium-button-group_wrap .block-editor-block-list__layout`
    ] = {
        "column-gap": `${handleResponsiveSingleValue(
            deviceType,
            buttonGap,
        )} !important`,
        "row-gap": `${handleResponsiveSingleValue(
            deviceType,
            buttonGap,
        )} !important`,
        ...(handleResponsiveSingleValue(deviceType, groupAlign) == "horizontal"
            ? {
                  "flex-direction": "row",
                  "justify-content": `${getAlignCss(
                      align,
                      deviceType,
                  )} !important`,
              }
            : {
                  "flex-direction": "column",
                  "align-items": `${getAlignCss(align, deviceType)}`,
              }),
    };

    styles[
        `.${blockId} .premium-button-group_wrap .premium-button.wp-block-button__link`
    ] = {
        ...getPaddingCss(groupPadding, deviceType),
    };

    styles[`.${blockId} .premium-button .premium-button-text-edit`] = {
        ...getTypoCss(typography, deviceType),
    };

    return generateCss(styles);
}

export default LoadStyles;
