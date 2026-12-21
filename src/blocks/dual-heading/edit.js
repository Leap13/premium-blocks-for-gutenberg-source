/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * Wordpress depdendencies
 */
import { __ } from "@wordpress/i18n";
import { Fragment, useEffect, useRef, useMemo } from "@wordpress/element";
import { RichText, useBlockProps } from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import { BlockContent, addPreviewType, PBGCssLoader, useBlockId } from "@pbg/components";
import { getMarginCss } from "@pbg/helpers";
import { compose } from "@wordpress/compose";
import Inspector from "./inspector";
import LoadStyles from "./styling";

const FirstHeading = ({
    firstHeading,
    firstStyles,
    setAttributes,
    mask_switcher,
    textColorType,
    firstBackgroundOptions
}) => (
    <RichText
        className={`premium-dheading-block__first${firstStyles?.[0]?.firstClip && textColorType == 'solid'
            ? ` premium-headingc-${firstStyles?.[0]?.firstClip}`
            : ""
            }${firstStyles?.[0]?.firstAnim && firstStyles?.[0]?.firstClip && textColorType == 'solid'
                ? ` premium-headinganim${firstBackgroundOptions?.backgroundType === "gradient" ? "gradient" : ""}-${firstStyles?.[0]?.firstAnim}`
                : ""
            }${firstStyles?.[0]?.firstStroke && firstStyles?.[0]?.firstClip && textColorType == 'solid'
                ? ` premium-headings-${firstStyles?.[0]?.firstStroke}`
                : ""
            }${mask_switcher ? " premium-mask-span" : ""}
        ${textColorType == 'noise-effect' &&
            ` premium-dheading-first-noise-${textColorType == 'noise-effect' && 'true'}`
            }${textColorType == 'animated'
                ? ` premium-headinga-${textColorType == 'animated' && 'true'}`
                : ""
            }`}
        value={firstHeading}
        onChange={(value) =>
            setAttributes({
                firstHeading: value,
            })
        }
        tagName={"span"}
        placeholder={__("First Heading", "premium-blocks-for-gutenberg")}
        {...(textColorType == 'noise-effect' && { title: firstHeading })}
    />
);

const SecondHeading = ({
    secondHeading,
    secondStyles,
    setAttributes,
    mask_switcher,
    textColorTypeSecond,
    secondBackgroundOptions
}) => (
    <RichText
        className={`premium-dheading-block__second${secondStyles?.[0]?.secondClip && textColorTypeSecond == 'solid'
            ? ` premium-headingc-${secondStyles?.[0]?.secondClip}`
            : ""
            }${secondStyles?.[0]?.secondAnim && secondStyles?.[0]?.secondClip && textColorTypeSecond == 'solid'
                ? ` premium-headinganim${secondBackgroundOptions?.backgroundType === "gradient" ? "gradient" : ""}-${secondStyles?.[0]?.secondAnim}`
                : ""
            }${secondStyles?.[0]?.secondStroke && secondStyles?.[0]?.secondClip && textColorTypeSecond == 'solid'
                ? ` premium-headings-${secondStyles?.[0]?.secondStroke}`
                : ""
            }${mask_switcher ? " premium-mask-span" : ""}
        ${textColorTypeSecond == 'noise-effect' &&
            ` premium-dheading-second-noise-${textColorTypeSecond == 'noise-effect' && 'true'}`
            }${textColorTypeSecond == 'animated'
                ? ` premium-headinga-${textColorTypeSecond == 'animated' && 'true'}`
                : ""
            }`}
        value={secondHeading}
        onChange={(value) =>
            setAttributes({
                secondHeading: value,
            })
        }
        tagName={"span"}
        placeholder={__("Second Heading", "premium-blocks-for-gutenberg")}
        {...(textColorTypeSecond == 'noise-effect' && { title: secondHeading })}
    />
);

function Edit(props) {
    const { attributes, setAttributes, className, clientId, deviceType } =
        props;

    const {
        blockId,
        margin,
        firstHeading,
        secondHeading,
        swapHeadings,
        firstStyles,
        secondStyles,
        headingTag,
        mask_switcher,
        premium_mask_dir,
        textColorType,
        textColorTypeSecond,
        firstBackgroundOptions,
        secondBackgroundOptions
    } = attributes;

    const blockRef = useRef(null);

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType]
    );

    useBlockId(props, "premium-dual-heading");

    useEffect(() => {
        const doc = blockRef.current?.ownerDocument || document;
        const container = doc.querySelector(
            `.${blockId}.premium-dheading-block__container`
        );
        if (container) {
            if (mask_switcher) {
                container.classList.add("premium-mask-active");
            } else {
                container.classList.remove("premium-mask-active");
            }
        }
    }, [mask_switcher, blockId]);

    return (
        <Fragment>
            <Inspector
                attributes={attributes}
                setAttributes={setAttributes}
                deviceType={deviceType}
            />
            <div
                {...useBlockProps({
                    ref: blockRef,
                    className: clsx(
                        className,
                        `${blockId} premium-dheading-block__container`,

                        mask_switcher
                            ? `premium-mask-yes premium-mask-${premium_mask_dir} premium-mask-active`
                            : ""
                    ),
                })}
                style={{
                    ...props.style,
                    ...getMarginCss(margin, deviceType), // Keep it here to avoid margin issues within the block editor
                }}
            >
                <PBGCssLoader {...{ blockStyles }} />
                <BlockContent blockProps={props}>
                    <div className={`premium-dheading-block__wrap`}>
                        {React.createElement(
                            headingTag,
                            {
                                className: `premium-dheading-block__title`,
                            },

                            swapHeadings ? (
                                <Fragment>
                                    <SecondHeading
                                        secondHeading={secondHeading}
                                        secondStyles={secondStyles}
                                        setAttributes={setAttributes}
                                        mask_switcher={mask_switcher}
                                        textColorTypeSecond={textColorTypeSecond}
                                        secondBackgroundOptions={secondBackgroundOptions}
                                    />
                                    {/* Keep the following empty spaces to handle the richtext editable text smoothly */}
                                    {!secondHeading ? " " : ""}
                                    {!firstHeading ? " " : ""}
                                    <FirstHeading
                                        firstHeading={firstHeading}
                                        firstStyles={firstStyles}
                                        setAttributes={setAttributes}
                                        mask_switcher={mask_switcher}
                                        textColorType={textColorType}
                                        firstBackgroundOptions={firstBackgroundOptions}
                                    />
                                </Fragment>
                            ) : (
                                <Fragment>
                                    <FirstHeading
                                        firstHeading={firstHeading}
                                        firstStyles={firstStyles}
                                        setAttributes={setAttributes}
                                        mask_switcher={mask_switcher}
                                        textColorType={textColorType}
                                        firstBackgroundOptions={firstBackgroundOptions}
                                    />
                                    {/* Keep the following empty spaces to handle the richtext editable text smoothly */}
                                    {!firstHeading ? " " : ""}
                                    {!secondHeading ? " " : ""}
                                    <SecondHeading
                                        secondHeading={secondHeading}
                                        secondStyles={secondStyles}
                                        setAttributes={setAttributes}
                                        mask_switcher={mask_switcher}
                                        textColorTypeSecond={textColorTypeSecond}
                                        secondBackgroundOptions={secondBackgroundOptions}
                                    />
                                </Fragment>
                            )
                        )}
                    </div>
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
