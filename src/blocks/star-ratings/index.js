/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";

/**
 * Internal dependencies
 */
import edit from "./edit";
import save from "./save";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import { starRatings } from "../../../assets/js/minified/settings.min.js";

registerBlockType("premium/star-ratings", {
    title: __("Star Ratings", "premium-blocks-for-gutenberg"),
    icon: PBG_Block_Icons.starRatings,
    supports: {
        inserter: starRatings,
        PBGMetadata: true,
    },
    example: {},
    edit,
    save,
});