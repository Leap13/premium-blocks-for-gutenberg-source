/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
/**
 * Internal dependencies
 */
import metadata from "../../../../blocks-config/post-grid/block.json";

export const paginationPresets = [
    {
        value: "default",
        label: __("Default", "premium-blocks-for-gutenberg"),
        attributes: [
            {
                label: "paginationBackColor",
                value: metadata.attributes.paginationBackColor.default,
            },
            {
                label: "paginationPadding",
                value: metadata.attributes.paginationPadding.default,
            },
        ],
    },
    {
        value: "preset-1",
        label: __("Solid", "premium-blocks-for-gutenberg"),
        attributes: [
            {
                label: "paginationBackColor",
                value: "var(--pbg-global-color1,#0085ba)",
            },
            {
                label: "paginationPadding",
                value: {
                    Desktop: {
                        top: "10",
                        right: "10",
                        bottom: "10",
                        left: "10",
                    },
                    unit: {
                        Desktop: "px",
                    },
                },
            },
        ],
    },
];
