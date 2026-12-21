/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { MediaPlaceholder } from "@wordpress/block-editor";
import {
    Button,
    ExternalLink,
    Modal,
    Placeholder,
} from "@wordpress/components";
import { Fragment, useState } from "@wordpress/element";
/**
 * Internal dependencies
 */
import { JsonUploadEnabled } from "@pbg/settings";
import PBG_Block_Icons from "../../../assets/icons/block-icons";

const IS_JSON_ALLOWED = JsonUploadEnabled == 1 ? true : false;

const LottiePlaceholder = ({ className, onSelectURL, onSelect, value }) => {
    const [url, setURL] = useState(value ?? "");
    const [isOpen, setOpen] = useState(false);

    const onChangeValue = (e) => {
        e?.preventDefault();

        return onSelectURL(url);
    };

    if (IS_JSON_ALLOWED) {
        return (
            <MediaPlaceholder
                labels={{
                    title: __(
                        "Premium Lottie Animation",
                        "premium-blocks-for-gutenberg",
                    ),
                    instructions: __(
                        "Add Lottie animations and files to your website. You can see sample Lottie animations",
                        "premium-blocks-for-gutenberg",
                    ),
                }}
                icon={PBG_Block_Icons.lottie}
                accept={["application/json"]}
                allowedTypes={["application/json"]}
                value={value}
                onSelectURL={onSelectURL}
                onSelect={onSelect}
            />
        );
    }

    return (
        <Fragment>
            <Placeholder
                className={className}
                icon={PBG_Block_Icons.lottie}
                label={__(
                    "Premium Lottie Animation",
                    "premium-blocks-for-gutenberg",
                )}
                instructions={__(
                    "Add Lottie animations and files to your website.",
                    "premium-blocks-for-gutenberg",
                )}
            >
                <form onSubmit={onChangeValue}>
                    <input
                        type="url"
                        value={url}
                        className="components-placeholder__input"
                        aria-label={__(
                            "Lottie",
                            "premium-blocks-for-gutenberg",
                        )}
                        placeholder={__(
                            "Enter URL to embed here…",
                            "premium-blocks-for-gutenberg",
                        )}
                        onChange={(e) => setURL(e.target.value)}
                    />
                    <Button variant="primary" disabled={!url} type="submit">
                        {__("Embed", "premium-blocks-for-gutenberg")}
                    </Button>

                    <Button variant="secondary" onClick={() => setOpen(true)}>
                        {__("Upload", "premium-blocks-for-gutenberg")}
                    </Button>
                </form>
            </Placeholder>
            {isOpen && (
                <Modal
                    title={__(
                        "Allow JSON Uploads",
                        "premium-blocks-for-gutenberg",
                    )}
                    closeLabel={__("Close", "premium-blocks-for-gutenberg")}
                    onRequestClose={() => setOpen(false)}
                    overlayClassName="wp-block-themeisle-blocks-lottie-modal"
                >
                    {__(
                        "This file type is not permitted for security reasons. Would you still like to enable JSON uploads?",
                        "premium-blocks-for-gutenberg",
                    )}
                    <br />
                    <br />
                    <ExternalLink
                        href={window.PremiumBlocksSettings.settingPath}
                    >
                        {__(
                            "You can enable JSON uploads from Settings.",
                            "premium-blocks-for-gutenberg",
                        )}
                    </ExternalLink>
                    <br />
                    <br />
                    {__(
                        "You will have to refresh the page after changing JSON upload settings.",
                        "premium-blocks-for-gutenberg",
                    )}
                </Modal>
            )}
        </Fragment>
    );
};

export default LottiePlaceholder;
