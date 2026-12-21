/**
 * External dependencies
 */
import classnames from "classnames";

/**
 * WordPress dependencies
 */
import { RichText, useBlockProps } from "@wordpress/block-editor";

/**
 * PBG dependencies
 */
import { GenIcon, FaIco, Ico } from "@pbg/components";

const deprecatedAttributes_2_2_2 = {
    blockId: {
        type: "string",
    },
    required: {
        type: "boolean",
        default: false,
    },
    label: {
        type: "string",
        default: "Date",
    },
    name: {
        type: "string",
    },
    enableValidation: {
        type: "boolean",
        default: false,
    },
    validation: {
        type: "object",
        default: {
            from: {
                year: "",
                month: "",
                day: "",
            },
            to: {
                year: "",
                month: "",
                day: "",
            },
        },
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
                required,
                label,
                name,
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
                    `premium-form-date ${blockId}`,
                    {
                        "premium-form-field-required": required,
                    },
                ),
            });

            return (
                <div {...blockProps}>
                    <div className="premium-form-field-wrap">
                        <RichText.Content
                            tagName="label"
                            value={label}
                            className="premium-form-date-label premium-form-input-label"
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
                </div>
            );
        },
    },
];

export default deprecatedContent;
