/**
 * Internal dependencies
 */
import {
    generateCss,
    handleResponsiveSingleValue,
    handleResponsiveMultiValue,
    getBorderCss,
    getBackgroundCss,
    getFiltersCss,
    getShadowCss,
} from "@pbg/helpers";

function LoadStyles(attributes, deviceType, clientId) {
    const {
        block_id,
        margin,
        direction,
        alignItems,
        justifyItems,
        wrapItems,
        alignContent,
        shapeTop,
        shapeBottom,
        minHeight,
        colWidth,
        border,
        borderHover,
        innerWidthType,
        innerWidth,
        columnGutter,
        rowGutter,
        backgroundOptions,
        backgroundOverlay,
        backgroundOverlayHover,
        overlayOpacity,
        overlayFilter,
        hoverOverlayOpacity,
        hoverOverlayFilter,
        boxShadow,
        boxShadowHover,
        isBlockRootParent,
        rootMarginBottom,
        rootMarginTop,
        blend,
        transition,
        childsWidth,
    } = attributes;

    const styles = {};

    const currentDirection = handleResponsiveSingleValue(
        deviceType,
        direction
    ).split("-")?.[0];

    const childsWidthValue = handleResponsiveSingleValue(
        deviceType,
        childsWidth
    );

    styles[`.premium-container-${block_id}`] = {
        ...getBackgroundCss(backgroundOptions, deviceType),
        ...getBorderCss(border, deviceType),
        ...getShadowCss(boxShadow, "box-shadow"),
    };

    if (isBlockRootParent) {
        styles[`.premium-container-${block_id}.premium-is-root-container`] = {
            "margin-top": `${handleResponsiveSingleValue(
                deviceType,
                rootMarginTop
            )} !important`,
            "margin-bottom": `${handleResponsiveSingleValue(
                deviceType,
                rootMarginBottom
            )}!important`,
        };
    } else {
        styles[`.premium-container-${block_id}`] = {
            ...styles[`.premium-container-${block_id}`],
            margin: `${handleResponsiveMultiValue(deviceType, margin)} !important`,
        };
    }
    styles[`.premium-container-${block_id}:hover`] = {
        ...getBorderCss(borderHover, deviceType),
        ...getShadowCss(boxShadowHover, "box-shadow"),
    };

    styles[
        `.editor-styles-wrapper #block-${clientId}.wp-block-premium-container `
    ] = {
        "min-height": handleResponsiveSingleValue(deviceType, minHeight),
    };

    styles[
        `.editor-styles-wrapper #block-${clientId}.wp-block-premium-container > .premium-container-inner-blocks-wrap > .pbg-content-wrap >.block-editor-inner-blocks > .block-editor-block-list__layout`
    ] = {
        "flex-direction": handleResponsiveSingleValue(deviceType, direction),
        "align-items": handleResponsiveSingleValue(deviceType, alignItems),
        "justify-content": handleResponsiveSingleValue(
            deviceType,
            justifyItems
        ),
        "flex-wrap": handleResponsiveSingleValue(deviceType, wrapItems),
        "align-content": handleResponsiveSingleValue(deviceType, alignContent),
        "row-gap": handleResponsiveSingleValue(deviceType, rowGutter),
        "column-gap": handleResponsiveSingleValue(deviceType, columnGutter),
    };

    if (childsWidthValue === "equal" && currentDirection === "row")
        styles[
            `.editor-styles-wrapper #block-${clientId}.wp-block-premium-container > .premium-container-inner-blocks-wrap > .pbg-content-wrap >.block-editor-inner-blocks > .block-editor-block-list__layout > *`
        ] = {
            flex: `1 1 0%`,
        };

    styles[
        `.premium-container-${block_id}.premium-is-root-container.alignnone, .premium-container-${block_id}:not(.premium-is-root-container)`
    ] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            colWidth
        )} !important`, // keep it !important to override the width set by the advanced tab.
        "max-width": "100%",
    };

    styles[
        `.is-root-container #block-${clientId}.wp-block-premium-container > .premium-top-shape svg`
    ] = {
        width: handleResponsiveSingleValue(deviceType, shapeTop.width),
        height: handleResponsiveSingleValue(deviceType, shapeTop.height),
        fill: shapeTop?.["color"],
    };

    styles[
        `.is-root-container #block-${clientId}.wp-block-premium-container > .premium-bottom-shape svg`
    ] = {
        width: handleResponsiveSingleValue(deviceType, shapeBottom.width),
        height: handleResponsiveSingleValue(deviceType, shapeBottom.height),
        fill: shapeBottom?.["color"],
    };

    if ("boxed" === innerWidthType) {
        styles[
            `.wp-block-premium-container.premium-container-${block_id} > .premium-container-inner-blocks-wrap > .pbg-content-wrap`
        ] = {
            "--inner-content-custom-width": `min(100vw,${handleResponsiveSingleValue(
                deviceType,
                innerWidth
            )})`,
            "max-width": "var(--inner-content-custom-width)",
            "margin-left": "auto",
            "margin-right": "auto",
        };
    }
    styles[`.premium-container-${block_id}::before`] = {
        ...getBackgroundCss(backgroundOverlay, deviceType),
        "-webkit-transition": `${transition}s`,
        "-o-transition": `${transition}s`,
        transition: `${transition}s`,
        ...(backgroundOverlay?.backgroundType === "solid" ||
            backgroundOverlay?.backgroundType === "gradient"
            ? {
                ...getFiltersCss(overlayFilter),
                opacity: overlayOpacity / 100,
                "mix-blend-mode": `${blend} !important`,
            }
            : {}),
    };
    styles[`.premium-container-${block_id}:hover::before`] = {
        ...getBackgroundCss(backgroundOverlayHover, deviceType),
        ...(backgroundOverlay?.backgroundType === "solid" ||
            backgroundOverlay?.backgroundType === "gradient" ||
            backgroundOverlayHover?.backgroundType === "solid" ||
            backgroundOverlayHover?.backgroundType === "gradient"
            ? {
                ...getFiltersCss(hoverOverlayFilter),
                opacity: hoverOverlayOpacity / 100,
            }
            : {}),
    };

    return generateCss(styles);
}

export default LoadStyles;
