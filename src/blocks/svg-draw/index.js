/**
 * WordPress dependencies
 */
import { registerBlockType } from "@wordpress/blocks";
/**
 * Internal dependencies
 */
import edit from "./edit";
import save from "./save";
import deprecatedContent from "./deprecated";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import { svgDraw } from "../../../assets/js/minified/settings.min.js";

registerBlockType("premium/svg-draw", {
    icon: PBG_Block_Icons.svg_draw,
    supports: {
        inserter: svgDraw,
        PBGMetadata: true,
    },
    example: {
        attributes: {
            containerBorder: {
                borderColor: "#DDDDDD",
                borderType: "solid",
                borderWidth: {
                    Desktop: {
                        top: 1,
                        right: 1,
                        bottom: 1,
                        left: 1,
                    },
                },
            },
        },
    },
    edit,
    save,
    deprecated: deprecatedContent,
});
