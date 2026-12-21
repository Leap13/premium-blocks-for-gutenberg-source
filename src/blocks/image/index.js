/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";
/**
 * Internal dependencies
 */
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import { image } from "../../../assets/js/minified/settings.min.js";
import json from "./block.json";
import edit from "./edit";
import save from "./save";
import deprecatedContent from "./deprecated";

registerBlockType("premium/image", {
    ...json,
    /**
     * @see ./edit.js
     */
    icon: PBG_Block_Icons?.image,
    supports: {
        inserter: image,
        PBGMetadata: true,
    },
    __experimentalLabel(attributes, { context }) {
        const { metadata } = attributes;
        const customName = metadata?.name;
        if ( context === 'list-view' && ( customName) ) {
            return customName ;
        }
    

		if ( context === 'accessibility' ) {
			const { caption, alt, url } = attributes;

			if ( ! url ) {
				return __( 'Empty' );
			}

			if ( ! alt ) {
				return caption || '';
			}

			// This is intended to be read by a screen reader.
			// A period simply means a pause, no need to translate it.
			return alt + ( caption ? '. ' + caption : '' );
		}

    },

    example: {
        attributes: {
            cover: `${PremiumBlocksSettings.plugin_url}/assets/img/blocks-preview/image.png`,
        },
    },
    edit,
    save,
    deprecated: deprecatedContent,
});
