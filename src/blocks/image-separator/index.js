/**
 * WordPress dependencies
 */
import { registerBlockType } from "@wordpress/blocks";

/**
 * Internal dependencies
 */
import save from "./save";
import edit from "./edit";
import deprecated from "./deprecated";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import { imageSeparator } from "../../../assets/js/minified/settings.min.js";

registerBlockType("premium/image-separator", {
    icon: PBG_Block_Icons.image_separator,
    example: {
        attributes: {
            cover: `${PremiumBlocksSettings.plugin_url}/assets/img/blocks-preview/image-separator.png`,
        },
    },
    supports: {
        inserter: imageSeparator,
        PBGMetadata: true,
    },

    edit,
    save,
    deprecated,
});
