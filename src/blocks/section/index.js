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
import { section } from "../../../assets/js/minified/settings.min.js";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import deprecatedContent from "./deprecated";

registerBlockType("premium/section", {
    title: __("Section", "premium-blocks-for-gutenberg"),

    icon: PBG_Block_Icons.section,
    supports: {
        inserter: section,
        PBGMetadata: true,
    },


    example: {
        attributes: {
            minHeight: 200,
        },
    },
    edit,
    save,
    deprecated: deprecatedContent,
});
