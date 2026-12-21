/**
 * Internal dependencies
 */
import {
    generateCss,
    getTypoCss,
    getMarginCss,
    getPaddingCss,
    getAlignCss,
} from "@pbg/helpers";

const LoadStyles = (attributes, deviceType) => {
    const {
        blockId,
        align,
        numberTypography,
        numberStyles,
        numberMargin,
        numberPadding,
        prefixTypography,
        prefixStyles,
        prefixMargin,
        prefixPadding,
        suffixTypography,
        suffixStyles,
        suffixMargin,
        suffixPadding,
    } = attributes;

    const styles = {};

    // Container alignment
    styles[`.${blockId}`] = {
        "justify-content": getAlignCss(align, deviceType),
    };

    // Number styles 
    styles[`.${blockId} .premium-countup__desc .premium-countup__increment`] = {
        ...getTypoCss(numberTypography, deviceType),
        ...getMarginCss(numberMargin, deviceType, '!important'),
        ...getPaddingCss(numberPadding, deviceType),
        color: numberStyles?.[0]?.numberColor,
    };

    // Prefix styles
    styles[`.${blockId} .premium-countup__desc > .premium-countup__prefix`] = {
        ...getTypoCss(prefixTypography, deviceType),
        ...getMarginCss(prefixMargin, deviceType),
        ...getPaddingCss(prefixPadding, deviceType),
        color: prefixStyles?.[0]?.prefixColor,
    };

    // Suffix styles
    styles[`.${blockId} .premium-countup__desc > .premium-countup__suffix`] = {
        ...getTypoCss(suffixTypography, deviceType),
        ...getMarginCss(suffixMargin, deviceType),
        ...getPaddingCss(suffixPadding, deviceType),
        color: suffixStyles?.[0]?.suffixColor,
    };

    return generateCss(styles);
};

export default LoadStyles;
