/**
 * WordPress dependencies
 */
import { registerBlockType } from "@wordpress/blocks";

/**
 * Internal dependencies
 */
import edit from "./edit";
import save from "./save";
import deprecated from "./deprecated";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import { Modal } from "../../../assets/js/minified/settings.min.js";

registerBlockType("premium/modal", {
    icon: PBG_Block_Icons.modal,
    supports: {
        inserter: Modal,
        PBGMetadata: true,
    },

    edit: edit,
    save: save,
    deprecated,
});
