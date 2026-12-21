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

/**
 * Internal dependencies
 */
import edit from "./edit";
import save from "./save";
import deprecatedContent from "./deprecated";

registerBlockType("premium/form", {
    icon: PBG_Block_Icons?.form,
    supports: {
        PBGMetadata: true,
    },
    example: {},
    /**
     * @see ./edit.js
     */
    edit,
    /**
     * @see ./save.js
     */
    save,
    deprecated: deprecatedContent,
});
