/**
 * Wordpress dependencies
 */
import { registerBlockType } from "@wordpress/blocks";

/**
 * Internal dependencies
 */
import { offCanvas } from "../../../assets/js/minified/settings.min.js";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import edit from "./edit";
import save from "./save";
import deprecated from "./deprecated.js";

registerBlockType("premium/off-canvas", {
    icon: PBG_Block_Icons?.offCanvas,
    supports: {
        inserter: offCanvas,
    },
    edit: edit,
    save: save,
    deprecated,
});
