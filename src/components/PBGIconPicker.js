/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { Fragment,useState } from "@wordpress/element";
import { ExternalLink, Modal } from "@wordpress/components";
import { Button } from "@wordpress/components";

/**
 * Internal dependencies
 */
import { JsonUploadEnabled } from "../../assets/js/minified/settings.min.js";

import PBGRadioControl from "./PBGRadioControl";
import PBGTextControl from "./PBGTextControl";
import PBGToggleControl from "./PBGToggleControl";
import PremiumMediaUpload from "./premium-media-upload";
import PremiumUploadSVG from "./premium-upload-svg";
import GenIcon from "./genicon";
import FaIco from "./faicons";
import Ico from "./svgicons";
import IconPickerPopup from "./IconPickerPopup";
import { addCustomIconClass, cleanSvgString } from "./HelperFunction";

function PBGIconPicker({
    imageID,
    imageURL,
    selectedIconSetter = "selectedIcon",
    selectedIcon,
    lottieURl,
    loop,
    reversedir,
    svgUrl,
    name,
    iconTypeSelect,
    setAttributes,
    iconTypes,
    label,
    isDeselectable = true,
}) {
    const[isOpen, setIsOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const IS_JSON_ALLOWED = JsonUploadEnabled == 1 ? true : false;
    const addCustomIconClass = (
        svgString,
        customClass = `premium-${name}-type-svg`,
    ) => {
        if (svgString.match(/(<svg[^>]*class=["'])/)) {
            // Svg with an existing class attribute.
            return svgString.replace(
                /(<svg[^>]*class=["'])/,
                `$1${customClass} `,
            );
        } else if (svgString.match(/(<svg)/)) {
            // Svg without a class attribute.
            return svgString.replace(/(<svg)/, `$1 class="${customClass}"`);
        }
        return svgString;
    };

    /**
     * Cleans up the SVG, removes the <?xml> tag and comments
     *
     * @param {string} svgString The SVG in string form
     */
    const cleanSvgString = (svgString) => {
        // Get the SVG only
        let newSvg = svgString
            .replace(/(^[\s\S]*?)(<svg)/gm, "$2")
            .replace(/(<\/svg>)([\s\S]*)/g, "$1");

        // Remove simple grouping so that we can color SVGs.
        for (let i = 0; i < 2; i++) {
            newSvg = newSvg.replace(/\s*<g\s*>([\s\S]*?)<\/g>\s*/gm, "$1");
        }

        return newSvg;
    };
        const uploadSvg = (event) => {
        event.preventDefault();
    if (!IS_JSON_ALLOWED) {
            setIsModalOpen(true);
            return;
        }
        const mediaFrame = wp.media({
            title: __('Select SVG Icon', 'premium-blocks-for-gutenberg'),
            library: {
                type: 'image/svg+xml',
            },
            button: {
                text: __('Use This SVG', 'premium-blocks-for-gutenberg'),
            },
            multiple: false,
        });

        mediaFrame.on('select', () => {
            const attachment = mediaFrame.state().get('selection').first().toJSON();
            if (attachment.url) {
                fetch(attachment.url)
                    .then((response) => response.text())
                    .then((svgText) => {
                        const svgString = cleanSvgString(
                            addCustomIconClass(svgText),
                        );
                        setAttributes({
                            svgUrl: svgString,
                        });
                    });
            }
        });

        mediaFrame.open();
    };

    const renderSVG = (svg) => (
        <GenIcon
            name={svg}
            icon={"fa" === svg.substring(0, 2) ? FaIco[svg] : Ico[svg]}
        />
    );


    const hasIcon = selectedIcon && selectedIcon.length > 0;

    return (
        <div className="pbg-icon-picker premium-blocks__base-control" >
            {iconTypes ? (
                <PBGRadioControl
                    choices={iconTypes}
                    value={iconTypeSelect}
                    onChange={(newValue) =>
                        setAttributes({ iconTypeSelect: newValue })
                    }
                    label={__("Type", "premium-blocks-for-gutenberg")}
                    isDeselectable={isDeselectable}
                />
            ) : null}

            {"icon" === iconTypeSelect && (
                <Fragment>
                    <p
                        id="pbg-icon-picker-label"
                        className="premium-editor-paragraph"
                    >
                        {label
                            ? label
                            : __("Select Icon", "premium-blocks-for-gutenberg")}
                    </p>
                    <div className="pbg-icon-picker-trigger-wrap">
                        {hasIcon ? (
                            <div className="pbg-icon-picker-card">
                                <button
                                    type="button"
                                    className="pbg-icon-picker-card__remove"
                                    onClick={() =>
                                        setAttributes({
                                            [selectedIconSetter]: "",
                                        })
                                    }
                                    aria-label={__(
                                        "Remove icon",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <svg
                                        width="14"
                                        height="14"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M6 6L18 18M6 18L18 6"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                </button>
                                <button
                                    type="button"
                                    className="pbg-icon-picker-card__preview"
                                    onClick={() => setIsOpen(true)}
                                    aria-labelledby="pbg-icon-picker-label"
                                >
                                    <span className="pbg-icon-picker-card__icon">
                                        <GenIcon
                                            name={selectedIcon}
                                            icon={
                                                "fa" ===
                                                    selectedIcon.substring(
                                                        0,
                                                        2,
                                                    )
                                                    ? FaIco[selectedIcon]
                                                    : Ico[selectedIcon]
                                            }
                                            size={48}
                                        />
                                    </span>
                                    <span className="pbg-icon-picker-card__overlay">
                                        {__(
                                            "Change Icon",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                    </span>
                                </button>
                            </div>
                        ) : (
                            <Button
                                className="pbg-icon-picker-trigger"
                                onClick={() => setIsOpen(true)}
                                variant="secondary"
                                aria-labelledby="pbg-icon-picker-label"
                            >
                                <span className="pbg-icon-picker-trigger__label">
                                    {__(
                                        "Choose Icon",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                </span>
                            </Button>
                        )}

                        {isOpen && (
                            <IconPickerPopup
                                value={selectedIcon}
                                onChange={(newIcon) =>
                                    setAttributes({
                                        [selectedIconSetter]: newIcon,
                                    })
                                }
                                onClose={() => setIsOpen(false)}
                            />
                        )}
                    </div>
                </Fragment>
            )}

            {"img" === iconTypeSelect && (
                <PremiumMediaUpload
                    type="image"
                    imageID={imageID}
                    imageURL={imageURL}
                    onSelectMedia={(media) => {
                        setAttributes({
                            imageID: media.id,
                            imageURL: media.url,
                            alt: media.alt,
                            imgTagWidth: media.width,
                            imgTagHeight: media.height,
                        });
                    }}
                    onRemoveImage={() =>
                        setAttributes({
                            imageURL: undefined,
                            imageID: undefined,
                            alt: undefined,
                            imgTagWidth: undefined,
                            imgTagHeight: undefined,
                        })
                    }
                />
            )}

            {"svg" === iconTypeSelect && (
                <PremiumUploadSVG
                    svgUrl={svgUrl}
                    uploadSvg={uploadSvg}
                    onRemoveSVG={() =>
                        setAttributes({
                            svgUrl: undefined,
                        })
                    }
                />
            )}

            {"lottie" === iconTypeSelect && (
                <Fragment>
                    <PBGTextControl
                        value={lottieURl}
                        onChange={(value) =>
                            setAttributes({
                                lottieURl: value,
                            })
                        }
                        label={__("Lottie Url", "premium-blocks-for-gutenberg")}
                    />
                    <PBGToggleControl
                        label={__("Loop", "premium-blocks-for-gutenberg")}
                        checked={loop}
                        onChange={(newValue) =>
                            setAttributes({
                                loop: newValue,
                            })
                        }
                    />
                    <PBGToggleControl
                        label={__("Reverse", "premium-blocks-for-gutenberg")}
                        checked={reversedir}
                        onChange={(value) =>
                            setAttributes({
                                reversedir: value,
                            })
                        }
                    />
                    <hr />
                </Fragment>
            )}
                {isModalOpen && (
                            <Modal
                                title={__(
                                    "Allow SVG Uploads",
                                    "premium-blocks-for-gutenberg",
                                )}
                                closeLabel={__("Close", "premium-blocks-for-gutenberg")}
                                onRequestClose={() => setIsModalOpen(false)}
                                overlayClassName="wp-block-themeisle-blocks-select-icon-modal"
                            >
                                {__(
                                    "This file type is not permitted for security reasons. Would you still like to enable SVG uploads?",
                                    "premium-blocks-for-gutenberg",
                                )}
                                <br />
                                <br />
                                <ExternalLink
                                    href={window.PremiumBlocksSettings.settingPath}
                                >
                                    {__(
                                        "You can enable SVG uploads from Settings.",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                </ExternalLink>
                                <br />
                                <br />
                                {__(
                                    "You will have to refresh the page after changing SVG upload settings.",
                                    "premium-blocks-for-gutenberg",
                                )}
                            </Modal>
                        )}

        </div>
    );
}

export default PBGIconPicker;
