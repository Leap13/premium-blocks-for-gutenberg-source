/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";
/**
 * Internal dependencies
 */
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import json from "../../../blocks-config/button/block.json";
import edit from "./edit";
import save from "./save";
import deprecatedContent from "./deprecated";

const { name } = json;

registerBlockType(name, {
    ...json,
    icon: PBG_Block_Icons.single_button,
    supports: {
        PBGMetadata: true,
    },
    __experimentalLabel(attributes, { context }) {
        const { metadata, btnText } = attributes;
        const customName = metadata?.name;
		const hasContent = btnText?.trim().length > 0;

		if ( context === 'list-view' && ( customName || hasContent ) ) {
			return customName || btnText;
		}
    },
    edit: edit,
    save: save,
    deprecated: deprecatedContent,
});
