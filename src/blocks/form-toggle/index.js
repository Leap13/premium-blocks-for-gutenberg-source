/**
 * WordPress dependencies
 */
import { registerBlockType } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";

/**
 * Internal dependencies
 */
import "./style.scss";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import json from "./block.json";

/**
 * Internal dependencies
 */
import edit from "./edit";
import save from "./save";

registerBlockType("premium/form-toggle", {
    ...json,
    icon: PBG_Block_Icons.form_toggle,
    supports: {
        PBGMetadata: true,
    },
    /**
     *
     * @see ./edit.js
     */
    edit,
    /**
     * @see ./save.js
     */
    save,
});
