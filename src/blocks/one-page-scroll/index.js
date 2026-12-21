/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";
/**
 * Internal dependencies
 */
import { onePageScroll } from "../../../assets/js/minified/settings.min.js";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import edit from "./edit";
import save from "./save";

registerBlockType("premium/one-page-scroll", {
    icon: PBG_Block_Icons?.onePageScroll,
    supports: {
        inserter: onePageScroll,
    },
    edit,
    save,
});
