/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * Wordpress dependencies
 */
import { Fragment } from "@wordpress/element";
import { RichText, useBlockProps } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import { filterJsCss } from "@pbg/helpers";
import { GenIcon, FaIco, Ico } from "@pbg/components";

const save = (props) => {
    const { className } = props;
    const {
        btnText,
        btnSize,
        btnLink,
        btnTarget,
        effect,
        effectDir,
        btnStyles,
        textShadow,
        blockId,
        showIcon,
        selectedIcon,
        iconPosition,
        iconType,
        icons,
        iconTypeSelect,
        lottieURl,
        loop,
        reversedir,
        imageID,
        imageURL,
        alt,
        imgTagWidth,
        imgTagHeight,
        svgUrl,
        hasCustomWidth,
        btnFollow,
    } = props.attributes;

    return (
        <div
            {...useBlockProps.save({
                className: clsx(
                    className,
                    `premium-button__wrap ${blockId} premium-button__${effect} premium-button__${effectDir}  ${
                        hasCustomWidth ? `hasCustomWidth` : ""
                    } `,
                ),
            })}
            data-icontype={iconTypeSelect}
            id={blockId}
        >
            {React.createElement(
                "a",
                {
                    href: btnLink,
                    rel: `noopener noreferrer ${btnFollow ? "nofollow" : ""}`,
                    target: btnTarget ? "_blank" : "_self",
                    className: `premium-button wp-block-button__link premium-button__${btnSize} premium-button__${iconPosition} premium-button-type`,
                    style: filterJsCss({
                        color: btnStyles[0]?.textColor,
                    }),
                },

                <Fragment>
                    {showIcon && (
                        <Fragment>
                            {iconTypeSelect == "icon" && (
                                <GenIcon
                                    className={`premium-button-icon ${selectedIcon} ${iconType}`}
                                    name={selectedIcon}
                                    icon={
                                        "fa" === selectedIcon.substring(0, 2)
                                            ? FaIco[selectedIcon]
                                            : Ico[selectedIcon]
                                    }
                                    strokeWidth={
                                        "fe" === selectedIcon.substring(0, 2)
                                            ? icons[0].width
                                            : undefined
                                    }
                                />
                            )}
                            {iconTypeSelect == "img" && (
                                <img
                                    src={imageURL}
                                    alt={alt}
                                    loading="lazy"
                                    width={imgTagWidth}
                                    height={imgTagHeight}
                                    className={`wp-image-${imageID}`}
                                />
                            )}
                            {iconTypeSelect == "lottie" && (
                                <span
                                    className="premium-lottie-animation"
                                    data-loop={loop}
                                    data-lottieurl={`${lottieURl}`}
                                    data-reverse={reversedir}
                                    data-trigger={"none"}
                                ></span>
                            )}
                            {"svg" === iconTypeSelect && (
                                <div
                                    id={`premium-button-svg-${blockId}`}
                                    className="premium-button-svg-class"
                                    data-src={svgUrl}
                                ></div>
                            )}
                        </Fragment>
                    )}
                    <RichText.Content
                        className="premium-button-text-edit"
                        tagName="span"
                        value={btnText}
                        style={filterJsCss({
                            color: btnStyles[0]?.textColor,
                            textShadow: `${textShadow?.horizontal}px ${textShadow?.vertical}px ${textShadow?.blur}px ${textShadow?.color}`,
                        })}
                    />
                </Fragment>,
            )}
        </div>
    );
};
export default save;
