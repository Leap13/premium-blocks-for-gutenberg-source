/**
 * Internal dependencies
 */
import {
    generateCss,
    handleResponsiveSingleValue,
    getTypoCss,
    getAlignCss,
    getShadowCss,
} from "@pbg/helpers";

function LoadStyles(attributes, deviceType) {
    const {
        blockId,
        effect,
        animationSpeed,
        fancyStyles,
        PreStyles,
        prefixTypography,
        fancyTextTypography,
        fancyTextShadow,
        fancyContentAlign,
        fancyTextAlign,
        highlightedShapeColor,
        highlightedShapeWidth,
        highlightedShapeHeight,
    } = attributes;

    const styles = {};

    styles[`.${blockId}, .${blockId} .premium-fancy-text`] = {
        "text-align": handleResponsiveSingleValue(
            deviceType,
            fancyContentAlign
        ),
    };

    styles[`.${blockId} .premium-fancy-text .premium-fancy-text-title-slide`] =
    {
        "text-align": handleResponsiveSingleValue(
            deviceType,
            fancyTextAlign
        ),
    };

    styles[
        `.${blockId} .premium-fancy-text .premium-fancy-text-title-type, .${blockId} .premium-fancy-text .premium-fancy-text-title-slide, .${blockId} .premium-fancy-text .premium-fancy-text-title-highlighted`
    ] = {
        ...getShadowCss(fancyTextShadow, "text-shadow"),
        color: `${fancyStyles[0].fancyTextColor} !important`,
        "background-color": `${fancyStyles[0].fancyTextBGColor} !important`,
    };

    styles[
        `.${blockId} .premium-fancy-text .premium-fancy-text-title-type, .${blockId} .premium-fancy-text .premium-fancy-text-title-slide li, .${blockId} .premium-fancy-text .premium-fancy-text-title-highlighted`
    ] = {
        ...getTypoCss(fancyTextTypography, deviceType),
    };

    styles[`.${blockId} .premium-fancy-text .typed-cursor`] = {
        "font-size": ` ${handleResponsiveSingleValue(
            deviceType,
            fancyTextTypography?.fontSize
        )} !important`,
        color: `${fancyStyles[0].cursorColor} !important`,
    };

    styles[
        `.${blockId} .premium-fancy-text .premium-fancy-text-suffix-prefix`
    ] = {
        color: `${PreStyles[0].textColor} !important`,
        "background-color": `${PreStyles[0].textBGColor} !important`,
        ...getTypoCss(prefixTypography, deviceType),
    };

    if (effect === "slide") {
        styles[
            `.${blockId} .premium-fancy-text .premium-fancy-text-title-slide-list li`
        ] = {
            "transition-duration": `${animationSpeed / 1000}s`,
        };
    }

    if (effect === "clip") {
        styles[
            `.${blockId} .premium-fancy-text .premium-fancy-text-title-slide-list`
        ] = {
            "transition-duration": `${animationSpeed / 1000}s`,
        };
    }

    if (effect !== "typing" && effect !== "clip" && effect !== "slide") {
        styles[
            `.${blockId} .premium-fancy-text .premium-fancy-text-title-slide-list li`
        ] = {
            "animation-duration": `${animationSpeed / 1000}s`,
        };
    }

    styles[
        `.${blockId} .premium-fancy-text-highlighted .premium-fancy-text-title-highlighted svg`
    ] = {
        height: `calc(100% + ${handleResponsiveSingleValue(
            deviceType,
            highlightedShapeHeight
        ) || "20px"})`,
    };

    styles[
        `.${blockId} .premium-fancy-text-highlighted .premium-fancy-text-title-highlighted svg path`
    ] = {
        stroke: `${highlightedShapeColor}`,
        "stroke-width": `${handleResponsiveSingleValue(
            deviceType,
            highlightedShapeWidth
        )}`,
    };

    return generateCss(styles);
}

export default LoadStyles;
