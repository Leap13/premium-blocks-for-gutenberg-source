/**
 * WordPress dependencies
 */
import {
    LinkControl as _LinkControl, // eslint-disable-line @wordpress/no-unsafe-wp-apis
} from "@wordpress/block-editor";
import { __ } from "@wordpress/i18n";

/**
 * Internal dependencies
 */
import PBGToggleControl from "./PBGToggleControl";

const LinkControl = ({
    value,
    onChange,
    target,
    onChangeTarget,
    follow,
    onChangeFollow,
    help,
    showTarget = true,
    showFollow = true,
}) => {
    return (
        <div className="premium-blocks__base-control">
            <span className="premium-control-title">
                {__("URL", "premium-blocks-for-gutenberg")}
            </span>
            <div className="premium-blocks-link__control">
                <_LinkControl
                    value={{ url: value }}
                    onChange={({ url }) => onChange(url)}
                    settings={[]} // The Url only.a
                    forceIsEditingLink={!value}
                    onRemove={() => {
                        onChange("");
                    }}
                    onCancle={() => onChange("")}
                />
            </div>
            {showTarget && (
                <PBGToggleControl
                    label={__(
                        "Open link in new tab",
                        "premium-blocks-for-gutenberg",
                    )}
                    checked={target}
                    onChange={(newValue) => onChangeTarget(newValue)}
                />
            )}
            {showFollow && (
                <PBGToggleControl
                    label={__("No Follow", "premium-blocks-for-gutenberg")}
                    checked={follow}
                    onChange={(newValue) => onChangeFollow(newValue)}
                />
            )}
            <span className="premium-blocks-link-control-help">{help}</span>
        </div>
    );
};

export default LinkControl;
