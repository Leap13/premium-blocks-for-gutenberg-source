/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
/**
 * Internal dependencies
 */
import Icons from "./icons";

const Variations = [
    {
        name: "classic",
        description: __("Classic"),
        pickerTitle: __("Classic"),
        icon: Icons.default,
        attributes: {
            style: "classic",
        },
        scope: ["block"],
    },
    {
        name: "banner",
        description: __("Banner"),
        pickerTitle: __("banner"),
        icon: Icons.banner,
        attributes: {
            style: "banner",
            displayPostImage: true,
        },
        scope: ["block"],
    },
    {
        name: "Modern",
        description: __("Modern"),
        pickerTitle: __("Modern"),
        icon: Icons.modern,
        attributes: {
            style: "modern",
        },
        scope: ["block"],
    },
    {
        name: "Card",
        description: __("Card"),
        pickerTitle: __("Card"),
        icon: Icons.card,
        attributes: {
            style: "cards",
        },
        scope: ["block"],
    },
];

export default Variations;
