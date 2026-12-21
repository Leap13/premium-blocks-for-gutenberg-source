/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";

/**
 * Internal dependencies
 */
import edit from "./edit";
import save from "./save";
import deprecated from "./deprecated";
import { contentSwitcher } from "../../../assets/js/minified/settings.min.js";
import PBG_Block_Icons from "../../../assets/icons/block-icons";

/**
 * Register Content Switcher block
 */
registerBlockType("premium/content-switcher", {
    supports: {
        inserter: contentSwitcher,
        PBGMetadata: true,
    },

    example: {
        attributes: {
            firstLabel: "Wordpress",
            secondLabel: "Gutenberg",
            containerPadding: {
                Desktop: {
                    top: "10",
                    right: "10",
                    bottom: "10",
                    left: "10",
                },
                unit: {
                    Desktop: "px",
                },
                link: true,
            },
            containerborder: {
                borderColor: "#DDD",
                borderType: "solid",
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
            firstLabelTypography: {
                fontWeight: "800",
                fontFamily: "Default",
                fontSize: {
                    Desktop: "24",
                    unit: {
                        Desktop: "px",
                    },
                },
            },
            secondLabelTypography: {
                fontWeight: "800",
                fontFamily: "Default",
                fontSize: {
                    Desktop: "24",
                    unit: {
                        Desktop: "px",
                    },
                },
            },
            controllerOneBackground: {
                backgroundType: "solid",
                backgroundColor: "#000",
            },
        },
    },
    icon: PBG_Block_Icons.content_switcher,
    edit,
    save,
    deprecated,
});
