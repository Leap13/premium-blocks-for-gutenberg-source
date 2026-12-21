/**
 * WordPress dependencies
 */
import { registerBlockType } from "@wordpress/blocks";

/**
 * Internal dependencies
 */
import { accordion } from "../../../assets/js/minified/settings.min.js";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import edit from "./edit";
import save from "./save";
import deprecated from "./deprecated";

registerBlockType("premium/accordion", {
    icon: PBG_Block_Icons.accordion,
    supports: {
        inserter: accordion,
        PBGMetadata: true,
    },

    example: {},
    edit,
    save,
    deprecated,
});
