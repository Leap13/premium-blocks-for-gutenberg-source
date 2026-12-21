/**
 * WordPress dependencies
 */
import { registerBlockType } from "@wordpress/blocks";

/**
 * Internal dependencies
 */
import edit from "./edit";
import save from "./save";
import deprecatedContent from "./deprecated";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import { countUp } from "../../../assets/js/minified/settings.min.js";

registerBlockType("premium/countup", {
    icon: PBG_Block_Icons.countup,
    supports: {
        inserter: countUp,
        PBGMetadata: true,
    },


    edit: edit,
    save: save,
    deprecated: deprecatedContent,
});
