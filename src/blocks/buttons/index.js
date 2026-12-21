/**
 * Wordpress depdencnies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";
/**
 * Internal dependencies
 */
import { buttons } from "../../../assets/js/minified/settings.min.js";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import edit from "./edit";
import save from "./save";
import deprecatedContent from "./deprecated";

registerBlockType("premium/buttons", {
    title: __("Buttons", "premium-blocks-for-gutenberg"),
    icon: PBG_Block_Icons.button,
    supports: {
        inserter: buttons,
        PBGMetadata: true,
        /**
         * The flex-layout ensures compatibility with the GeneratePress theme.
         * It is necessary to override theme-specific styles that might interfere with the button positioning.
         */
        layout: {
            allowSwitching: false,
            allowInheriting: false,
            allowEditing: false,
            default: {
                type: "flex",
            },
        },
    },
    example: {},
    edit: edit,
    save: save,
    deprecated: deprecatedContent,
});
