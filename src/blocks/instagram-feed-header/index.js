/**
 * WordPress dependencies
 */
import { registerBlockType } from "@wordpress/blocks";

/**
 * Internal dependencies
 */
import edit from "./edit";
import save from "./save";
import deprecated from "./deprecated";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import json from "../../../blocks-config/instagram-feed-header/block.json";

const { name } = json;

registerBlockType(name, {
    icon: PBG_Block_Icons?.instagram_feed_header_icon,
    supports: {
        PBGMetadata: true,
    },
    edit,
    save,
    deprecated,
});
