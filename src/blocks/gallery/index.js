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
import { gallery } from "../../../assets/js/settings";

registerBlockType("premium/gallery", {
    icon: PBG_Block_Icons.gallery,
    keywords: ["images", "photos"],
    supports: {
        inserter: gallery,
    },
    example: {
        attributes: {
            cover: `${PremiumBlocksSettings.plugin_url}/assets/img/blocks-preview/gallery.png`,
        },
    },
    edit: edit,
    save: save,
});
