/**
 * External dependencies
 */
import clsx from "clsx";
import { Player } from "@lottiefiles/react-lottie-player";
/**
 * Wordpress dependencies
 */
import { compose } from "@wordpress/compose";
import { __ } from "@wordpress/i18n";
import { Fragment, useEffect, useRef, useMemo } from "@wordpress/element";
import { RichText, useBlockProps } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import {
    handleResponsiveSingleValue,
    renderSVGIcon,
} from "@pbg/helpers";
import {
    GenIcon,
    FaIco,
    Ico,
    BlockContent,
    addPreviewType,
    PBGCssLoader,
    useBlockId,
} from "@pbg/components";
import Inspector from "./inspector";
import LoadStyles from "./styling";

function Edit(props) {
    const { setAttributes, className, clientId, attributes, deviceType } =
        props;

    const {
        btnText,
        btnSize,
        effect,
        effectDir,
        btnStyles,
        blockId,
        showIcon,
        iconPosition,
        iconSize,
        icons,
        iconType,
        iconTypeSelect,
        lottieURl,
        loop,
        reversedir,
        imageURL,
        alt,
        imgTagWidth,
        imgTagHeight,
        svgUrl,
        selectedIcon,
        btnWidth,
        hasCustomWidth,
        updateContent
    } = attributes;

    const lottieplayer = useRef(null);

    const reverse = reversedir ? -1 : 1;

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    const SVGIcon = useMemo(() => renderSVGIcon(svgUrl), [svgUrl]);

    useBlockId(props, "premium-button");

    useEffect(() => {
       if(!updateContent) setAttributes({ updateContent: true });
        if (handleResponsiveSingleValue(deviceType, btnWidth)) {
            setAttributes({ hasCustomWidth: true });
        }
    }, [btnWidth, deviceType]);

    useEffect(() => {
        if (lottieplayer.current) {
            lottieplayer.current.setPlayerDirection(reverse);

            lottieplayer.current.setLoop(loop);

            if (loop) {
                lottieplayer.current.play();
            }
        }
    }, [reverse, loop]);

    return (
        <Fragment>
            <Inspector attributes={attributes} setAttributes={setAttributes} />
            <div
                {...useBlockProps({
                    className: clsx(
                        className,
                        `premium-button__wrap ${blockId} premium-button__${effect} premium-button__${effectDir} ${
                            hasCustomWidth ? "hasCustomWidth" : ""
                        }`,
                    ),
                })}
                style={{
                    ...props.style,
                }}
            >
                <PBGCssLoader {...{ blockStyles }} />
                <BlockContent blockProps={props}>
                    {React.createElement(
                        "div",
                        {
                            className: `premium-button wp-block-button__link premium-button__${btnSize}  premium-button__${iconPosition} premium-button-type`,
                            style: {
                                color:
                                    btnStyles[0].textColor &&
                                    `${btnStyles[0].textColor}`,
                            },
                        },

                        <Fragment>
                            {showIcon && (
                                <Fragment>
                                    {iconTypeSelect == "icon" && (
                                        <GenIcon
                                            className={`premium-button-icon ${selectedIcon} ${iconType}`}
                                            name={selectedIcon}
                                            size={handleResponsiveSingleValue(
                                                deviceType,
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
                                    )}
                                    {iconTypeSelect == "img" && (
                                        <img
                                            src={imageURL}
                                            alt={alt}
                                            loading="lazy"
                                            width={imgTagWidth}
                                            height={imgTagHeight}
                                        />
                                    )}
                                    {iconTypeSelect == "lottie" &&
                                        lottieURl && (
                                            <span className="premium-lottie-animation">
                                                <Player
                                                    ref={lottieplayer}
                                                    src={lottieURl}
                                                    loop={loop}
                                                    autoplay={true}
                                                />
                                            </span>
                                        )}
                                    {"svg" === iconTypeSelect && (
                                        <div
                                            id={`premium-button-svg-${blockId}`}
                                            className="premium-button-svg-class"
                                            data-src={svgUrl}
                                        >
                                            {SVGIcon}
                                        </div>
                                    )}
                                </Fragment>
                            )}
                            <RichText
                                className="premium-button-text-edit"
                                value={btnText}
                                onChange={(value) =>
                                    setAttributes({ btnText: value })
                                }
                                allowedformats={[]}
                            />
                        </Fragment>,
                    )}
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
