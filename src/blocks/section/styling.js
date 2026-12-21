/**
 * Internal dependencies
 */
import {
    getAlignCss,
    handleResponsiveSingleValue,
    generateCss,
    getBackgroundCss,
    getBorderCss,
    getPaddingCss,
    getShadowCss,
} from "@pbg/helpers";

function loadStyles(attributes, deviceType) {
    const {
        stretchSection,
        innerWidthType,
        horAlign,
        height,
        innerWidth,
        minHeight,
        blockId,
        border,
        padding,
        background,
        boxShadow,
    } = attributes;

    const styles = {};

    styles[`.${blockId}.premium-section`] = {
        ...getBackgroundCss(background, deviceType),
        ...getShadowCss(boxShadow, "box-shadow"),
        ...getBorderCss(border, deviceType),
        ...getPaddingCss(padding, deviceType),
    };

    styles[
        ` .${blockId} > .pbg-content-wrap  .premium-section__content_wrap  .premium-section__content_inner >.block-editor-inner-blocks > .block-editor-block-list__layout`
    ] = {
        ...(stretchSection && innerWidthType === "boxed"
            ? {
                  "max-width": handleResponsiveSingleValue(
                      deviceType,
                      innerWidth,
                  ),
              }
            : {}),
        "min-height":
            "fit" === height
                ? "100vh"
                : handleResponsiveSingleValue(deviceType, minHeight),
        "align-items": getAlignCss(horAlign, deviceType),
        "text-align": handleResponsiveSingleValue(deviceType, horAlign),
        "margin-left": "auto",
        "margin-right": "auto",
    };

    return generateCss(styles);
}

export default loadStyles;
