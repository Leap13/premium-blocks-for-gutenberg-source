/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";
/**
 * Internal dependencies
 */
import edit from "./edit";
import deprecatedContent from "./deprecated";
import PBG_Block_Icons from "../../../../assets/icons/block-icons";
import { postGrid } from "../../../../assets/js/minified/settings.min.js";

registerBlockType("premium/post-grid", {
    icon: PBG_Block_Icons.post_grid,
    keywords: [
        __("post", "premium-blocks-for-gutenberg"),
        __("Grid", "premium-blocks-for-gutenberg"),
    ],
    supports: {
        inserter: postGrid,
        PBGMetadata: true,
    },
    example: {
        attributes: {
            cover: `${PremiumBlocksSettings.plugin_url}/assets/img/blocks-preview/post-grid.png`,
        },
    },
    edit,
    save: () => null,
    deprecated: deprecatedContent,
});
