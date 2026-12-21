/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
/**
 * Internal dependencies
 */
import Icons from "./icons";

export const generateUniqueId = (blockName, index = 1) => {
    const newBlockName = blockName.replace("/", "-");
    return `${newBlockName}-${index}`;
};

const Variations = [
    {
        name: "default",
        description: __("Style1"),
        pickerTitle: __("Style1"),
        icon: Icons.default,
        attributes: {
            className: "is-style-default",
        },
        innerBlocks: [
            [
                "premium/icon",
                {
                    selectedIcon: __(
                        "dashicons star-empty",
                        "premium-blocks-for-gutenberg",
                    ),
                    vUniqueId: generateUniqueId("premium/icon", 1),
                },
            ],
            [
                "premium/text",
                {
                    vUniqueId: generateUniqueId("premium/text", 2),
                    textTag: "h3",
                    text: __("Premium Title", "premium-blocks-for-gutenberg"),
                },
            ],
            [
                "premium/text",
                {
                    vUniqueId: generateUniqueId("premium/text", 3),
                    textTag: "p",
                    text: __(
                        "Donec id elit non mi porta gravida at eget metus. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.",
                        "premium-blocks-for-gutenberg",
                    ),
                },
            ],
            [
                "premium/buttons",
                {
                    vUniqueId: generateUniqueId("premium/buttons", 1),
                },
                [
                    [
                        "premium/button",
                        {
                            vUniqueId: generateUniqueId("premium/button", 1),
                        },
                    ],
                ],
            ],
        ],
        scope: ["block"],
    },
    {
        name: "Advanced-Vertical",
        description: __("Style2"),
        pickerTitle: __("Style2"),
        icon: Icons.advanced_Vertical,
        attributes: {
            className: "is-style-var1",
        },
        innerBlocks: [
            [
                "premium/icon",
                {
                    selectedIcon: __(
                        "dashicons star-empty",
                        "premium-blocks-for-gutenberg",
                    ),
                    classes: "is-style-var1-icon",
                    vUniqueId: generateUniqueId("premium/icon", 1),
                },
            ],
            [
                "premium/text",
                {
                    vUniqueId: generateUniqueId("premium/text", 2),
                    textTag: "h3",
                    text: __("Premium Title", "premium-blocks-for-gutenberg"),
                },
            ],
            [
                "premium/text",
                {
                    vUniqueId: generateUniqueId("premium/text", 3),
                    textTag: "p",
                    text: __(
                        "Donec id elit non mi porta gravida at eget metus. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.",
                        "premium-blocks-for-gutenberg",
                    ),
                },
            ],
            [
                "premium/buttons",
                {
                    vUniqueId: generateUniqueId("premium/buttons", 1),
                },
                [
                    [
                        "premium/button",
                        {
                            vUniqueId: generateUniqueId("premium/button", 1),
                        },
                    ],
                ],
            ],
        ],
        scope: ["block"],
    },
    {
        name: "horizontal",
        description: __("Style3"),
        pickerTitle: __("Style3"),
        icon: Icons.horizontal,
        attributes: {
            className: "is-style-horizontal",
            align: {
                Desktop: "left",
            },
        },
        innerBlocks: [
            [
                "premium/icon",
                {
                    selectedIcon: __(
                        "dashicons star-empty",
                        "premium-blocks-for-gutenberg",
                    ),
                    vUniqueId: generateUniqueId("premium/icon", 1),
                },
            ],
            [
                "premium/section",
                {
                    vUniqueId: generateUniqueId("premium/section", 0),
                },
                [
                    [
                        "premium/text",
                        {
                            vUniqueId: generateUniqueId("premium/text", 2),
                            textTag: "h3",
                            text: __(
                                "Premium Title",
                                "premium-blocks-for-gutenberg",
                            ),
                        },
                    ],
                    [
                        "premium/text",
                        {
                            vUniqueId: generateUniqueId("premium/text", 3),
                            textTag: "p",
                            text: __(
                                "Donec id elit non mi porta gravida at eget metus. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.",
                                "premium-blocks-for-gutenberg",
                            ),
                        },
                    ],
                    [
                        "premium/buttons",
                        {
                            vUniqueId: generateUniqueId("premium/buttons", 1),
                        },
                        [
                            [
                                "premium/button",
                                {
                                    vUniqueId: generateUniqueId(
                                        "premium/button",
                                        1,
                                    ),
                                },
                            ],
                        ],
                    ],
                ],
            ],
        ],
        scope: ["block"],
    },
    {
        name: "Advanced-Horizontal",
        description: __("Style4"),
        pickerTitle: __("Style4"),
        icon: Icons.advanced_Horizontal,
        attributes: {
            className: "is-style-horizontal is-style-horizontal1",
            align: {
                Desktop: "left",
            },
        },
        innerBlocks: [
            [
                "premium/icon",
                {
                    selectedIcon: __(
                        "dashicons star-empty",
                        "premium-blocks-for-gutenberg",
                    ),
                    classes: "is-style-horizontal1-icon",
                    vUniqueId: generateUniqueId("premium/icon", 1),
                },
            ],
            [
                "premium/section",
                {
                    vUniqueId: generateUniqueId("premium/section", 0),
                },
                [
                    [
                        "premium/text",
                        {
                            vUniqueId: generateUniqueId("premium/text", 2),
                            textTag: "h3",
                            text: __(
                                "Premium Title",
                                "premium-blocks-for-gutenberg",
                            ),
                        },
                    ],
                    [
                        "premium/text",
                        {
                            vUniqueId: generateUniqueId("premium/text", 3),
                            textTag: "p",
                            text: __(
                                "Donec id elit non mi porta gravida at eget metus. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.",
                                "premium-blocks-for-gutenberg",
                            ),
                        },
                    ],
                    [
                        "premium/buttons",
                        {
                            vUniqueId: generateUniqueId("premium/buttons", 1),
                        },
                        [
                            [
                                "premium/button",
                                {
                                    vUniqueId: generateUniqueId(
                                        "premium/button",
                                        1,
                                    ),
                                },
                            ],
                        ],
                    ],
                ],
            ],
        ],
        scope: ["block"],
    },
];

export default Variations;
