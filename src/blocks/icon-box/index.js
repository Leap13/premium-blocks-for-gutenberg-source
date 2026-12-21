/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";
/**
 * Internal dependencies
 */
import edit from "./edit";
import save from "./save";
import Icons from "./icons";
import deprecatedContent from "./deprecated";
import { iconBox } from "../../../assets/js/minified/settings.min.js";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import { generateUniqueId } from "./variations";

registerBlockType("premium/icon-box", {
    icon: PBG_Block_Icons.icon_box,
    supports: {
        inserter: iconBox,
        PBGMetadata: true,
    },


    example: {
        attributes: {
            showVariation: false,
            variation: {
                name: "default",
                description: __("Style1"),
                isDefault: true,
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
                                "dashicons star-filled",
                                "premium-blocks-for-gutenberg",
                            ),
                            iconSize: {
                                type: "object",
                                default: {
                                    Desktop: "45",
                                    Tablet: "",
                                    Mobile: "",
                                    unit: {
                                        Desktop: "px",
                                        Tablet: "px",
                                        Mobile: "px",
                                    },
                                },
                                isStyle: true,
                            },
                            vUniqueId: generateUniqueId("premium/icon", 1),
                        },
                    ],
                    [
                        "premium/text",
                        {
                            vUniqueId: generateUniqueId("premium/text", 2),
                            textTag: "h3",
                            text: __(
                                "Premium Icon Box",
                                "premium-blocks-for-gutenberg",
                            ),
                            typography: {
                                fontWeight: "800",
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
                                    Desktop: "20",
                                    Tablet: "",
                                    Mobile: "",
                                    unit: {
                                        Desktop: "px",
                                        Tablet: "px",
                                        Mobile: "px",
                                    },
                                },
                            },
                        },
                    ],
                    [
                        "premium/text",
                        {
                            vUniqueId: generateUniqueId("premium/text", 3),
                            textTag: "p",
                            text: __(
                                "From your Gutenberg editor, manage typography, colors, spacing, and more – all at once, for a consistent and cohesive WordPress website aesthetic.",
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
                scope: ["block"],
            },
        },
    },
    edit: edit,
    save: save,
    deprecated: deprecatedContent,
});
