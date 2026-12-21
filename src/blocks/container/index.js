/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";
/**
 * Internal dependencies
 */
import edit from "./edit";
import Save from "./save";
import variations from "./variations";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import { container } from "../../../assets/js/minified/settings.min.js";
import deprecatedContent from "./deprecated";

registerBlockType("premium/container", {
    icon: PBG_Block_Icons.container,
    supports: {
        inserter: container,
        anchor: true,
        PBGMetadata: true,
    },

    variations,
    example: {},
    edit: edit,
    save: Save,
    deprecated: deprecatedContent,
});
