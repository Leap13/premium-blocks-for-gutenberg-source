/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";
/**
 * Internal dependencies
 */
import { fancyText } from "../../../assets/js/minified/settings.min.js";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import edit from "./edit";
import save from "./save";
import deprecated from "./deprecated";

registerBlockType("premium/fancy-text", {
    icon: PBG_Block_Icons.fancyText,
    supports: {
        inserter: fancyText,
        PBGMetadata: true,
    },

    example: {},
    edit: edit,
    save: save,
    deprecated: deprecated,
});
