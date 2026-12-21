/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";
/**
 * Internal dependencies
 */
import save from "./save";
import edit from "./edit";
import deprecated from "./deprecated";
import json from "../../../blocks-config/heading/block.json";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import { heading } from "../../../assets/js/minified/settings.min.js";

const { name } = json;

registerBlockType(name, {
    ...json,
    icon: PBG_Block_Icons.heading,
    supports: {
        ...json.supports,
        inserter: heading,
        PBGMetadata: true,
    },
    __experimentalLabel(attributes, { context }) {
        const { metadata, title } = attributes;
        const customName = metadata?.name;
        const hasContent = title?.trim().length > 0;

        if (context === "list-view" && (customName || hasContent)) {
            return customName || title;
        }

    },
    example: {
        attributes: {
            titlePadding: {
                Desktop: {
                    top: "150",
                    right: "150",
                    bottom: "150",
                    left: "150",
                },
                unit: {
                    Desktop: "px",
                },
                link: true,
            },
            titleTypography: {
                fontWeight: "900",
                fontFamily: "Default",
                fontSize: {
                    Desktop: "32",
                    unit: {
                        Desktop: "px",
                    },
                },
            },
            titleBorder: {
                borderType: "solid",
                borderColor: "#DDDDDD",
                borderWidth: {
                    Desktop: {
                        top: "1",
                        right: "1",
                        bottom: "1",
                        left: "1",
                    },
                    link: true,
                },
            },
            align: {
                Desktop: "center",
            },
        },
    },
    edit: edit,
    save: save,
    deprecated,
});
