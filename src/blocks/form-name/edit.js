/**
 * External dependencies
 */
import classnames from "classnames";
import { Player } from "@lottiefiles/react-lottie-player";
import { Fragment } from "react";

/**
 * WordPress dependencies
 */
import {
    SelectControl,
    ToggleControl,
    TextControl,
} from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import {
    InspectorControls,
    RichText,
    useBlockProps,
} from "@wordpress/block-editor";
import { useEffect, useRef } from "@wordpress/element";
import { compose } from "@wordpress/compose";
/**
 * PBG dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    BlockContent,
    PBGIconPicker,
    GenIcon,
    FaIco,
    Ico,
    addPreviewType,
    AdvancedPanel,
    useBlockId,
} from "@pbg/components";
import {
    handleResponsiveSingleValue,
    addSVGAttributes,
} from "@pbg/helpers";

/**
 * Internal dependencies
 */
import { generateRandomIdForInput } from "../../components/HelperFunction";

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/developers/block-api/block-edit-save/#edit
 *
 * @return {WPElement} Element to render.
 */
function Edit(props) {
    const { attributes, setAttributes, className, clientId, context } = props;
    const {
        blockId,
        autoComplete,
        required,
        placeholder,
        label,
        name,
        iconTypeSelect,
        imageID,
        imageURL,
        selectedIcon,
        lottieURl,
        loop,
        reversedir,
        svgUrl,
        showIcon,
        icons,
    } = attributes;

    const { iconSize } = context;
    const contentRef = useRef(null);
    const lottieplayer = useRef(null);
    const reverse = reversedir ? -1 : 1;

    const iconTypes = [
        {
            label: __("Icon", "premium-blocks-for-gutenberg"),
            value: "icon",
        },
        {
            label: __("Image", "premium-blocks-for-gutenberg"),
            value: "img",
        },
        {
            label: __("SVG", "premium-blocks-for-gutenberg"),
            value: "svg",
        },
        {
            label: __("Lottie", "premium-blocks-for-gutenberg"),
            value: "lottie",
        },
    ];

    useBlockId(props, "premium-form-name");

    useEffect(() => {
        if (!name) {
            const id = generateRandomIdForInput();
            setAttributes({
                name: `text-${id}`,
            });
        }
    }, []);

    useEffect(() => {
        if (lottieplayer.current) {
            lottieplayer.current.setPlayerDirection(reverse);
            lottieplayer.current.setLoop(loop);

            if (loop) {
                lottieplayer.current.play();
            }
        }
    }, [reverse, loop]);

    useEffect(() => {
        if (iconTypeSelect === "svg") {
            addSVGAttributes(svgUrl, contentRef, "form-input", blockId);
        }
    }, [iconTypeSelect, svgUrl]);

    const AUTOCOMPLETE_OPTIONS = [
        {
            label: __("Off", "premium-blocks-for-gutenberg"),
            value: "off",
            type: "option",
        },
        {
            label: __("Name", "premium-blocks-for-gutenberg"),
            value: "name",
            type: "option",
        },
        {
            label: __("Name Breakdown", "premium-blocks-for-gutenberg"),
            type: "group",
            options: [
                {
                    label: __(
                        "Honorific Prefix",
                        "premium-blocks-for-gutenberg",
                    ),
                    value: "honorific-prefix",
                },
                {
                    label: __("Given Name", "premium-blocks-for-gutenberg"),
                    value: "given-name",
                },
                {
                    label: __(
                        "Additional Name",
                        "premium-blocks-for-gutenberg",
                    ),
                    value: "additional-name",
                },
                {
                    label: __("Family Name", "premium-blocks-for-gutenberg"),
                    value: "family-name",
                },
                {
                    label: __(
                        "Honorific Suffix",
                        "premium-blocks-for-gutenberg",
                    ),
                    value: "honorific-suffix",
                },
                {
                    label: __("Nickname", "premium-blocks-for-gutenberg"),
                    value: "nickname",
                },
                {
                    label: __(
                        "Additional Name",
                        "premium-blocks-for-gutenberg",
                    ),
                    value: "additional-name",
                },
                {
                    label: __("Family Name", "premium-blocks-for-gutenberg"),
                    value: "family-name",
                },
            ],
        },
        {
            label: __("Username", "premium-blocks-for-gutenberg"),
            value: "username",
            type: "option",
        },
        {
            label: __("Organization", "premium-blocks-for-gutenberg"),
            type: "group",
            options: [
                {
                    label: __("Organization", "premium-blocks-for-gutenberg"),
                    value: "organization",
                },
                {
                    label: __(
                        "Organization Title",
                        "premium-blocks-for-gutenberg",
                    ),
                    value: "organization-title",
                },
            ],
        },
        {
            label: __("Address", "premium-blocks-for-gutenberg"),
            type: "group",
            options: [
                {
                    label: __("Country", "premium-blocks-for-gutenberg"),
                    value: "country",
                },
                {
                    label: __("Country Name", "premium-blocks-for-gutenberg"),
                    value: "country-name",
                },
                {
                    label: __("Street Address", "premium-blocks-for-gutenberg"),
                    value: "street-address",
                },
                {
                    label: __(
                        "Address Line 1 (Street Address)",
                        "premium-blocks-for-gutenberg",
                    ),
                    value: "address-line1",
                },
                {
                    label: __(
                        "Address Line 2 (Street Address)",
                        "premium-blocks-for-gutenberg",
                    ),
                    value: "address-line2",
                },
                {
                    label: __(
                        "Address Line 3 (Street Address)",
                        "premium-blocks-for-gutenberg",
                    ),
                    value: "address-line3",
                },
                {
                    label: __(
                        "Country Code (Country)",
                        "premium-blocks-for-gutenberg",
                    ),
                    value: "country-code",
                },
                {
                    label: __(
                        "Postal Code (ZIP)",
                        "premium-blocks-for-gutenberg",
                    ),
                    value: "postal-code",
                },
                {
                    label: __(
                        "Postal Code Number (ZIP)",
                        "premium-blocks-for-gutenberg",
                    ),
                    value: "postal-code-number",
                },
                {
                    label: __(
                        "Extended Address (Street Address)",
                        "premium-blocks-for-gutenberg",
                    ),
                    value: "extended-address",
                },
            ],
        },
    ];

    return (
        <Fragment>
            <InspectorControls key={"inspector"}>
                <InspectorTabs tabs={["layout", "advance"]}>
                    <InspectorTab key={"layout"}>
                        <AdvancedPanel
                            title={__(
                                "Field Settings",
                                "premium-blocks-for-gutenberg",
                            )}
                            panelName={"pbg-form-name-settings"}
                            initialOpen={true}

                        >
                            <SelectControl
                                label={__(
                                    "AutoComplete",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={autoComplete}
                                onChange={(value) =>
                                    setAttributes({ autoComplete: value })
                                }
                                __nextHasNoMarginBottom={true}
                            >
                                {AUTOCOMPLETE_OPTIONS.map((option, index) => {
                                    if (option.type === "group") {
                                        return (
                                            <optgroup
                                                key={index}
                                                label={option.label}
                                            >
                                                {option.options.map(
                                                    (opt, index) => {
                                                        return (
                                                            <option
                                                                key={index}
                                                                value={
                                                                    opt.value
                                                                }
                                                            >
                                                                {opt.label}
                                                            </option>
                                                        );
                                                    },
                                                )}
                                            </optgroup>
                                        );
                                    } else {
                                        return (
                                            <option
                                                key={index}
                                                value={option.value}
                                            >
                                                {option.label}
                                            </option>
                                        );
                                    }
                                })}
                            </SelectControl>
                            <TextControl
                                label={__(
                                    "Placeholder",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={placeholder}
                                onChange={(value) =>
                                    setAttributes({ placeholder: value })
                                }
                                __nextHasNoMarginBottom={true}
                            />
                            <ToggleControl
                                label={__(
                                    "Required",
                                    "premium-blocks-for-gutenberg",
                                )}
                                checked={required}
                                onChange={(value) =>
                                    setAttributes({ required: value })
                                }
                                __nextHasNoMarginBottom={true}
                            />
                            <ToggleControl
                                label={__(
                                    "Show Icon",
                                    "premium-blocks-for-gutenberg",
                                )}
                                checked={showIcon}
                                onChange={(value) =>
                                    setAttributes({ showIcon: value })
                                }
                                __nextHasNoMarginBottom={true}
                            />
                        </AdvancedPanel>
                        {showIcon && (
                            <AdvancedPanel
                                title={__(
                                    "Icon Settings",
                                    "premium-blocks-for-gutenberg",
                                )}
                                panelName={"pbg-form-name-icon-settings"}
                            >
                                <PBGIconPicker
                                    iconTypeSelect={iconTypeSelect}
                                    imageID={imageID}
                                    imageURL={imageURL}
                                    selectedIcon={selectedIcon}
                                    lottieURl={lottieURl}
                                    loop={loop}
                                    reversedir={reversedir}
                                    svgUrl={svgUrl}
                                    name="form-input"
                                    setAttributes={setAttributes}
                                    iconTypes={iconTypes}
                                />
                            </AdvancedPanel>
                        )}
                    </InspectorTab>
                    <InspectorTab key={"advance"} />
                </InspectorTabs>
            </InspectorControls>
            <div
                {...useBlockProps({
                    className: classnames(
                        className,
                        `premium-form-name ${blockId}`,
                        {
                            "premium-form-field-required": required,
                        },
                    ),
                })}
                style={{
                    ...props.style,
                }}
            >
                <BlockContent blockProps={props}>
                    <div className="premium-form-field-wrap">
                        <RichText
                            tagName="div"
                            value={label}
                            placeholder={__(
                                "Add Label",
                                "premium-blocks-for-gutenberg",
                            )}
                            allowedformats={[]}
                            onChange={(value) =>
                                setAttributes({ label: value })
                            }
                            className="premium-form-name-label premium-form-input-label"
                        />
                        <div
                            className="premium-form-input-wrap"
                            ref={contentRef}
                        >
                            {showIcon && (
                                <div className="premium-form-input__icon-wrap">
                                    {iconTypeSelect === "icon" && (
                                        <span className="premium-form-input__content-icon">
                                            <GenIcon
                                                className={`premium-form-input-icon ${selectedIcon}`}
                                                name={selectedIcon}
                                                htmltag={"span"}
                                                size={handleResponsiveSingleValue(
                                                    props.deviceType,
                                                    iconSize,
                                                )}
                                                icon={
                                                    "fa" ===
                                                        selectedIcon.substring(0, 2)
                                                        ? FaIco[selectedIcon]
                                                        : Ico[selectedIcon]
                                                }
                                                strokeWidth={
                                                    "fe" ===
                                                        selectedIcon.substring(0, 2)
                                                        ? icons[0].width
                                                        : undefined
                                                }
                                            />
                                        </span>
                                    )}
                                    {iconTypeSelect === "img" && (
                                        <img src={imageURL} loading="lazy" />
                                    )}
                                    {"svg" === iconTypeSelect && (
                                        <div
                                            id={`premium-form-input-svg-${blockId}`}
                                            className="premium-form-input-svg-class"
                                            data-src={svgUrl}
                                        ></div>
                                    )}
                                    {lottieURl &&
                                        "lottie" === iconTypeSelect && (
                                            <span className="premium-lottie-animation">
                                                <Player
                                                    ref={lottieplayer}
                                                    src={lottieURl}
                                                    loop={loop}
                                                    autoplay={true}
                                                />
                                            </span>
                                        )}
                                </div>
                            )}
                            <input
                                type="text"
                                autoComplete={autoComplete}
                                required={required}
                                placeholder={placeholder}
                                className={
                                    "premium-form-name-input premium-form-input"
                                }
                                name={name}
                            />
                        </div>
                    </div>
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
