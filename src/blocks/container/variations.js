/**
 * Internal dependencies
 */
import rowIcons from "./icons";

const variations = [
    {
        name: "one-column-column",
        icon: rowIcons["1-100"],
        attributes: {
            variationSelected: true,
        },
        scope: ["block"],
    },
    {
        name: "one-column",
        icon: rowIcons["100"],
        attributes: {
            variationSelected: true,
            direction: {
                Desktop: "row",
            },
            wrapItems: {
                Mobile: "wrap",
            },
        },
        scope: ["block"],
    },
    {
        name: "two-column-split",
        icon: rowIcons["50-50"],
        attributes: {
            variationSelected: true,
            direction: { Desktop: "row" },
            wrapItems: { Mobile: "wrap" },
            columnGutter: {
                Desktop: 0,
                unit: {
                    Desktop: "px",
                },
            },
        },
        innerBlocks: [
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 50,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 50,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
        ],
        scope: ["block"],
    },
    {
        name: "two-columns-one-third-two-thirds",
        icon: rowIcons["25-75"],
        attributes: {
            variationSelected: true,
            direction: { Desktop: "row" },
            wrapItems: { Mobile: "wrap" },
            columnGutter: {
                Desktop: 0,
                unit: {
                    Desktop: "px",
                },
            },
        },
        innerBlocks: [
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 25,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 75,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
        ],
        scope: ["block"],
    },
    {
        name: "two-columns-two-thirds-one-third",
        icon: rowIcons["75-25"],
        attributes: {
            variationSelected: true,
            direction: { Desktop: "row" },
            wrapItems: { Mobile: "wrap" },
            columnGutter: {
                Desktop: 0,
                unit: {
                    Desktop: "px",
                },
            },
        },
        innerBlocks: [
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 75,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 25,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
        ],
        scope: ["block"],
    },
    {
        name: "three-columns-equal",
        icon: rowIcons["33-33-33"],
        attributes: {
            variationSelected: true,
            direction: { Desktop: "row" },
            wrapItems: { Mobile: "wrap" },
            columnGutter: {
                Desktop: 0,
                unit: {
                    Desktop: "px",
                },
            },
        },
        innerBlocks: [
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 33.33,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 33.33,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 33.33,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
        ],
        scope: ["block"],
    },
    {
        name: "three-columns-wider-center",
        icon: rowIcons["25-50-25"],
        attributes: {
            variationSelected: true,
            direction: { Desktop: "row" },
            wrapItems: { Mobile: "wrap" },
            columnGutter: {
                Desktop: 0,
                unit: {
                    Desktop: "px",
                },
            },
        },
        innerBlocks: [
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 25,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 50,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 25,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
        ],
        scope: ["block"],
    },
    {
        name: "three-columns-one-big",
        icon: rowIcons["100-50-50"],
        attributes: {
            variationSelected: true,
            direction: { Desktop: "row" },
            wrapItems: { Mobile: "wrap" },
            columnGutter: {
                Desktop: 0,
                unit: {
                    Desktop: "px",
                },
            },
        },
        innerBlocks: [
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 50,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 50,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
                [
                    [
                        "premium/container",
                        {
                            variationSelected: true,
                        },
                    ],
                    [
                        "premium/container",
                        {
                            variationSelected: true,
                        },
                    ],
                ],
            ],
        ],
        scope: ["block"],
    },
    {
        name: "50-50_100",
        icon: rowIcons["50-50_100"],
        attributes: {
            variationSelected: true,
            direction: { Desktop: "row" },
            wrapItems: { Desktop: "wrap" },
            columnGutter: {
                Desktop: 0,
                unit: {
                    Desktop: "px",
                },
            },
        },
        innerBlocks: [
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 50,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 50,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                },
            ],
        ],
        scope: ["block"],
    },
    {
        name: "four-column",
        icon: rowIcons["25-25-25-25"],
        attributes: {
            variationSelected: true,
            direction: { Desktop: "row" },
            wrapItems: { Mobile: "wrap" },
            columnGutter: {
                Desktop: 0,
                unit: {
                    Desktop: "px",
                },
            },
        },
        innerBlocks: [
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 25,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 25,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 25,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 25,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
        ],
        scope: ["block"],
    },
    {
        name: "50-50_50-50",
        icon: rowIcons["50-50_50-50"],
        attributes: {
            variationSelected: true,
            direction: { Desktop: "row" },
            wrapItems: { Desktop: "wrap" },
            columnGutter: {
                Desktop: 0,
                unit: {
                    Desktop: "px",
                },
            },
        },
        innerBlocks: [
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 50,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 50,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 50,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 50,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
        ],
        scope: ["block"],
    },
    {
        name: "75-25_25_75",
        icon: rowIcons["75-25_25_75"],
        attributes: {
            variationSelected: true,
            direction: { Desktop: "row" },
            wrapItems: { Desktop: "wrap" },
            columnGutter: {
                Desktop: 0,
                unit: {
                    Desktop: "px",
                },
            },
        },
        innerBlocks: [
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 75,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 25,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 25,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 75,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
        ],
        scope: ["block"],
    },
    {
        name: "25-75_75-25",
        icon: rowIcons["25-75_75-25"],
        attributes: {
            variationSelected: true,
            direction: { Desktop: "row" },
            wrapItems: { Desktop: "wrap" },
            columnGutter: {
                Desktop: 0,
                unit: {
                    Desktop: "px",
                },
            },
        },
        innerBlocks: [
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 25,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 75,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 75,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 25,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
        ],
        scope: ["block"],
    },
    {
        name: "100_33_33_33",
        icon: rowIcons["100_33_33_33"],
        attributes: {
            variationSelected: true,
            direction: { Desktop: "row" },
            wrapItems: { Desktop: "wrap" },
            columnGutter: {
                Desktop: 0,
                unit: {
                    Desktop: "px",
                },
            },
        },
        innerBlocks: [
            [
                "premium/container",
                {
                    variationSelected: true,
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 33.33,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 33.33,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 33.334,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
        ],
        scope: ["block"],
    },
    {
        name: "33-33-33_33-33-33",
        icon: rowIcons["33-33-33_33-33-33"],
        attributes: {
            variationSelected: true,
            direction: { Desktop: "row" },
            wrapItems: { Desktop: "wrap" },
            columnGutter: {
                Desktop: 0,
                unit: {
                    Desktop: "px",
                },
            },
        },
        innerBlocks: [
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 33.33,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 33.33,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 33.33,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 33.33,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 33.33,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
            [
                "premium/container",
                {
                    variationSelected: true,
                    colWidth: {
                        Desktop: 33.33,
                        Mobile: 100,
                        unit: {
                            Desktop: "%",
                            Mobile: "%",
                        },
                    },
                },
            ],
        ],
        scope: ["block"],
    },
];

export default variations;
