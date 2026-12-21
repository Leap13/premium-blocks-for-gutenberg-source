/**
 * Internal dependencies
 */
import {
    handleResponsiveSingleValue,
    generateCss,
    getTypoCss,
    getBorderCss,
    getBackgroundCss,
    getPaddingCss,
    getMarginCss,
    getShadowCss,
} from "@pbg/helpers";

function LoadStyles(attributes, deviceType) {
    const {
        blockId,
        display,
        align,
        background,
        containerBorder,
        padding,
        firstStyles,
        firstBorder,
        firstTypography,
        firstShadow,
        firstPadding,
        firstMargin,
        firstStrokeColor,
        firstStrokeFill,
        firstBackgroundOptions,
        secondStyles,
        secondBorder,
        secondTypography,
        secondShadow,
        secondPadding,
        secondMargin,
        secondStrokeColor,
        secondStrokeFill,
        secondBackgroundOptions,
        rotate,
        transform_origin_x,
        transform_origin_y,
        mask_color,
        secondNoiseColor1,
        secondNoiseColor2,
        firstNoiseColor1,
        firstNoiseColor2,
    } = attributes;

    const styles = {};

    styles[`.${blockId}`] = {
        ...getBackgroundCss(background, deviceType),
        ...getBorderCss(containerBorder, deviceType),
        ...getPaddingCss(padding, deviceType),
        "text-align": handleResponsiveSingleValue(deviceType, align),
        ...(handleResponsiveSingleValue(deviceType, rotate) && {
            transform: `rotate(${`${handleResponsiveSingleValue(
                deviceType,
                rotate
            )}`})`,
            "transform-origin": `${transform_origin_x} ${transform_origin_y}`,
        }),
    };

    styles[
        `.${blockId} .premium-dheading-block__wrap .premium-dheading-block__title .premium-dheading-block__first`
    ] = {
        display: `${display == "inline" ? "inline-flex" : display} !important`,
        color: firstStyles?.[0]?.firstColor,
        ...(firstStyles?.[0]?.firstClip &&
            !firstBackgroundOptions?.backgroundType && {
                "-webkit-text-fill-color":
                    firstStyles?.[0]?.firstColor || "currentColor",
            }),
        ...getTypoCss(firstTypography, deviceType),
        ...getMarginCss(firstMargin, deviceType),
        ...getPaddingCss(firstPadding, deviceType),
        ...getBorderCss(firstBorder, deviceType),
        ...getShadowCss(firstShadow, "text-shadow"),
    };
    styles[
        `.${blockId} .premium-dheading-block__wrap .premium-dheading-block__title .premium-dheading-block__first:not(.premium-headinga-true)`
    ] = {
        ...getBackgroundCss(firstBackgroundOptions, deviceType),
    };
    styles[
        `.${blockId} .premium-dheading-block__wrap .premium-dheading-block__title .premium-dheading-block__second:not(.premium-headinga-true)`
    ] = {
        ...getBackgroundCss(secondBackgroundOptions, deviceType),
    };
    styles[
        `.${blockId} .premium-dheading-block__wrap .premium-dheading-block__title .premium-dheading-block__second`
    ] = {
        display: `${display == "inline" ? "inline-flex" : display} !important`,
        color: secondStyles?.[0]?.secondColor,
        ...(secondStyles?.[0]?.secondClip &&
            !secondBackgroundOptions?.backgroundType && {
                "-webkit-text-fill-color":
                    secondStyles?.[0]?.secondColor || "currentColor",
            }),
        ...getTypoCss(secondTypography, deviceType),
        ...getMarginCss(secondMargin, deviceType),
        ...getPaddingCss(secondPadding, deviceType),
        ...getBorderCss(secondBorder, deviceType),
        ...getShadowCss(secondShadow, "text-shadow"),
    };

    styles[
        `.${blockId} .premium-dheading-block__title .premium-headingc-true.premium-headings-true.premium-dheading-block__first`
    ] = {
        "-webkit-text-stroke-color": `${firstStrokeColor}`,
        "-webkit-text-fill-color": `${firstStrokeFill}`,
    };
    styles[
        `.${blockId} .premium-dheading-block__title .premium-headingc-true.premium-headinga-true.premium-dheading-block__first`
    ] = {
        "animation-duration": `${firstStyles?.[0]?.firstAnimGradientSpeed}s`,
    };
    styles[
        `.${blockId} .premium-dheading-first-noise-true.premium-dheading-block__first:before`
    ] = {
        "text-shadow": `1px 0 ${firstNoiseColor1}`,
    };

    styles[
        `.${blockId} .premium-dheading-first-noise-true.premium-dheading-block__first:after`
    ] = {
        "text-shadow": `-1px 0 ${firstNoiseColor2}`,
    };
    styles[
        `.${blockId} .premium-dheading-block__title .premium-headingc-true.premium-headings-true.premium-dheading-block__second`
    ] = {
        "-webkit-text-stroke-color": `${secondStrokeColor}`,
        "-webkit-text-fill-color": `${secondStrokeFill}`,
    };
    styles[
        `.${blockId} .premium-dheading-block__title .premium-headingc-true.premium-headinga-true.premium-dheading-block__second`
    ] = {
        "animation-duration": `${secondStyles?.[0]?.secondAnimGradientSpeed}s`,
    };
    styles[
        `.${blockId} .premium-dheading-second-noise-true.premium-dheading-block__second:before`
    ] = {
        "text-shadow": `1px 0 ${secondNoiseColor1}`,
    };

    styles[
        `.${blockId} .premium-dheading-second-noise-true.premium-dheading-block__second:after`
    ] = {
        "text-shadow": `-1px 0 ${secondNoiseColor2}`,
    };

    styles[`.${blockId}.premium-mask-yes .premium-mask-span::after`] = {
        "background-color": mask_color,
    };

    return generateCss(styles);
}

export default LoadStyles;
