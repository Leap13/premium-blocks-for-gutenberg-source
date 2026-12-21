/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose } from "@wordpress/compose";
import { Fragment } from "@wordpress/element";
import { useBlockProps, RichText } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import {
    handleResponsiveSingleValue,
    getTypoCss,
    getPaddingCss,
    getMarginCss,
    getAlignCss,
} from "@pbg/helpers";
import { BlockContent, addPreviewType, useBlockId } from "@pbg/components";
import Inspector from "./inspector";

function Edit(props) {
    const { clientId, attributes, setAttributes, deviceType, className } =
        props;

    const {
        blockId,
        align,
        padding,
        margin,
        slashedTypography,
        slashedColor,
        slashedAlign,
        slashedBgColor,
        currencyTypography,
        currencyColor,
        currencyAlign,
        currencyBgColor,
        priceTypography,
        priceColor,
        priceAlign,
        priceBgColor,
        dividerTypography,
        dividerColor,
        dividerAlign,
        dividerBgColor,
        durationTypography,
        durationColor,
        durationAlign,
        durationBgColor,
        slashedPriceText,
        currencyText,
        priceText,
        dividerText,
        durationText,
    } = attributes;

    useBlockId(props, "premium-price");

    const blockProps = useBlockProps({
        className: clsx("premium-price", blockId, className),
        style: {
            ...props.style,
            justifyContent: getAlignCss(align, deviceType),
            ...getPaddingCss(padding, deviceType),
            ...getMarginCss(margin, deviceType),
        },
    });

    return (
        <Fragment>
            <Inspector {...{ attributes, setAttributes }} />
            <div {...blockProps}>
                <BlockContent blockProps={props}>
                    <RichText
                        tagName="span"
                        value={slashedPriceText}
                        className="premium-pricing-slash"
                        onChange={(val) =>
                            setAttributes({ slashedPriceText: val })
                        }
                        multiline={false}
                        style={{
                            color: slashedColor,
                            backgroundColor: slashedBgColor,
                            ...getTypoCss(slashedTypography, deviceType, true),
                            alignSelf: handleResponsiveSingleValue(
                                deviceType,
                                slashedAlign,
                            ),
                        }}
                        allowedformats={[]}
                    />
                    <RichText
                        tagName="span"
                        value={currencyText}
                        className="premium-pricing-currency"
                        onChange={(val) => setAttributes({ currencyText: val })}
                        multiline={false}
                        style={{
                            color: currencyColor,
                            backgroundColor: currencyBgColor,
                            ...getTypoCss(currencyTypography, deviceType, true),
                            alignSelf: handleResponsiveSingleValue(
                                deviceType,
                                currencyAlign,
                            ),
                        }}
                        allowedformats={[]}
                    />
                    <RichText
                        tagName="span"
                        value={priceText}
                        className="premium-pricing-val"
                        onChange={(val) => setAttributes({ priceText: val })}
                        multiline={false}
                        allowedformats={[]}
                        style={{
                            color: priceColor,
                            backgroundColor: priceBgColor,
                            ...getTypoCss(priceTypography, deviceType, true),
                            alignSelf: handleResponsiveSingleValue(
                                deviceType,
                                priceAlign,
                            ),
                        }}
                    />
                    <RichText
                        tagName="span"
                        value={dividerText}
                        className="premium-pricing-divider"
                        onChange={(val) => setAttributes({ dividerText: val })}
                        multiline={false}
                        allowedformats={[]}
                        style={{
                            color: dividerColor,
                            backgroundColor: dividerBgColor,
                            ...getTypoCss(dividerTypography, deviceType, true),
                            alignSelf: handleResponsiveSingleValue(
                                deviceType,
                                dividerAlign,
                            ),
                        }}
                    />
                    <RichText
                        tagName="span"
                        value={durationText}
                        className="premium-pricing-dur"
                        onChange={(val) => setAttributes({ durationText: val })}
                        multiline={false}
                        allowedformats={[]}
                        style={{
                            color: durationColor,
                            backgroundColor: durationBgColor,
                            ...getTypoCss(durationTypography, deviceType, true),
                            alignSelf: handleResponsiveSingleValue(
                                deviceType,
                                durationAlign,
                            ),
                        }}
                    />
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
