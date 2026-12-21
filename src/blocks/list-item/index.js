/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";
/**
 * Internal dependencies
 */
import json from "../../../blocks-config/list-item/block.json";
import edit from "./edit";
import save from "./save";
import deprecated from "./deprecated";
import PBG_Block_Icons from "../../../assets/icons/block-icons";

const { name } = json;

registerBlockType(name, {
    ...json,
    icon: PBG_Block_Icons?.list_item_icon,
    __experimentalLabel(attributes, { context }) {
        const { metadata, title } = attributes;
      	const customName = metadata?.name;
		const hasContent = title?.trim().length > 0;

		// In the list view, use the block's content as the label.
		// If the content is empty, fall back to the default label.
		if ( context === 'list-view' && ( customName || hasContent ) ) {
			return customName || title;
		}

    },
    edit,
    save,
    deprecated,
});
