/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";
/**
 * Internal dependencies
 */
import { person } from "../../../assets/js/minified/settings.min.js";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import save from "./save";
import edit from "./edit";
import deprecated from "./deprecated";

registerBlockType("premium/person", {
    icon: PBG_Block_Icons.team,
    supports: {
        inserter: person,
        PBGMetadata: true,
    },

    example: {},
    edit: edit,
    save: save,
    deprecated: deprecated,
});
