/**
 * Internal dependencies
 */
import {
    getBackgroundCss,
    getBorderCss,
    getMarginCss,
    getPaddingCss,
    getShadowCss,
    generateCss,
} from "@pbg/helpers";

const LoadStyles = (attributes, deviceType) => {
    const { blockId, background, boxShadow, border, padding, margin } =
        attributes;

    const styles = {};

    // Container styles
    styles[`.${blockId}`] = {
        ...getBackgroundCss(background, deviceType),
        ...getBorderCss(border, deviceType),
        ...getPaddingCss(padding, deviceType),
        ...getMarginCss(margin, deviceType),
        ...getShadowCss(boxShadow, "box-shadow"),
    };

    return generateCss(styles);
};

export default LoadStyles;
