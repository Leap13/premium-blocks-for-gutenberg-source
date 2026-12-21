/**
 * WordPress dependencies
 */
import { registerBlockType } from "@wordpress/blocks";
/**
 * Internal dependencies
 */
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import metadata from "./block.json";
import edit from "./edit";
import save from "./save";

registerBlockType("premium/accordion-item", {
    icon: PBG_Block_Icons?.accordion_item_icon,
    ...metadata,
    edit,
    save,
});
