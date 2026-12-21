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
import { postCarousel } from "../../../../assets/js/minified/settings.min.js";

// Register the block
registerBlockType("premium/post-carousel", {
    icon: PBG_Block_Icons.post_carousel,
    description: __(
        "Display your posts in a sliding carousel layout.",
        "premium-blocks-for-gutenberg",
    ),
    keywords: [
        __("post", "premium-blocks-for-gutenberg"),
        __("carousel", "premium-blocks-for-gutenberg"),
    ],
    supports: {
        inserter: postCarousel,
        PBGMetadata: true,
    },


    example: {
        attributes: {
            cover: `${PremiumBlocksSettings.plugin_url}/assets/img/blocks-preview/post-carousel.png`,
        },
    },
    edit,
    save: () => null,
    deprecated: deprecatedContent,
});
