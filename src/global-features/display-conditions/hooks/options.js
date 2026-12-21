/**
 * Wordpress Dependencies
 */
import { __ } from "@wordpress/i18n";
import { addFilter } from "@wordpress/hooks";
import { Fragment } from "react";
import { createHigherOrderComponent } from "@wordpress/compose";
import { InspectorControls } from "@wordpress/block-editor";
/**
 * PBG Dependencies
 */
import { PBGAdvancedInspectorControls } from "@pbg/components";
/**
 * Internal Dependencies
 */
import Options from "../components/options";
import { isPremiumBlock } from "../../helpers/helpers";

const DisplayConditions = createHigherOrderComponent((BlockAdvancedTab) => {
    return (props) => {
        const { attributes, setAttributes } = props;
        const {
            displayConditions = {
                enabled: false,
                operator: "and",
                conditions: [],
            },
        } = attributes;

        const changeHandler = (value) => {
            setAttributes({
                displayConditions: {
                    ...displayConditions,
                    ...value,
                },
            });
        };

        return (
            <Fragment>
                <BlockAdvancedTab {...props} />
                <PBGAdvancedInspectorControls>
                    <Options
                        value={displayConditions}
                        onChange={changeHandler}
                    />
                </PBGAdvancedInspectorControls>
            </Fragment>
        );
    };
});

addFilter("Pbg.AdvancedTab", "pbg/display-conditions", DisplayConditions, 10);

const DisplayConditionsControl = createHigherOrderComponent((BlockEdit) => {
    return (props) => {
        const { attributes, setAttributes, name } = props;
        const {
            displayConditions = {
                enabled: false,
                operator: "and",
                conditions: [],
            },
        } = attributes;

        // Only show display conditions in inspector for non-premium blocks
        // Premium blocks will have display conditions in the advanced tab
        const shouldShowInInspector = !isPremiumBlock(name);

        return (
            <Fragment>
                <BlockEdit {...props} />
                {shouldShowInInspector && (
                    <InspectorControls>
                        <Options
                            icon={true}
                            value={displayConditions}
                            onChange={(value) =>
                                setAttributes({
                                    displayConditions: {
                                        ...displayConditions,
                                        ...value,
                                    },
                                })
                            }
                        />
                    </InspectorControls>
                )}
            </Fragment>
        );
    };
}, "DisplayConditionsControl");

addFilter(
    "editor.BlockEdit",
    "pbg/display-conditions-attribute",
    DisplayConditionsControl,
    100001
);
