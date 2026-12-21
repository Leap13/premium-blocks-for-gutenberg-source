/**
 * Internal dependencies
 */
import {
    generateCss,
    handleResponsiveSingleValue,
    getBackgroundCss,
    getBorderCss,
    getPaddingCss,
    getShadowCss,
} from "@pbg/helpers";

const LoadStyles = (attributes, deviceType) => {
    const {
        blockId,
        iconPosition,
        contentAlign,
        iconVerticalAlign,
        padding,
        boxShadow,
        border,
        background,
    } = attributes;

    const styles = {};

    // Main container styles
    styles[`.${blockId}`] = {
        ...getBackgroundCss(background, deviceType),
        ...getBorderCss(border, deviceType),
        ...getPaddingCss(padding, deviceType),
        ...getShadowCss(boxShadow, "box-shadow"),
    };

    // Content wrapper styles - only apply when icon is not on top
    if (iconPosition !== "top") {
        styles[`.${blockId} .premium-countup-content-wrapper`] = {
            "justify-content": handleResponsiveSingleValue(
                deviceType,
                contentAlign,
            ),
        };
        styles[
            `.${blockId} .premium-countup-content-wrapper .wp-block-premium-icon`
        ] = {
            "align-self": handleResponsiveSingleValue(
                deviceType,
                iconVerticalAlign,
            ),
        };
    }

    return generateCss(styles);
};

export default LoadStyles;
