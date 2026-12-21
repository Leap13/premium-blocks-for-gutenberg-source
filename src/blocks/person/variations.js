/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
/**
 * Internal dependencies
 */
import PersonIcons from "./icons";

const generateUniqueId = (blockName, index = 1) => {
    const newBlockName = blockName.replace("/", "-");
    return `${newBlockName}-${index}`;
};

export const Variations = [
    {
        name: "default",
        description: __("Style1"),
        pickerTitle: __("Style1"),
        icon: PersonIcons.default,
        attributes: {
            className: "is-style-default1",
        },
        innerBlocks: [
            [
                "premium/image",
                {
                    vUniqueId: generateUniqueId("premium/image", 1),
                    hoverEffect: __("zoomin", "premium-blocks-for-gutenberg"),
                    url: PremiumBlocksSettings.defaultAuthImg,
                },
            ],
            [
                "premium/section",
                {
                    vUniqueId: generateUniqueId("premium/section", 2),
                    classes: "premium-person-overall-container",
                    background: {
                        backgroundType: "solid",
                        backgroundColor: "#f3f4f5",
                        backgroundRepeat: {
                            Desktop: "no-repeat",
                        },
                        backgroundSize: {
                            Desktop: "cover",
                        },
                        fixed: false,
                        gradientLocationOne: "0",
                        gradientLocationTwo: "100",
                        gradientAngle: "180",
                        gradientPosition: "center center",
                        gradientType: "linear",
                    },
                    padding: {
                        Desktop: {
                            top: 15,
                            right: 15,
                            bottom: 15,
                            left: 15,
                        },
                        unit: {
                            Desktop: "px",
                        },
                    },
                },
                [
                    [
                        "premium/text",
                        {
                            vUniqueId: generateUniqueId("premium/text", 1),
                            textTag: "h3",
                            text: __(
                                "John Doe",
                                "premium-blocks-for-gutenberg",
                            ),
                            margin: {
                                Desktop: {
                                    top: 0,
                                    bottom: 10,
                                },
                                unit: {
                                    Desktop: "px",
                                },
                            },
                        },
                    ],
                    [
                        "premium/text",
                        {
                            vUniqueId: generateUniqueId("premium/text", 2),
                            textTag: "h5",
                            text: __(
                                "Senior Developer",
                                "premium-blocks-for-gutenberg",
                            ),
                            margin: {
                                Desktop: {
                                    top: 0,
                                    bottom: 10,
                                },
                                unit: {
                                    Desktop: "px",
                                },
                            },
                        },
                    ],
                    [
                        "premium/text",
                        {
                            vUniqueId: generateUniqueId("premium/text", 3),
                            textTag: "div",
                            text: __(
                                "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
                                "premium-blocks-for-gutenberg",
                            ),
                            margin: {
                                Desktop: {
                                    top: 0,
                                    bottom: 10,
                                },
                                unit: {
                                    Desktop: "px",
                                },
                            },
                        },
                    ],
                    [
                        "premium/icon-group",
                        {
                            vUniqueId: generateUniqueId(
                                "premium/icon-group",
                                1,
                            ),
                        },
                        [
                            [
                                "premium/icon",
                                {
                                    vUniqueId: generateUniqueId(
                                        "premium/icon",
                                        1,
                                    ),
                                    selectedIcon: "fa_facebook-f",
                                },
                            ],
                            [
                                "premium/icon",
                                {
                                    vUniqueId: generateUniqueId(
                                        "premium/icon",
                                        2,
                                    ),
                                    selectedIcon: "fa_instagram",
                                },
                            ],
                            [
                                "premium/icon",
                                {
                                    vUniqueId: generateUniqueId(
                                        "premium/icon",
                                        3,
                                    ),
                                    selectedIcon: "fa_twitter",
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
        name: "style2",
        description: __("Style2"),
        pickerTitle: __("Style2"),
        icon: PersonIcons.style2,
        attributes: {
            className: "is-style-style2",
        },
        innerBlocks: [
            [
                "premium/image",
                {
                    vUniqueId: generateUniqueId("premium/image", 1),
                    hoverEffect: __("zoomin", "premium-blocks-for-gutenberg"),
                    url: PremiumBlocksSettings.defaultAuthImg,
                },
            ],
            [
                "premium/section",
                {
                    vUniqueId: generateUniqueId("premium/section", 2),
                    classes: "premium-person-overall-container",
                    padding: {
                        Desktop: {
                            top: 15,
                            right: 15,
                            bottom: 15,
                            left: 15,
                        },
                        unit: {
                            Desktop: "px",
                        },
                    },
                },
                [
                    [
                        "premium/text",
                        {
                            vUniqueId: generateUniqueId("premium/text", 1),
                            textTag: "h3",
                            text: __(
                                "John Doe",
                                "premium-blocks-for-gutenberg",
                            ),
                            margin: {
                                Desktop: {
                                    top: 0,
                                    bottom: 10,
                                },
                                unit: {
                                    Desktop: "px",
                                },
                            },
                        },
                    ],
                    [
                        "premium/text",
                        {
                            vUniqueId: generateUniqueId("premium/text", 2),
                            textTag: "h5",
                            text: __(
                                "Senior Developer",
                                "premium-blocks-for-gutenberg",
                            ),
                            margin: {
                                Desktop: {
                                    top: 0,
                                    bottom: 10,
                                },
                                unit: {
                                    Desktop: "px",
                                },
                            },
                        },
                    ],
                    [
                        "premium/text",
                        {
                            vUniqueId: generateUniqueId("premium/text", 3),
                            textTag: "div",
                            text: __(
                                "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
                                "premium-blocks-for-gutenberg",
                            ),
                            margin: {
                                Desktop: {
                                    top: 0,
                                    bottom: 10,
                                },
                                unit: {
                                    Desktop: "px",
                                },
                            },
                        },
                    ],
                    [
                        "premium/icon-group",
                        {
                            vUniqueId: generateUniqueId(
                                "premium/icon-group",
                                1,
                            ),
                        },
                        [
                            [
                                "premium/icon",
                                {
                                    vUniqueId: generateUniqueId(
                                        "premium/icon",
                                        1,
                                    ),
                                    selectedIcon: "fa_facebook-f",
                                },
                            ],
                            [
                                "premium/icon",
                                {
                                    vUniqueId: generateUniqueId(
                                        "premium/icon",
                                        2,
                                    ),
                                    selectedIcon: "fa_instagram",
                                },
                            ],
                            [
                                "premium/icon",
                                {
                                    vUniqueId: generateUniqueId(
                                        "premium/icon",
                                        3,
                                    ),
                                    selectedIcon: "fa_twitter",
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
        name: "style4",
        description: __("Style3"),
        pickerTitle: __("Style3"),
        icon: PersonIcons.style4,
        attributes: {
            className: "is-style-style4",
        },
        innerBlocks: [
            [
                "premium/section",
                {
                    vUniqueId: generateUniqueId("premium/section", 1),
                    classes: "premium-person-image-icon",
                    horAlign: {
                        Desktop: "center",
                    },
                    vPos: "middle",
                    padding: {
                        Desktop: {
                            top: 15,
                            right: 15,
                            bottom: 15,
                            left: 15,
                        },
                        unit: {
                            Desktop: "px",
                        },
                    },
                },
                [
                    [
                        "premium/image",
                        {
                            vUniqueId: generateUniqueId("premium/image", 1),
                            hoverEffect: __(
                                "zoomin",
                                "premium-blocks-for-gutenberg",
                            ),
                            url: PremiumBlocksSettings.defaultAuthImg,
                        },
                    ],
                    [
                        "premium/icon-group",
                        {
                            vUniqueId: generateUniqueId(
                                "premium/icon-group",
                                1,
                            ),
                        },
                        [
                            [
                                "premium/icon",
                                {
                                    vUniqueId: generateUniqueId(
                                        "premium/icon",
                                        1,
                                    ),
                                    selectedIcon: "fa_facebook-f",
                                },
                            ],
                            [
                                "premium/icon",
                                {
                                    vUniqueId: generateUniqueId(
                                        "premium/icon",
                                        2,
                                    ),
                                    selectedIcon: "fa_instagram",
                                },
                            ],
                            [
                                "premium/icon",
                                {
                                    vUniqueId: generateUniqueId(
                                        "premium/icon",
                                        3,
                                    ),
                                    selectedIcon: "fa_twitter",
                                },
                            ],
                        ],
                    ],
                ],
            ],
            [
                "premium/section",
                {
                    vUniqueId: generateUniqueId("premium/section", 2),
                    classes: "premium-person-overall-container",
                    padding: {
                        Desktop: {
                            top: 15,
                            right: 15,
                            bottom: 15,
                            left: 15,
                        },
                        unit: {
                            Desktop: "px",
                        },
                    },
                },
                [
                    [
                        "premium/text",
                        {
                            vUniqueId: generateUniqueId("premium/text", 1),
                            textTag: "h3",
                            text: __(
                                "John Doe",
                                "premium-blocks-for-gutenberg",
                            ),
                            margin: {
                                Desktop: {
                                    top: 0,
                                    bottom: 10,
                                },
                                unit: {
                                    Desktop: "px",
                                },
                            },
                        },
                    ],
                    [
                        "premium/text",
                        {
                            vUniqueId: generateUniqueId("premium/text", 2),
                            textTag: "h5",
                            text: __(
                                "Senior Developer",
                                "premium-blocks-for-gutenberg",
                            ),
                            margin: {
                                Desktop: {
                                    top: 0,
                                    bottom: 10,
                                },
                                unit: {
                                    Desktop: "px",
                                },
                            },
                        },
                    ],
                    [
                        "premium/text",
                        {
                            vUniqueId: generateUniqueId("premium/text", 3),
                            textTag: "div",
                            text: __(
                                "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
                                "premium-blocks-for-gutenberg",
                            ),
                            margin: {
                                Desktop: {
                                    top: 0,
                                    bottom: 10,
                                },
                                unit: {
                                    Desktop: "px",
                                },
                            },
                        },
                    ],
                ],
            ],
        ],
        scope: ["block"],
    },
];

export default Variations;
