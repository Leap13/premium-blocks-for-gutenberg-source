/**
 * WordPress dependencies
 */
import { registerBlockType } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";

/**
 * Internal dependencies
 */
import edit from "./edit";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import json from "../../../blocks-config/instagram-feed-posts/block.json";

const { name } = json;

registerBlockType(name, {
    icon: PBG_Block_Icons?.instagram_feed_posts_icon,

    supports: {
        PBGMetadata: true,
    },


    edit,
    save: () => null,
});
