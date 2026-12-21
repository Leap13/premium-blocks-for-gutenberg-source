/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";
/**
 * Internal dependencies
 */
import edit from "./edit";
import save from "./save";
import deprecated from "./deprecated";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import { tabs } from "../../../assets/js/minified/settings.min.js";

registerBlockType("premium/tabs", {
    title: __("Tabs", "premium-blocks-for-gutenberg"),
    supports: {
        inserter: tabs,
        anchor: true,
        align: ["wide"],
    },
    example: {},
    icon: PBG_Block_Icons?.tabs,
    edit,
    save,
    deprecated,
});
