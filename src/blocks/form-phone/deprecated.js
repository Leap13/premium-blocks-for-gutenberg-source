const { useBlockProps, InnerBlocks, RichText } = wp.blockEditor;
const { __ } = wp.i18n;
import classnames from "classnames";

/**
 * PBG dependencies
 */
import { GenIcon, FaIco, Ico } from "@pbg/components";

/**
 * Internal dependencies
 */
import countryCodes from "./countryPhoneCodes.json";

const v1Attributes = {
    blockId: {
        type: "string",
    },
    autoComplete: {
        type: "string",
        default: "off",
    },
    required: {
        type: "boolean",
        default: false,
    },
    placeholder: {
        type: "string",
        default: "Phone Number",
    },
    label: {
        type: "string",
        default: "Phone",
    },
    name: {
        type: "string",
    },
    defaultCountryCode: {
        type: "string",
        default: "+1",
    },
    showIcon: {
        type: "boolean",
        default: false,
    },
    imageID: {
        type: "string",
    },
    imageURL: {
        type: "string",
    },
    iconTypeSelect: {
        type: "string",
        default: "icon",
    },
    selectedIcon: {
        type: "string",
        default: "dashicons admin-site",
    },
    lottieURl: {
        type: "string",
    },
    loop: {
        type: "boolean",
        default: true,
    },
    reversedir: {
        type: "boolean",
        default: false,
    },
    svgUrl: {
        type: "string",
        default: "",
    },
    icons: {
        type: "array",
        default: [
            {
                size: "50",
                width: "2",
                title: "",
                style: "default",
            },
        ],
    },
};

const deprecatedAttributes_2_2_2 = {
    blockId: {
        type: "string",
    },
    autoComplete: {
        type: "string",
        default: "off",
    },
    required: {
        type: "boolean",
        default: false,
    },
    placeholder: {
        type: "string",
        default: "Phone Number",
    },
    label: {
        type: "string",
        default: "Phone",
    },
    name: {
        type: "string",
    },
    defaultCountryCode: {
        type: "string",
        default: "+1",
    },
    showIcon: {
        type: "boolean",
        default: false,
    },
    imageID: {
        type: "string",
    },
    imageURL: {
        type: "string",
    },
    iconTypeSelect: {
        type: "string",
        default: "icon",
    },
    selectedIcon: {
        type: "string",
        default: "dashicons admin-site",
    },
    lottieURl: {
        type: "string",
    },
    loop: {
        type: "boolean",
        default: true,
    },
    reversedir: {
        type: "boolean",
        default: false,
    },
    svgUrl: {
        type: "string",
        default: "",
    },
    icons: {
        type: "array",
        default: [
            {
                size: "50",
                width: "2",
                title: "",
                style: "default",
            },
        ],
    },
};

const deprecatedContent = [
    {
        attributes: deprecatedAttributes_2_2_2,
        save: (props) => {
            const { attributes, className } = props;
            const {
                blockId,
                autoComplete,
                required,
                placeholder,
                label,
                name,
                defaultCountryCode,
                imageURL,
                selectedIcon,
                lottieURl,
                loop,
                reversedir,
                svgUrl,
                showIcon,
                iconTypeSelect,
                icons,
            } = attributes;

            const blockProps = useBlockProps.save({
                className: classnames(
                    className,
                    `premium-form-phone ${blockId}`,
                    {
                        "premium-form-field-required": required,
                    },
                ),
            });

            return (
                <div {...blockProps}>
                    <div className="premium-form-field-wrap">
                        <RichText.Content
                            tagName="div"
                            value={label}
                            className="premium-form-phone-label premium-form-input-label"
                            id={name}
                        />
                        <div className="premium-form-input-wrap">
                            <select className="premium-form-phone-code-select">
                                {countryCodes.map((data, index) => {
                                    return (
                                        <option
                                            key={index}
                                            value={data.code}
                                            selected={
                                                data.code === defaultCountryCode
                                            }
                                        >
                                            {data.country} ({data.code})
                                        </option>
                                    );
                                })}
                            </select>
                            <div className="premium-form-phone-input-wrap">
                                {showIcon && (
                                    <div className="premium-form-input__icon-wrap">
                                        {iconTypeSelect === "icon" && (
                                            <span className="premium-form-input__content-icon">
                                                <GenIcon
                                                    className={`premium-form-input-icon ${selectedIcon}`}
                                                    htmltag={"span"}
                                                    name={selectedIcon}
                                                    icon={
                                                        "fa" ===
                                                        selectedIcon.substring(
                                                            0,
                                                            2,
                                                        )
                                                            ? FaIco[
                                                                  selectedIcon
                                                              ]
                                                            : Ico[selectedIcon]
                                                    }
                                                    strokeWidth={
                                                        "fe" ===
                                                        selectedIcon.substring(
                                                            0,
                                                            2,
                                                        )
                                                            ? icons[0].width
                                                            : undefined
                                                    }
                                                />
                                            </span>
                                        )}
                                        {iconTypeSelect === "img" && (
                                            <img
                                                src={imageURL}
                                                loading="lazy"
                                            />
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
                                                <span
                                                    className="premium-lottie-animation"
                                                    data-loop={loop}
                                                    data-lottieurl={`${lottieURl}`}
                                                    data-reverse={reversedir}
                                                    data-trigger={"none"}
                                                ></span>
                                            )}
                                    </div>
                                )}
                                <input
                                    type="tel"
                                    name={name}
                                    placeholder={placeholder}
                                    autoComplete={autoComplete}
                                    className="premium-form-phone-input premium-form-input"
                                    required={required}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            );
        },
    },
    {
        attributes: v1Attributes,
        save(props) {
            const { attributes, className } = props;
            const {
                blockId,
                autoComplete,
                required,
                placeholder,
                label,
                name,
                defaultCountryCode,
                imageURL,
                selectedIcon,
                lottieURl,
                loop,
                reversedir,
                svgUrl,
                showIcon,
                iconTypeSelect,
                icons,
            } = attributes;

            const blockProps = useBlockProps.save({
                className: classnames(
                    className,
                    `premium-form-phone ${blockId}`,
                    {
                        "premium-form-field-required": required,
                    },
                ),
            });

            return (
                <div {...blockProps}>
                    <div className="premium-form-field-wrap">
                        <RichText.Content
                            tagName="div"
                            value={label}
                            className="premium-form-phone-label premium-form-input-label"
                            id={name}
                        />
                        <div className="premium-form-input-wrap">
                            {showIcon && (
                                <div className="premium-form-input__icon-wrap">
                                    {iconTypeSelect === "icon" && (
                                        <span className="premium-form-input__content-icon">
                                            <GenIcon
                                                className={`premium-form-input-icon ${selectedIcon}`}
                                                htmltag={"span"}
                                                name={selectedIcon}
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
                                            <span
                                                className="premium-lottie-animation"
                                                data-loop={loop}
                                                data-lottieurl={`${lottieURl}`}
                                                data-reverse={reversedir}
                                                data-trigger={"none"}
                                            ></span>
                                        )}
                                </div>
                            )}
                            <div className="premium-form-phone-input-wrap">
                                <select className="premium-form-phone-code-select">
                                    {countryCodes.map((data, index) => {
                                        return (
                                            <option
                                                key={index}
                                                value={data.code}
                                                selected={
                                                    data.code ===
                                                    defaultCountryCode
                                                }
                                            >
                                                {data.country} ({data.code})
                                            </option>
                                        );
                                    })}
                                </select>
                                <input
                                    type="tel"
                                    name={name}
                                    placeholder={placeholder}
                                    autoComplete={autoComplete}
                                    className="premium-form-phone-input premium-form-input"
                                    required={required}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            );
        },
    },
    {
        attributes: v1Attributes,
        save(props) {
            const { attributes, className } = props;
            const {
                blockId,
                autoComplete,
                required,
                placeholder,
                label,
                name,
                defaultCountryCode,
                imageURL,
                selectedIcon,
                lottieURl,
                loop,
                reversedir,
                svgUrl,
                showIcon,
                iconTypeSelect,
                icons,
            } = attributes;

            const blockProps = useBlockProps.save({
                className: classnames(
                    className,
                    `premium-form-phone ${blockId}`,
                    {
                        "premium-form-field-required": required,
                    },
                ),
            });

            return (
                <div {...blockProps}>
                    <div className="premium-form-field-wrap">
                        <RichText.Content
                            tagName="div"
                            value={label}
                            className="premium-form-phone-label premium-form-input-label"
                            id={name}
                        />
                        <div className="premium-form-input-wrap">
                            {showIcon && (
                                <div className="premium-form-input__icon-wrap">
                                    {iconTypeSelect === "icon" && (
                                        <span className="premium-form-input__content-icon">
                                            <GenIcon
                                                className={`premium-form-input-icon ${selectedIcon}`}
                                                htmltag={"span"}
                                                name={selectedIcon}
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
                                            <span
                                                className="premium-lottie-animation"
                                                data-loop={loop}
                                                data-lottieurl={`${lottieURl}`}
                                                data-reverse={reversedir}
                                                data-trigger={"none"}
                                            ></span>
                                        )}
                                </div>
                            )}
                            <div className="premium-form-phone-input-wrap">
                                <select className="premium-form-phone-code-select">
                                    {countryCodes.map((data) => {
                                        return (
                                            <option
                                                value={data.code}
                                                selected={
                                                    data.code ===
                                                    defaultCountryCode
                                                }
                                            >
                                                {data.country} ({data.code})
                                            </option>
                                        );
                                    })}
                                </select>
                                <input
                                    type="tel"
                                    name={name}
                                    placeholder={placeholder}
                                    autoComplete={autoComplete}
                                    className="premium-form-phone-input"
                                    required={required}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            );
        },
    },
];

export default deprecatedContent;
