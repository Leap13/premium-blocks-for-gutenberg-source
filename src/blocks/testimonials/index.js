/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";
/**
 * Internal dependencies
 */
import { testimonials } from "../../../assets/js/minified/settings.min.js";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import edit from "./edit";
import save from "./save";
import deprecatedContent from "./deprecated";

registerBlockType("premium/testimonial", {
    icon: PBG_Block_Icons.testimonials,
    supports: {
        inserter: testimonials,
        PBGMetadata: true,
    },
    example: {},
    edit: edit,
    save: save,
    deprecated: deprecatedContent,
});
