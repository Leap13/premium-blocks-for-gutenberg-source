/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";
/**
 * Internal dependencies
 */
import { dualHeading } from "../../../assets/js/minified/settings.min.js";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import edit from "./edit";
import save from "./save";
import deprecatedContent from "./deprecated";

registerBlockType("premium/dheading-block", {
    icon: PBG_Block_Icons.dualHeading,
    supports: {
        inserter: dualHeading,
        PBGMetadata: true,
    },


    example: {
        attributes: {
            align: {
                Desktop: "center",
            },
            firstTypography: {
                fontWeight: "900",
                fontFamily: "Default",
                fontSize: {
                    Desktop: "32",
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                    },
                },
            },
            secondTypography: {
                fontWeight: "900",
                fontFamily: "Default",
                fontSize: {
                    Desktop: "32",
                    unit: {
                        Desktop: "px",
                    },
                },
            },
            secondStyles: [
                {
                    secondColor: "#0085BA",
                },
            ],
            padding: {
                Desktop: {
                    top: "100",
                    right: "50",
                    bottom: "100",
                    left: "50",
                },
                unit: {
                    Desktop: "px",
                },
                link: true,
            },
            containerBorder: {
                borderType: "solid",
                borderColor: "#DDD",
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
        },
    },

    edit: edit,
    save: save,
    deprecated: deprecatedContent,
});
