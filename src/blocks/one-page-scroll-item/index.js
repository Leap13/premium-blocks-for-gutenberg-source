/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";

/**
 * Internal dependencies
 */
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import json from "../../../blocks-config/one-page-scroll-item/block.json";
import edit from "./edit";
import save from "./save";

const { name } = json;

registerBlockType(name, {
    ...json,
    /**
     * @see ./edit.js
     */
    icon: PBG_Block_Icons?.list_item_icon,
    edit,
    save,
});
