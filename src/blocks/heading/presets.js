/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
/**
 * Internal dependencies
 */
import metadata from "../../../blocks-config/heading/block.json";

const headingPresets = [
    {
        value: "default",
        label: __("Default", "premium-blocks-for-gutenberg"),
        attributes: [
            {
                label: "titleBorder",
                value: metadata.attributes.titleBorder.default,
            },
            {
                label: "titlePadding",
                value: metadata.attributes.titlePadding.default,
            },
        ],
    },
    {
        value: "style1",
        label: __("Style 1", "premium-blocks-for-gutenberg"),
        attributes: [
            {
                label: "titleBorder",
                value: {
                    borderType: "solid",
                    borderColor: "var(--pbg-global-color1, #0085ba)",
                    borderWidth: {
                        Desktop: {
                            top: "",
                            right: "",
                            bottom: "",
                            left: 3,
                        },
                    },
                },
            },
            {
                label: "titlePadding",
                value: {
                    Desktop: {
                        top: "",
                        right: "",
                        bottom: "",
                        left: 15,
                    },
                    unit: {
                        Desktop: "px",
                    },
                },
            },
        ],
    },
    {
        value: "style2",
        label: __("Style 2", "premium-blocks-for-gutenberg"),
        attributes: [
            {
                label: "titleBorder",
                value: {
                    borderType: "solid",
                    borderColor: "var(--pbg-global-color1, #0085ba)",
                    borderWidth: {
                        Desktop: {
                            top: "",
                            right: "",
                            bottom: 3,
                            left: "",
                        },
                    },
                },
            },
            {
                label: "titlePadding",
                value: {
                    Desktop: {
                        top: 10,
                        right: 10,
                        bottom: 10,
                        left: 10,
                    },
                    unit: {
                        Desktop: "px",
                    },
                },
            },
        ],
    },
    {
        value: "style3",
        label: __("Style 3", "premium-blocks-for-gutenberg"),
        attributes: [
            {
                label: "titlePadding",
                value: {
                    Desktop: {
                        top: 10,
                        right: 10,
                        bottom: 10,
                        left: 10,
                    },
                    unit: {
                        Desktop: "px",
                    },
                },
            },
        ],
    },
    {
        value: "style4",
        label: __("Style 4", "premium-blocks-for-gutenberg"),
        attributes: [
            {
                label: "titleBorder",
                value: {
                    borderType: "solid",
                    borderColor: "var(--pbg-global-color1, #0085ba)",
                    borderWidth: {
                        Desktop: {
                            top: "",
                            right: "",
                            bottom: 3,
                            left: "",
                        },
                    },
                },
            },
            {
                label: "titlePadding",
                value: {
                    Desktop: {
                        top: 10,
                        right: "",
                        bottom: 10,
                        left: "",
                    },
                    unit: {
                        Desktop: "px",
                    },
                },
            },
        ],
    },
    {
        value: "style5",
        label: __("Style 5", "premium-blocks-for-gutenberg"),
        attributes: [
            {
                label: "titleBorder",
                value: {
                    borderType: "solid",
                    borderColor: "var(--pbg-global-color1, #0085ba)",
                    borderWidth: {
                        Desktop: {
                            top: "",
                            right: "",
                            bottom: 3,
                            left: "",
                        },
                    },
                },
            },
            {
                label: "titlePadding",
                value: {
                    Desktop: {
                        top: 10,
                        right: "",
                        bottom: 10,
                        left: "",
                    },
                    unit: {
                        Desktop: "px",
                    },
                },
            },
        ],
    },
    {
        value: "style6",
        label: __("Style 6", "premium-blocks-for-gutenberg"),
        attributes: [
            {
                label: "titleBorder",
                value: {
                    borderType: "solid",
                    borderColor: "var(--pbg-global-color1, #0085ba)",
                    borderWidth: {
                        Desktop: {
                            top: "",
                            right: "",
                            bottom: 3,
                            left: "",
                        },
                    },
                },
            },
            {
                label: "titlePadding",
                value: {
                    Desktop: {
                        top: 10,
                        right: "",
                        bottom: 10,
                        left: "",
                    },
                    unit: {
                        Desktop: "px",
                    },
                },
            },
        ],
    },
    {
        value: "style7",
        label: __("Style 7", "premium-blocks-for-gutenberg"),
        attributes: [
            {
                label: "titleBorder",
                value: metadata.attributes.titleBorder.default,
            },
            {
                label: "titlePadding",
                value: metadata.attributes.titlePadding.default,
            },
        ],
    },
    {
        value: "style8",
        label: __("Style 8", "premium-blocks-for-gutenberg"),
        attributes: [
            {
                label: "titleBorder",
                value: metadata.attributes.titleBorder.default,
            },
            {
                label: "titlePadding",
                value: metadata.attributes.titlePadding.default,
            },
        ],
    },
    {
        value: "style9",
        label: __("Style 9", "premium-blocks-for-gutenberg"),
        attributes: [
            {
                label: "titleBorder",
                value: metadata.attributes.titleBorder.default,
            },
            {
                label: "titlePadding",
                value: metadata.attributes.titlePadding.default,
            },
        ],
    },
];

export default headingPresets;
