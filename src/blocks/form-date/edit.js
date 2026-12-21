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
        required,
        label,
        name,
        enableValidation,
        validation = {},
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

    useBlockId(props, "premium-form-date");

    useEffect(() => {
        if (!name) {
            const id = generateRandomIdForInput();
            setAttributes({
                name: `date-${id}`,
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

    const yearOptions = [
        { label: __("YYYY", "premium-blocks-for-gutenberg"), value: "" },
    ];
    const monthOptions = [
        { label: __("MM", "premium-blocks-for-gutenberg"), value: "" },
    ];
    const dayOptions = [
        { label: __("DD", "premium-blocks-for-gutenberg"), value: "" },
    ];
    for (let i = 1900; i <= 2050; i++) {
        yearOptions.push({
            label: i,
            value: i,
        });
    }
    for (let i = 1; i <= 12; i++) {
        monthOptions.push({
            label: i,
            value: i,
        });
    }
    for (let i = 1; i <= 31; i++) {
        dayOptions.push({
            label: i,
            value: i,
        });
    }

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
                            panelName={"pbg-form-date-settings"}
                            initialOpen={true}

                        >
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
                                    "Enable Validation",
                                    "premium-blocks-for-gutenberg",
                                )}
                                checked={enableValidation}
                                onChange={(value) =>
                                    setAttributes({ enableValidation: value })
                                }
                                __nextHasNoMarginBottom={true}
                            />
                            {enableValidation && (
                                <Fragment>
                                    <p>
                                        {__(
                                            "From",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                    </p>
                                    <SelectControl
                                        label={__(
                                            "Year",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={validation.from.year}
                                        options={yearOptions}
                                        onChange={(value) =>
                                            setAttributes({
                                                validation: {
                                                    ...validation,
                                                    from: {
                                                        ...validation.from,
                                                        year: value,
                                                    },
                                                },
                                            })
                                        }
                                        __nextHasNoMarginBottom={true}
                                    />
                                    <SelectControl
                                        label={__(
                                            "Month",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={validation.from.month}
                                        options={monthOptions}
                                        onChange={(value) =>
                                            setAttributes({
                                                validation: {
                                                    ...validation,
                                                    from: {
                                                        ...validation.from,
                                                        month: value,
                                                    },
                                                },
                                            })
                                        }
                                        __nextHasNoMarginBottom={true}
                                    />
                                    <SelectControl
                                        label={__(
                                            "Day",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={validation.from.day}
                                        options={dayOptions}
                                        onChange={(value) =>
                                            setAttributes({
                                                validation: {
                                                    ...validation,
                                                    from: {
                                                        ...validation.from,
                                                        day: value,
                                                    },
                                                },
                                            })
                                        }
                                        __nextHasNoMarginBottom={true}
                                    />
                                    <p>
                                        {__(
                                            "To",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                    </p>
                                    <SelectControl
                                        label={__(
                                            "Year",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={validation.to.year}
                                        options={yearOptions}
                                        onChange={(value) =>
                                            setAttributes({
                                                validation: {
                                                    ...validation,
                                                    to: {
                                                        ...validation.to,
                                                        year: value,
                                                    },
                                                },
                                            })
                                        }
                                        __nextHasNoMarginBottom={true}
                                    />
                                    <SelectControl
                                        label={__(
                                            "Month",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={validation.to.month}
                                        options={monthOptions}
                                        onChange={(value) =>
                                            setAttributes({
                                                validation: {
                                                    ...validation,
                                                    to: {
                                                        ...validation.to,
                                                        month: value,
                                                    },
                                                },
                                            })
                                        }
                                        __nextHasNoMarginBottom={true}
                                    />
                                    <SelectControl
                                        label={__(
                                            "Day",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={validation.to.day}
                                        options={dayOptions}
                                        onChange={(value) =>
                                            setAttributes({
                                                validation: {
                                                    ...validation,
                                                    to: {
                                                        ...validation.to,
                                                        day: value,
                                                    },
                                                },
                                            })
                                        }
                                        __nextHasNoMarginBottom={true}
                                    />
                                </Fragment>
                            )}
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
                                panelName={"pbg-form-date-icon-settings"}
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
                        `premium-form-date ${blockId}`,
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
                            onChange={(value) =>
                                setAttributes({ label: value })
                            }
                            allowedformats={[]}
                            className="premium-form-date-label premium-form-input-label"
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
                                type="date"
                                required={required}
                                className={
                                    "premium-form-date-input premium-form-input"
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
