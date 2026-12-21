/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * Wordpress depedencies
 */
import { RichText, useBlockProps } from "@wordpress/block-editor";
import { Fragment } from "@wordpress/element";

/**
 * Internal dependencies
 */
import { filterJsCss } from "@pbg/helpers";

const save = (props) => {
    const { className } = props;

    const {
        blockId,
        firstHeading,
        secondHeading,
        display,
        firstStyles,
        secondStyles,
        link,
        target,
        headingURL,
        firstBorder,
        secondBorder,
        containerBorder,
        firstShadow,
        secondShadow,
        headingTag,
        mask_switcher,
        premium_mask_dir,
        follow,
        swapHeadings,
        textColorType,
        textColorTypeSecond,
        firstBackgroundOptions,
        secondBackgroundOptions
    } = props.attributes;

    const FirstHeading = () => (
        <RichText.Content
            className={`premium-dheading-block__first${firstStyles?.[0]?.firstClip && textColorType == 'solid'
                ? ` premium-headingc-${firstStyles?.[0]?.firstClip}`
                : ""
                }${firstStyles?.[0]?.firstAnim && firstStyles?.[0]?.firstClip && textColorType == 'solid'
                    ? ` premium-headinganim${firstBackgroundOptions?.backgroundType === "gradient" ? "gradient" : ""}-${firstStyles?.[0]?.firstAnim}`
                    : ""
                }${firstStyles?.[0]?.firstStroke && firstStyles?.[0]?.firstClip && textColorType == 'solid'
                    ? ` premium-headings-${firstStyles?.[0]?.firstStroke}`
                    : ""
                }${textColorType == 'noise-effect'
                    ? ` premium-dheading-first-noise-${textColorType == 'noise-effect' && 'true'}`
                    : ""
                }${textColorType == 'animated'
                    ? ` premium-headinga-${textColorType == 'animated' && 'true'}`
                    : ""
                }`}
            value={firstHeading}
            tagName={"span"}
            style={filterJsCss({
                display: display,
                color: firstStyles[0].firstColor,

                borderStyle: firstBorder && firstBorder.borderType,
                borderColor: firstBorder && firstBorder.borderColor,
                textShadow: `${firstShadow?.horizontal}px ${firstShadow?.vertical}px ${firstShadow?.blur}px ${firstShadow?.color}`,
            })}
            {...(textColorType == 'noise-effect' && { title: firstHeading })}
        />
    );

    const SecondHeading = () => (
        <RichText.Content
            className={`premium-dheading-block__second${secondStyles?.[0]?.secondClip && textColorTypeSecond == 'solid'
                ? `${` premium-headingc-${secondStyles?.[0]?.secondClip}`}`
                : ""
                }${secondStyles?.[0]?.secondAnim && secondStyles?.[0]?.secondClip && textColorTypeSecond == 'solid'
                    ? ` ${`premium-headinganim${secondBackgroundOptions?.backgroundType === "gradient" ? "gradient" : ""}-${secondStyles?.[0]?.secondAnim} `}`
                    : ""
                }${secondStyles?.[0]?.secondStroke && secondStyles?.[0]?.secondClip && textColorTypeSecond == 'solid'
                    ? ` premium-headings-${secondStyles?.[0]?.secondStroke}`
                    : ""
                }${textColorTypeSecond == 'noise-effect'
                    ? ` premium-dheading-second-noise-${textColorTypeSecond == 'noise-effect' && 'true'}`
                    : ""
                }${textColorTypeSecond == 'animated'
                    ? ` premium-headinga-${textColorTypeSecond == 'animated' && 'true'}`
                    : ""
                }`}
            tagName={"span"}
            value={secondHeading}
            style={filterJsCss({
                display: display,
                color: secondStyles[0].secondColor,

                borderStyle: secondBorder && secondBorder.borderType,
                borderColor: secondBorder && secondBorder.borderColor,
                textShadow: `${secondShadow?.horizontal}px ${secondShadow?.vertical}px ${secondShadow?.blur}px ${secondShadow?.color}`,
            })}
            {...(textColorTypeSecond == 'noise-effect' && { title: secondHeading })}
        />
    );

    return (
        <div
            {...useBlockProps.save({
                className: clsx(
                    className,
                    `${blockId} premium-dheading-block__container`,

                    mask_switcher
                        ? `premium-mask-yes premium-mask-${premium_mask_dir}`
                        : ""
                ),
            })}
            style={filterJsCss({
                borderStyle: containerBorder && containerBorder.borderType,
                borderColor: containerBorder && containerBorder.borderColor,
            })}
        >
            <div className={`premium-dheading-block__wrap`}>
                {React.createElement(
                    headingTag,
                    {
                        className: `premium-dheading-block__title`,
                    },

                    swapHeadings ? (
                        <Fragment>
                            <SecondHeading />
                            <FirstHeading />
                        </Fragment>
                    ) : (
                        <Fragment>
                            <FirstHeading />
                            <SecondHeading />
                        </Fragment>
                    )
                )}
                {link && headingURL && (
                    <a
                        className={`premium-dheading-block__link`}
                        href={link && headingURL}
                        target={target && "_blank"}
                        rel={`noopener noreferrer ${follow ? "nofollow" : ""}`}
                    />
                )}
            </div>
        </div>
    );
};

export default save;
