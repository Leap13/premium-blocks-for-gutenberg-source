/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { useBlockProps, RichText } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import { filterJsCss } from "@pbg/helpers";

const attributes = {
    blockId: {
        type: "string",
    },
    hideDesktop: {
        type: "boolean",
        default: false,
    },
    hideTablet: {
        type: "boolean",
        default: false,
    },
    hideMobile: {
        type: "boolean",
        default: false,
    },
    slashedPriceText: {
        type: "string",
        default: "",
    },
    currencyText: {
        type: "string",
        default: "$",
    },
    priceText: {
        type: "string",
        default: "99",
    },
    dividerText: {
        type: "string",
        default: "/",
    },
    durationText: {
        type: "string",
        default: "m",
    },
    padding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: "px",
        },
        isStyle: true,
    },
    margin: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: "px",
        },
        isStyle: true,
    },
    align: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
        isStyle: true,
    },
    slashedTypography: {
        type: "object",
        default: {
            fontWeight: "400",
            fontStyle: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            textDecoration: "",
            textTransform: "",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
        },
        isStyle: true,
    },
    slashedColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    slashedAlign: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    slashedBgColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    currencyTypography: {
        type: "object",
        default: {
            fontWeight: "400",
            fontStyle: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            textDecoration: "",
            textTransform: "",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
        },
        isStyle: true,
    },
    currencyColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    currencyAlign: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    currencyBgColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    priceTypography: {
        type: "object",
        default: {
            fontWeight: "400",
            fontStyle: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            textDecoration: "",
            textTransform: "",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
        },
        isStyle: true,
    },
    priceColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    priceAlign: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    priceBgColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    dividerTypography: {
        type: "object",
        default: {
            fontWeight: "400",
            fontStyle: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            textDecoration: "",
            textTransform: "",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
        },
        isStyle: true,
    },
    dividerColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    dividerAlign: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    dividerBgColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    durationTypography: {
        type: "object",
        default: {
            fontWeight: "400",
            fontStyle: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            textDecoration: "",
            textTransform: "",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
        },
        isStyle: true,
    },
    durationColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    durationAlign: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    durationBgColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
};

const deprecatedContent = [
    {
        attributes: attributes,
        isEligible: (attributes) => {
            const unitValues = [
                attributes?.padding?.unit,
                attributes?.margin?.unit,
                attributes?.durationTypography?.fontSize?.unit,
                attributes?.dividerTypography?.fontSize?.unit,
                attributes?.priceTypography?.fontSize?.unit,
                attributes?.currencyTypography?.fontSize?.unit,
                attributes?.slashedTypography?.fontSize?.unit,
            ];

            return unitValues.some((unit) => unit && typeof unit !== "object");
        },
        migrate: (attributes) => {
            let newAttributes = {
                durationTypography: {
                    fontWeight: attributes?.durationTypography?.fontWeight,
                    fontStyle: attributes?.durationTypography?.fontStyle,
                    letterSpacing: {
                        Desktop:
                            attributes?.durationTypography?.letterSpacing
                                ?.Desktop,
                        Tablet: attributes?.durationTypography?.letterSpacing
                            ?.Tablet,
                        Mobile: attributes?.durationTypography?.letterSpacing
                            ?.Mobile,
                        unit: "px",
                    },
                    fontFamily: attributes?.durationTypography?.fontFamily,
                    lineHeight: {
                        Desktop:
                            attributes?.durationTypography?.lineHeight?.Desktop,
                        Tablet: attributes?.durationTypography?.lineHeight
                            ?.Tablet,
                        Mobile: attributes?.durationTypography?.lineHeight
                            ?.Mobile,
                        unit: "px",
                    },
                    textDecoration:
                        attributes?.durationTypography?.textDecoration,
                    textTransform:
                        attributes?.durationTypography?.textTransform,
                    fontSize: {
                        Desktop:
                            attributes?.durationTypography?.fontSize?.Desktop,
                        Tablet: attributes?.durationTypography?.fontSize
                            ?.Tablet,
                        Mobile: attributes?.durationTypography?.fontSize
                            ?.Mobile,
                        unit: {
                            Desktop: "px",
                            Tablet: "px",
                            Mobile: "px",
                        },
                    },
                },
                dividerTypography: {
                    fontWeight: attributes?.dividerTypography?.fontWeight,
                    fontStyle: attributes?.dividerTypography?.fontStyle,
                    letterSpacing: {
                        Desktop:
                            attributes?.dividerTypography?.letterSpacing
                                ?.Desktop,
                        Tablet: attributes?.dividerTypography?.letterSpacing
                            ?.Tablet,
                        Mobile: attributes?.dividerTypography?.letterSpacing
                            ?.Mobile,
                        unit: "px",
                    },
                    fontFamily: attributes?.dividerTypography?.fontFamily,
                    lineHeight: {
                        Desktop:
                            attributes?.dividerTypography?.lineHeight?.Desktop,
                        Tablet: attributes?.dividerTypography?.lineHeight
                            ?.Tablet,
                        Mobile: attributes?.dividerTypography?.lineHeight
                            ?.Mobile,
                        unit: "px",
                    },
                    textDecoration:
                        attributes?.dividerTypography?.textDecoration,
                    textTransform: attributes?.dividerTypography?.textTransform,
                    fontSize: {
                        Desktop:
                            attributes?.dividerTypography?.fontSize?.Desktop,
                        Tablet: attributes?.dividerTypography?.fontSize?.Tablet,
                        Mobile: attributes?.dividerTypography?.fontSize?.Mobile,
                        unit: {
                            Desktop: "px",
                            Tablet: "px",
                            Mobile: "px",
                        },
                    },
                },
                priceTypography: {
                    fontWeight: attributes?.priceTypography?.fontWeight,
                    fontStyle: attributes?.priceTypography?.fontStyle,
                    letterSpacing: {
                        Desktop:
                            attributes?.priceTypography?.letterSpacing?.Desktop,
                        Tablet: attributes?.priceTypography?.letterSpacing
                            ?.Tablet,
                        Mobile: attributes?.priceTypography?.letterSpacing
                            ?.Mobile,
                        unit: "px",
                    },
                    fontFamily: attributes?.priceTypography?.fontFamily,
                    lineHeight: {
                        Desktop:
                            attributes?.priceTypography?.lineHeight?.Desktop,
                        Tablet: attributes?.priceTypography?.lineHeight?.Tablet,
                        Mobile: attributes?.priceTypography?.lineHeight?.Mobile,
                        unit: "px",
                    },
                    textDecoration: attributes?.priceTypography?.textDecoration,
                    textTransform: attributes?.priceTypography?.textTransform,
                    fontSize: {
                        Desktop: attributes?.priceTypography?.fontSize?.Desktop,
                        Tablet: attributes?.priceTypography?.fontSize?.Tablet,
                        Mobile: attributes?.priceTypography?.fontSize?.Mobile,
                        unit: {
                            Desktop: "px",
                            Tablet: "px",
                            Mobile: "px",
                        },
                    },
                },
                currencyTypography: {
                    fontWeight: attributes?.currencyTypography?.fontWeight,
                    fontStyle: attributes?.currencyTypography?.fontStyle,
                    letterSpacing: {
                        Desktop:
                            attributes?.currencyTypography?.letterSpacing
                                ?.Desktop,
                        Tablet: attributes?.currencyTypography?.letterSpacing
                            ?.Tablet,
                        Mobile: attributes?.currencyTypography?.letterSpacing
                            ?.Mobile,
                        unit: "px",
                    },
                    fontFamily: attributes?.currencyTypography?.fontFamily,
                    lineHeight: {
                        Desktop:
                            attributes?.currencyTypography?.lineHeight?.Desktop,
                        Tablet: attributes?.currencyTypography?.lineHeight
                            ?.Tablet,
                        Mobile: attributes?.currencyTypography?.lineHeight
                            ?.Mobile,
                        unit: "px",
                    },
                    textDecoration:
                        attributes?.currencyTypography?.textDecoration,
                    textTransform:
                        attributes?.currencyTypography?.textTransform,
                    fontSize: {
                        Desktop:
                            attributes?.currencyTypography?.fontSize?.Desktop,
                        Tablet: attributes?.currencyTypography?.fontSize
                            ?.Tablet,
                        Mobile: attributes?.currencyTypography?.fontSize
                            ?.Mobile,
                        unit: {
                            Desktop: "px",
                            Tablet: "px",
                            Mobile: "px",
                        },
                    },
                },
                slashedTypography: {
                    fontWeight: attributes?.slashedTypography?.fontWeight,
                    fontStyle: attributes?.slashedTypography?.fontStyle,
                    letterSpacing: {
                        Desktop:
                            attributes?.slashedTypography?.letterSpacing
                                ?.Desktop,
                        Tablet: attributes?.slashedTypography?.letterSpacing
                            ?.Tablet,
                        Mobile: attributes?.slashedTypography?.letterSpacing
                            ?.Mobile,
                        unit: "px",
                    },
                    fontFamily: attributes?.slashedTypography?.fontFamily,
                    lineHeight: {
                        Desktop:
                            attributes?.slashedTypography?.lineHeight?.Desktop,
                        Tablet: attributes?.slashedTypography?.lineHeight
                            ?.Tablet,
                        Mobile: attributes?.slashedTypography?.lineHeight
                            ?.Mobile,
                        unit: "px",
                    },
                    textDecoration:
                        attributes?.slashedTypography?.textDecoration,
                    textTransform: attributes?.slashedTypography?.textTransform,
                    fontSize: {
                        Desktop:
                            attributes?.slashedTypography?.fontSize?.Desktop,
                        Tablet: attributes?.slashedTypography?.fontSize?.Tablet,
                        Mobile: attributes?.slashedTypography?.fontSize?.Mobile,
                        unit: {
                            Desktop: "px",
                            Tablet: "px",
                            Mobile: "px",
                        },
                    },
                },
                margin: {
                    Desktop: {
                        top: attributes?.margin?.Desktop?.top,
                        right: attributes?.margin?.Desktop?.right,
                        bottom: attributes?.margin?.Desktop?.bottom,
                        left: attributes?.margin?.Desktop?.left,
                    },
                    Tablet: {
                        top: attributes?.margin?.Tablet?.top,
                        right: attributes?.margin?.Tablet?.right,
                        bottom: attributes?.margin?.Tablet?.bottom,
                        left: attributes?.margin?.Tablet?.left,
                    },
                    Mobile: {
                        top: attributes?.margin?.Mobile?.top,
                        right: attributes?.margin?.Mobile?.right,
                        bottom: attributes?.margin?.Mobile?.bottom,
                        left: attributes?.margin?.Mobile?.left,
                    },
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                padding: {
                    Desktop: {
                        top: attributes?.padding?.Desktop?.top,
                        right: attributes?.padding?.Desktop?.right,
                        bottom: attributes?.padding?.Desktop?.bottom,
                        left: attributes?.padding?.Desktop?.left,
                    },
                    Tablet: {
                        top: attributes?.padding?.Tablet?.top,
                        right: attributes?.padding?.Tablet?.right,
                        bottom: attributes?.padding?.Tablet?.bottom,
                        left: attributes?.padding?.Tablet?.left,
                    },
                    Mobile: {
                        top: attributes?.padding?.Mobile?.top,
                        right: attributes?.padding?.Mobile?.right,
                        bottom: attributes?.padding?.Mobile?.bottom,
                        left: attributes?.padding?.Mobile?.left,
                    },
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
            };
            return Object.assign(attributes, newAttributes);
        },
        save: ({ attributes }) => {
            const {
                blockId,
                hideDesktop,
                hideTablet,
                hideMobile,
                slashedPriceText,
                currencyText,
                priceText,
                dividerText,
                durationText,
                slashedColor,
                slashedBgColor,
                currencyColor,
                currencyBgColor,
                priceColor,
                priceBgColor,
                dividerColor,
                dividerBgColor,
                durationColor,
                durationBgColor,
            } = attributes;

            const blockProps = useBlockProps.save({
                className: clsx("premium-price", blockId, {
                    ["premium-desktop-hidden"]: hideDesktop,
                    ["premium-tablet-hidden"]: hideTablet,
                    ["premium-mobile-hidden"]: hideMobile,
                }),
            });

            return (
                <div {...blockProps}>
                    <RichText.Content
                        tagName="span"
                        value={slashedPriceText}
                        className="premium-pricing-slash"
                        style={filterJsCss({
                            color: slashedColor,
                            backgroundColor: slashedBgColor,
                        })}
                    />
                    <RichText.Content
                        tagName="span"
                        value={currencyText}
                        className="premium-pricing-currency"
                        style={filterJsCss({
                            color: currencyColor,
                            backgroundColor: currencyBgColor,
                        })}
                    />
                    <RichText.Content
                        tagName="span"
                        value={priceText}
                        className="premium-pricing-val"
                        style={filterJsCss({
                            color: priceColor,
                            backgroundColor: priceBgColor,
                        })}
                    />
                    <RichText.Content
                        tagName="span"
                        value={dividerText}
                        className="premium-pricing-divider"
                        style={filterJsCss({
                            color: dividerColor,
                            backgroundColor: dividerBgColor,
                        })}
                    />
                    <RichText.Content
                        tagName="span"
                        value={durationText}
                        className="premium-pricing-dur"
                        style={filterJsCss({
                            color: durationColor,
                            backgroundColor: durationBgColor,
                        })}
                    />
                </div>
            );
        },
    },
];

export default deprecatedContent;
