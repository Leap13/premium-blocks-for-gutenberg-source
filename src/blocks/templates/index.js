import { registerBlockType } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import edit from "./edit";
import PBG_Block_Icons from "../../../assets/icons/block-icons";

registerBlockType("premium/templates", {
    title: __("Templates", "premium-blocks-for-gutenberg"),
    icon: PBG_Block_Icons.templates,
    category: "premium-blocks",
    description: __(
        "Add a templates button to open the templates modal.",
        "premium-blocks-for-gutenberg"
    ),
    apiVersion: 3,
    keywords: [
        __("templates", "premium-blocks-for-gutenberg"),
        __("library", "premium-blocks-for-gutenberg"),
        __("patterns", "premium-blocks-for-gutenberg"),
    ],
    supports: {
        inserter: true,
        html: false,
        customClassName: false,
        anchor: false,
    },
    example: {},
    edit,
    save: () => null,
});
