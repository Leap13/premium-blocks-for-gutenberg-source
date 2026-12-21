/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";

/**
 * Internal dependencies
 */
import edit from "./edit";
import save from "./save";
import deprecatedContent from "./deprecated";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import { banner } from "../../../assets/js/minified/settings.min.js";

registerBlockType("premium/banner", {
    icon: PBG_Block_Icons.banner,
    supports: {
        inserter: banner,
        PBGMetadata: true,
    },

    example: {
        attributes: {
            cover: `${PremiumBlocksSettings.plugin_url}/assets/img/blocks-preview/banner.png`,
        },
    },
    edit,
    save,
    deprecated: deprecatedContent,
});
