/**
 * Wordpress dependencies
 */
import { registerBlockType } from "@wordpress/blocks";

/**
 * Internal dependencies
 */
import edit from "./edit";
import save from "./save";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import json from "../../../blocks-config/instagram-feed/block.json";

const { name } = json;

registerBlockType(name, {
    icon: PBG_Block_Icons?.instagram_feed_icon,

    supports: {
        PBGMetadata: true,
    },


    edit,
    save,
});
