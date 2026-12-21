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
import { useEffect, Fragment, useRef, useMemo } from "@wordpress/element";
import { useBlockProps } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import {
    GenIcon,
    FaIco,
    Ico,
    BlockContent,
    addPreviewType,
    PBGCssLoader,
    useBlockId,
} from "@pbg/components";
import { renderSVGIcon } from "@pbg/helpers";
import Inspector from "./inspector";
import LoadStyles from "./styling";

function Edit(props) {
    const {
        attributes,
        setAttributes,
        className,
        context,
        clientId,
        deviceType,
    } = props;
    const { hoversEffect } = context;

    const {
        blockId,
        imageURL,
        alt,
        selectedIcon,
        hoverEffect,
        lottieURl,
        loop,
        reversedir,
        svgUrl,
        icons,
        imgTagWidth,
        imgTagHeight,
        classes,
        iconTypeSelect,
    } = attributes;

    const reverse = reversedir ? -1 : 1;

    const lottieplayer = useRef(null);

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    const SVGIcon = useMemo(() => renderSVGIcon(svgUrl), [svgUrl]);

    useEffect(() => {
        if (hoversEffect !== attributes.hoversEffect) {
            setAttributes({ hoversEffect: hoversEffect });
        }
    }, [hoversEffect]);

     useBlockId(props, "premium-icon");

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
                        `premium-icon ${blockId} premium-icon__container ${classes}`,
                    ),
                })}
                data-icontype={iconTypeSelect}
                style={{
                    ...props.style,
                }}
            >
                <PBGCssLoader {...{ blockStyles }} />
                <BlockContent blockProps={props}>
                    <div className={`premium-icon-container`}>
                        <div
                            className={`premium-icon-content premium-icon__${
                                hoverEffect !== "none" || !hoversEffect
                                    ? hoverEffect
                                    : hoversEffect
                            }`}
                        >
                            {"icon" === iconTypeSelect && (
                                <GenIcon
                                    className={`premium-icon premium-icon-type ${selectedIcon}`}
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
                            {imageURL && "img" === iconTypeSelect && (
                                <img
                                    src={imageURL}
                                    width={imgTagWidth}
                                    height={imgTagHeight}
                                    loading="lazy"
                                    alt={alt}
                                />
                            )}
                            {"svg" === iconTypeSelect && (
                                <div
                                    id={`premium-icon-svg-${blockId}`}
                                    className="premium-icon-svg-class"
                                    data-src={svgUrl}
                                >
                                    {SVGIcon}
                                </div>
                            )}
                            {lottieURl && "lottie" === iconTypeSelect && (
                                <span className="premium-icon premium-lottie-animation">
                                    <Player
                                        ref={lottieplayer}
                                        src={lottieURl}
                                        loop={loop}
                                        autoplay={true}
                                    />
                                </span>
                            )}
                        </div>
                    </div>
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
