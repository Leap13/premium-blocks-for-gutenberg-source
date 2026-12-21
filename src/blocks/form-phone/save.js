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

/**
 * Internal dependencies
 */
import countryCodes from "./countryPhoneCodes.json";

export default function save(props) {
    const { attributes, className } = props;
    const {
        blockId,
        autoComplete,
        required,
        placeholder,
        label,
        name,
        defaultCountryCode,
        imageID,
        imageURL,
        alt,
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
        className: classnames(className, `premium-form-phone ${blockId}`, {
            "premium-form-field-required": required,
        }),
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
                                    selected={data.code === defaultCountryCode}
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
                                    <img
                                        src={imageURL}
                                        alt={alt}
                                        className={`wp-image-${imageID}`}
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
                                {lottieURl && "lottie" === iconTypeSelect && (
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
}
