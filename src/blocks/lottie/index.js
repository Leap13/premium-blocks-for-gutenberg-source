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
import { lottie } from "../../../assets/js/minified/settings.min.js";
import deprecated from "./deprecated";
import PBG_Block_Icons from "../../../assets/icons/block-icons";

registerBlockType("premium/lottie", {
    icon: PBG_Block_Icons.lottie,
    supports: {
        inserter: lottie,
        PBGMetadata: true,
    },

    example: {},
    edit: edit,
    save: save,
    deprecated: deprecated,
});
