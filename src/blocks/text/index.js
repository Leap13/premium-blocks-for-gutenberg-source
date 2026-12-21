/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";
/**
 * Internal dependencies
 */
import json from "../../../blocks-config/text/block.json";
import edit from "./edit";
import save from "./save";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import { text } from "../../../assets/js/minified/settings.min.js";
import deprecatedContent from "./deprecated";

const { name } = json;

registerBlockType(name, {
    ...json,
    /**
     * @see ./edit.js
     */

    icon: PBG_Block_Icons?.text_icon,
    example: {
        attributes: {
            text: "Premium Blocks for Gutenberg is a powerful WordPress plugin that extends the functionality of the Gutenberg editor, offering a wide range of premium blocks to enhance your website design and content creation.",
            typography: {
                fontWeight: "Default",
                fontStyle: "",
                letterSpacing: {
                    Desktop: "",
                    Tablet: "",
                    Mobile: "",
                    unit: "px",
                },
                fontFamily: "",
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
            border: {
                borderColor: "#DDD",
                borderType: "solid",
                borderRadius: {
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
                    link: true,
                },
                borderWidth: {
                    Desktop: {
                        top: "1px",
                        right: "1px",
                        bottom: "1px",
                        left: "1px",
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
                    link: true,
                },
            },
            padding: {
                Desktop: {
                    top: "50",
                    right: "50",
                    bottom: "50",
                    left: "50",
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
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
                link: true,
            },
        },
    },
    supports: {
        inserter: text,
        PBGMetadata: true,
    },
    edit,
    save,
    deprecated: deprecatedContent,
});
