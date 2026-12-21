import classnames from "classnames";
import { RichText, useBlockProps } from "@wordpress/block-editor";
import {
    InspectorTabs,
    InspectorTab,
    BlockContent,
    SelectIcon,
    GenIcon,
    FaIco,
    Ico,
} from "@pbg/components";

export default function save(props) {
    const { attributes, className } = props;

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
        alt,
        selectedIcon,
        lottieURl,
        loop,
        reversedir,
        svgUrl,
        showIcon,
        icons,
    } = attributes;

    const blockProps = useBlockProps.save({
        className: classnames(className, `premium-form-email ${blockId}`, {
            "premium-form-field-required": required,
        }),
    });

    return (
        <div {...blockProps}>
            <div className="premium-form-field-wrap">
                <RichText.Content
                    tagName="label"
                    value={label}
                    className="premium-form-email-label premium-form-input-label"
                    id={name}
                />
                <div className="premium-form-email-wrap premium-form-input-wrap">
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
                        type="email"
                        autoComplete={autoComplete}
                        required={required}
                        placeholder={placeholder}
                        className={
                            "premium-form-email-input premium-form-input"
                        }
                        name={name}
                    />
                </div>
            </div>
        </div>
    );
}
