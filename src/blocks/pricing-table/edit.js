/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose } from "@wordpress/compose";
import { Fragment } from "@wordpress/element";
import { useInnerBlocksProps, useBlockProps } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import {
    getPaddingCss,
    getBorderCss,
    gradientBackground,
    getShadowCss,
} from "@pbg/helpers";
import { BlockContent, addPreviewType, useBlockId } from "@pbg/components";
import Inspector from "./inspector";

function PremiumPricingTable(props) {
    const { attributes, setAttributes, className, clientId, deviceType } =
        props;

    const {
        blockId,
        tableStyles,
        tableBoxShadow,
        tableBorder,
        tablePadding,
        background,
    } = attributes;

    const INNER_BLOCKS_TEMPLATE = [
        [
            "premium/text",
            {
                text: attributes.title
                    ? attributes.title?.[0]
                    : __("Pricing Table", "premium-blocks-for-gutenberg"),
                textTag: attributes?.titleStyles?.titleTag
                    ? attributes.titleStyles.titleTag.toLowerCase()
                    : "h3",
            },
        ],
        [
            "premium/price",
            {
                slashedPriceText: attributes?.priceStyles?.[0].slashPrice,
                currencyText: attributes?.priceStyles?.[0].currPrice,
                priceText: attributes?.priceStyles?.[0].valPrice,
                dividerText: attributes?.priceStyles?.[0].divPrice,
                durationText: attributes?.priceStyles?.[0].durPrice,
            },
        ],
        [
            "premium/bullet-list",
            {
                align: {
                    Desktop: "center",
                },
            },
        ],
        [
            "premium/text",
            {
                text: attributes?.desc
                    ? attributes.desc?.[0]
                    : __(
                          "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
                          "premium-blocks-for-gutenberg",
                      ),
            },
        ],
        [
            "premium/buttons",
            {},
            [
                [
                    "premium/button",
                    {
                        btnText: attributes?.btnText
                            ? attributes.btnText
                            : __("Get Started", "premium-blocks-for-gutenberg"),
                    },
                ],
            ],
        ],
        [
            "premium/badge",
            {
                text: attributes?.badgeStyles?.[0].badgeText,
            },
        ],
    ];

    const innerBlocksProps = useInnerBlocksProps(
        {
            style: {
                ...getShadowCss(tableBoxShadow, "box-shadow", true),
                ...getBorderCss(tableBorder, deviceType, true),
                ...getPaddingCss(tablePadding, deviceType),
                ...gradientBackground(background, deviceType),
            },
            className: clsx(`premium-pricing-table`),
        },
        {
            template: INNER_BLOCKS_TEMPLATE,
            templateLock: false,
            allowedBlocks: [
                "premium/heading",
                "premium/bullet-list",
                "premium/buttons",
                "premium/text",
                "premium/price",
                "premium/badge",
                "premium/icon",
                "core/group",
            ],
        },
    );

    useBlockId(props, "premium-pricing-table");

    return (
        <Fragment>
            <Inspector {...{ attributes, setAttributes }} />
            <div
                {...useBlockProps({
                    className: clsx(`${blockId}`, className),
                })}
                style={{
                    ...props.style,
                }}
            >
                <BlockContent blockProps={props}>
                    <div {...innerBlocksProps} />
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(PremiumPricingTable);
