/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";

/**
 * Internal dependencies
 */
import json from "../../../blocks-config/counter/block.json";
import edit from "./edit";
import save from "./save";
import deprecated from "./deprecated";
import PBG_Block_Icons from "../../../assets/icons/block-icons";

const { name } = json;

registerBlockType(name, {
    ...json,

    icon: PBG_Block_Icons?.counter_icon,


    edit,
    save,
    deprecated,
});
