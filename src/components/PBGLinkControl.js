/**
 * WordPress dependencies
 */
import { LinkControl } from "@wordpress/block-editor";
import { __ } from "@wordpress/i18n";

/**
 * Internal dependencies
 */
import PBGToggleControl from "./PBGToggleControl";

function PBGLinkControl({
    value,
    onChange,
    target,
    onChangeTarget,
    follow,
    onChangeFollow,
    help,
    showTarget = true,
    showFollow = true,
}) {
    return (
        <div className="pbg-link-control premium-blocks__base-control">
            <header>
                <span className="premium-control-title">
                    {__("URL", "premium-blocks-for-gutenberg")}
                </span>
            </header>
            <div className="premium-blocks__base-control">
                <LinkControl
                    value={{ url: value }}
                    onChange={({ url }) => onChange(url || undefined)}
                    settings={[]} // The Url only.a
                    forceIsEditingLink={!value}
                    onRemove={() => onChange(undefined)}
                    onCancel={() => onChange(undefined)}
                />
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
            </div>
            {help && <p className="pbg-help-message">{help}</p>}
        </div>
    );
}

export default PBGLinkControl;
