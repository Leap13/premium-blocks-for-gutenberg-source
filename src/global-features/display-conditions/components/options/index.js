/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import {
    AdvancedPanel,
    PBGSelectControl,
    PBGToggleControl,
    Icons,
} from "@pbg/components";
/**
 * Internal dependencies
 */
import Conditions from "../conditions";

const Options = ({ value, onChange, icon }) => {
    const { enabled, operator, conditions } = value;

    return (
        <AdvancedPanel
            title={__("Display Conditions", "premium-blocks-for-gutenberg")}
            className="premium-panel-body"
            panelName={"pbg-condition-general"}
            icon={icon && Icons.pbBadge}
        >
            <PBGToggleControl
                label={__(
                    "Enable Display Condition",
                    "premium-blocks-for-gutenberg"
                )}
                checked={enabled}
                onChange={(enabled) => onChange({ enabled })}
            />
            {enabled && (
                <>
                    <p className="premium-blocks-description-message">
                        {__(
                            "This feature works on the live page only. Content displays based on the selected Operator.",
                            "premium-blocks-for-gutenberg"
                        )}
                    </p>
                    <PBGSelectControl
                        label={__("Operator", "premium-blocks-for-gutenberg")}
                        options={[
                            {
                                label: __(
                                    "All Conditions Are Met",
                                    "premium-blocks-for-gutenberg"
                                ),
                                value: "and",
                            },
                            {
                                label: __(
                                    "Any Condition is Met",
                                    "premium-blocks-for-gutenberg"
                                ),
                                value: "or",
                            },
                        ]}
                        value={operator}
                        onChange={(operator) => onChange({ operator })}
                    />
                    <div>
                        <Conditions
                            conditions={conditions}
                            onChange={(conditions) => onChange({ conditions })}
                        />
                    </div>
                </>
            )}
        </AdvancedPanel>
    );
};

export default Options;
