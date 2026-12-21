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
import PBG_Block_Icons from "../../../assets/icons/block-icons";

registerBlockType("premium/tab-item", {
    title: __("Tab Item", "premium-blocks-for-gutenberg"),
    parent: ["premium/tabs"],
    icon: PBG_Block_Icons?.my_block_icon,
    edit,
    save,
});
