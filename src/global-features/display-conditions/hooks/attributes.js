/**
 * WordPress dependencies
 */
import { addFilter } from "@wordpress/hooks";
import { createHigherOrderComponent } from "@wordpress/compose";

/**
 * Internal dependencies
 */

const addDisplayConditionsAttribute = (settings, name) => {
    if (typeof settings.attributes !== "undefined") {
        settings.attributes = {
            ...settings.attributes,
            displayConditions: {
                type: "object",
                default: {
                    enabled: false,
                    operator: "and",
                    conditions: [],
                },
            },
        };
        // Allow additional properties to prevent validation errors
        settings.attributes.additionalProperties = true;
    }
    return settings;
};

addFilter(
    "blocks.registerBlockType",
    "pbg/display-conditions-attribute",
    addDisplayConditionsAttribute,
    1000
);

const withClientId = createHigherOrderComponent((BlockEdit) => {
    return (props) => {
        const { attributes } = props;

        return <BlockEdit {...props} />;
    };
}, "withClientId");

addFilter(
    "editor.BlockEdit",
    "pbg/display-conditions-client-id",
    withClientId,
    100000
);
