/**
 * External dependencies
 */

/**
 * Wordpress depedencies
 */
import { addFilter } from "@wordpress/hooks";
import { hasBlockSupport } from "@wordpress/blocks";

/**
 * Add animation attributes
 *
 * @param {Array} settings The block settings.
 * @return {Array} The block settings with animation added.
 */
export function blockMetadataAttribute(settings) {
    if (hasBlockSupport(settings, "PBGMetadata")) {
        settings.attributes = Object.assign(settings.attributes, {
            metadata: {
                type: "object",
                default: {
                    name: "",
                },
            },
        });

        const originalLabel = settings.__experimentalLabel;

        if ( originalLabel && typeof originalLabel == "function" ) {
		return settings;
	    }

        settings.__experimentalLabel = (attributes, { context }) => {
          

            const { metadata } = attributes;
            if (context === "list-view" && (metadata?.name ?? "") !== "") {
                return metadata.name;
            }
        };
    }

    return settings;
}

addFilter(
    "blocks.registerBlockType",
    "PBG/block-label",
    blockMetadataAttribute,
);
