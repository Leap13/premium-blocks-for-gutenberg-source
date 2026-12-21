/**
 * WordPress dependencies
 */
import { registerBlockType } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";

/**
 * Internal dependencies
 */
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import json from "./block.json";
import edit from "./edit";
import save from "./save";

registerBlockType("premium/switcher-child", {
    ...json,
    icon: PBG_Block_Icons.content_switcher,
    supports: {
        PBGMetadata: true,
    },

    edit,
    save,
});
