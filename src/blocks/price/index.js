/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";
/**
 * Internal dependencies
 */
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import json from "../../../blocks-config/price/block.json";
import edit from "./edit";
import save from "./save";
import deprecatedContent from "./deprecated";

const { name } = json;

registerBlockType(name, {
    ...json,

    icon: PBG_Block_Icons?.price_icon,
    supports: {
        PBGMetadata: true,
    },


    edit,
    save,
    deprecated: deprecatedContent,
});
