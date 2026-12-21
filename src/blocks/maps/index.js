/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";

/**
 * Internal dependencies
 */

import edit from "./edit";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import { maps } from "../../../assets/js/minified/settings.min.js";

registerBlockType("premium/maps", {
    icon: PBG_Block_Icons.maps,
    supports: {
        inserter: maps,
        PBGMetadata: true,
    },
    edit: edit,
    save: () => null,
});
