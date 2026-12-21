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
import deprecated from "./deprecated";

registerBlockType("premium/form-textarea", {
    ...json,
    icon: PBG_Block_Icons.form_textarea,
    supports: {
        PBGMetadata: true,
    },
    /**
     * @see ./edit.js
     */
    edit,
    /**
     * @see ./save.js
     */
    save,
    deprecated,
});
