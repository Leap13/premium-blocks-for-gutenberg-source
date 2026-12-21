/**
 * Internal dependencies
 */
import {
    generateCss,
    handleResponsiveSingleValue,
    getTypoCss,
    getPaddingCss,
    getMarginCss,
    getFiltersCss,
    getShadowCss,
    getBorderCss,
} from "@pbg/helpers";

const LoadStyles = (attributes, deviceType) => {
    const {
        blockId,
        align,
        imageBorder,
        imageFilter,
        imgHeight,
        imgWidth,
        maskShape,
        maskCustomShape,
        maskSize,
        maskPosition,
        maskRepeat,
        boxShadow,
        objectFit,
        imgOpacity,
        imgOpacityHover,
        overlayColor,
        overlayColorHover,
        captionColor,
        captionMargin,
        captionPadding,
        captionTypography,
        captionAlign,
    } = attributes;
    const styles = {};

    styles[`.${blockId} .premium-image-container`] = {
        "justify-content": handleResponsiveSingleValue(deviceType, align),
    };
    styles[`.${blockId} .premium-image-caption`] = {
        "text-align": handleResponsiveSingleValue(deviceType, captionAlign),
        color: captionColor,
        ...getTypoCss(captionTypography, deviceType),
        ...getPaddingCss(captionPadding, deviceType),
        ...getMarginCss(captionMargin, deviceType),
    };
    styles[`.${blockId} .premium-image-wrap`] = {
        ...getBorderCss(imageBorder, deviceType),
        ...getShadowCss(boxShadow, "box-shadow"),
    };
    styles[`.${blockId} .premium-image-container .premium-image-wrap img`] = {
        height: `${handleResponsiveSingleValue(
            deviceType,
            imgHeight,
        )} !important`,
        width: `${handleResponsiveSingleValue(
            deviceType,
            imgWidth,
        )} !important`,
        "object-fit": objectFit,
        ...(imgOpacity ? { opacity: `${imgOpacity / 100}` } : {}),
        ...getFiltersCss(imageFilter),
    };
    styles[`.${blockId} .premium-image-wrap:hover img`] = {
        ...(imgOpacityHover ? { opacity: `${imgOpacityHover / 100}` } : {}),
    };

    styles[`.${blockId} .premium-image-container .premium-image-overlay`] = {
        "background-color": overlayColor,
    };
    styles[
        `.${blockId} .premium-image-container:hover .premium-image-overlay`
    ] = {
        "background-color": overlayColorHover,
    };

    if (maskShape !== "none") {
        let imagePath = `${PremiumBlocksSettings.masks}/${maskShape}.svg`;
        if (maskShape === "custom") {
            imagePath = `${maskCustomShape?.url}`;
        }

        if (typeof imagePath !== "undefined" && imagePath) {
            styles[`.${blockId}  .premium-image-wrap`] = {
                "mask-image": `url(${imagePath})`,
                "-webkit-mask-image": `url(${imagePath})`,
                "mask-size": maskSize,
                "-webkit-mask-size": maskSize,
                "mask-repeat": maskRepeat,
                "-webkit-mask-repeat": maskRepeat,
                "mask-position": maskPosition,
                "-webkit-mask-position": maskPosition,
            };
        }
    }

    return generateCss(styles);
};
export default LoadStyles;
