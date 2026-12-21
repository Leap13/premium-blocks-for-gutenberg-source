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
import deprecatedContent from "./deprecated";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import { icon } from "../../../assets/js/minified/settings.min.js";

registerBlockType("premium/icon", {
    title: __("Icon", "premium-blocks-for-gutenberg"),
    icon: PBG_Block_Icons.icon,
    supports: {
        inserter: icon,
        PBGMetadata: true,
    },
    example: {
        attributes: {
            wrapPadding: {
                Desktop: {
                    top: "100",
                    right: "50",
                    bottom: "100",
                    left: "50",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
                link: true,
            },
            containerBorder: {
                borderColor: "#DDD",
                borderType: "solid",
                borderRadius: {
                    Desktop: {
                        top: "",
                        right: "",
                        bottom: "",
                        left: "",
                    },
                    Tablet: {
                        top: "",
                        right: "",
                        bottom: "",
                        left: "",
                    },
                    Mobile: {
                        top: "",
                        right: "",
                        bottom: "",
                        left: "",
                    },
                    link: true,
                },
                borderWidth: {
                    Desktop: {
                        top: "1",
                        right: "1",
                        bottom: "1",
                        left: "1",
                    },
                    Tablet: {
                        top: "",
                        right: "",
                        bottom: "",
                        left: "",
                    },
                    Mobile: {
                        top: "",
                        right: "",
                        bottom: "",
                        left: "",
                    },
                    link: true,
                },
            },
        },
    },
    edit,
    save,
    deprecated: deprecatedContent,
});
