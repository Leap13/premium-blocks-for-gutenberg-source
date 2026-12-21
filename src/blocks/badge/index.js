/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";
/**
 * Internal dependencies
 */
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import json from "../../../blocks-config/badge/block.json";
import edit from "./edit";
import save from "./save";
import deprecated from "./deprecated";

const { name } = json;

registerBlockType(name, {
    ...json,

    icon: PBG_Block_Icons?.badge_icon,


    edit,
    save,
    deprecated,
});
