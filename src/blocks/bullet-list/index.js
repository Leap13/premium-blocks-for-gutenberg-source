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
import { bulletList } from "../../../assets/js/minified/settings.min.js";
import PBG_Block_Icons from "../../../assets/icons/block-icons";

registerBlockType("premium/bullet-list", {
    title: __("Bullet List", "premium-blocks-for-gutenberg"),
    icon: PBG_Block_Icons.bulletList,
    supports: {
        inserter: bulletList,
        PBGMetadata: true,
    },
    example: {},
    deprecated,
    edit,
    save,
});
