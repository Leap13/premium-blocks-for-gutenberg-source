/**
 * Internal dependencies
 */
import {
    generateCss,
    getBorderCss,
    getPaddingCss,
    getTypoCss,
    getShadowCss,
    getFiltersCss,
    handleResponsiveSingleValue,
} from "@pbg/helpers";

const LoadStyles = (attributes, deviceType) => {
    const {
        blockId,
        playStyles,
        overlayFilter,
        boxBorder,
        boxShadow,
        playBorder,
        playPadding,
        descPadding,
        descShadow,
        descStyles,
        verticalPos,
        videoDescTypography,
        captionPadding,
        captionBackColor,
        captionColor,
        captionShadow,
        videoCaptionTypography,
        overlayStyles,
        thumbnailSrc,
    } = attributes;

    const styles = {};

    // Video Box Container
    styles[`.${blockId}`] = {
        ...getBorderCss(boxBorder, deviceType),
        ...getShadowCss(boxShadow, "box-shadow"),
    };

    // Play Icon
    styles[`.${blockId} .premium-video-box__play`] = {
        ...getBorderCss(playBorder, deviceType),
        ...getPaddingCss(playPadding, deviceType),
        "background-color": playStyles?.[0]?.playBack,
        top: playStyles?.[0]?.playTop + "%",
    };

    styles[`.${blockId} .premium-video-box__play:hover`] = {
        "background-color": `${playStyles?.[0]?.playHoverBackColor} !important`,
    };

    styles[`.${blockId} .premium-video-box__play svg`] = {
        width: playStyles?.[0]?.playSize + "px",
        height: playStyles?.[0]?.playSize + "px",
        color: playStyles?.[0]?.playColor,
        fill: `${playStyles?.[0]?.playColor}`,
    };

    styles[`.${blockId} .premium-video-box__play:hover svg`] = {
        color: `${playStyles?.[0]?.playHoverColor}`,
        fill: `${playStyles?.[0]?.playHoverColor}`,
    };

    // Overlay Filter
    styles[
        `.${blockId} .premium-video-box-image-container-block, .${blockId} .premium-video-box__overlay`
    ] = {
        ...getFiltersCss(overlayFilter),
    };
    if (overlayStyles?.[0]?.overlayImgURL) {
        styles[
            `.${blockId} .premium-video-box__overlay:not(.premium-video-box__overlay-image)`
        ] = {
            "background-image": `url(${overlayStyles?.[0]?.overlayImgURL})`,
        };
    }
    if (thumbnailSrc) {
        styles[`.${blockId} .premium-video-box__overlay-image`] = {
            "background-image": `url(${thumbnailSrc})`,
        };
    }

    // Video Description
    styles[`.${blockId} .premium-video-box__desc`] = {
        top: handleResponsiveSingleValue(deviceType, verticalPos),
        "background-color": descStyles?.[0]?.videoDescBack,
        ...getPaddingCss(descPadding, deviceType),
    };

    styles[
        `.${blockId} .premium-video-box__desc .premium-video-box__desc_text`
    ] = {
        color: descStyles?.[0]?.videoDescColor,
        ...getTypoCss(videoDescTypography, deviceType),
        ...getShadowCss(descShadow, "text-shadow"),
    };

    // Video Caption
    styles[`.${blockId} .premium-video-box__caption`] = {
        ...getPaddingCss(captionPadding, deviceType),
        "background-color": captionBackColor,
    };

    styles[
        `.${blockId} .premium-video-box__caption .premium-video-box__caption_text`
    ] = {
        color: captionColor,
        ...getTypoCss(videoCaptionTypography, deviceType),
        ...getShadowCss(captionShadow, "text-shadow"),
    };

    return generateCss(styles);
};

export default LoadStyles;
