/**
 * External dependencies
 */
import clsx from "clsx";
import { Player } from "@lottiefiles/react-lottie-player";
/**
 * WordPress dependencies
 */
import { Fragment, useRef, useEffect, useMemo } from "@wordpress/element";
import { __ } from "@wordpress/i18n";
import { useBlockProps, RichText } from "@wordpress/block-editor";
import { compose } from "@wordpress/compose";
/**
 * Internal dependencies
 */
import { renderSVGIcon } from "@pbg/helpers";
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
import loadStyles from "./styling";

function Edit(props) {
    const {
        setAttributes,
        clientId,
        context,
        attributes,
        className,
        deviceType,
    } = props;

    const lottieplayer = useRef(null);

    const {
        blockId,
        showIcon,
        title,
        iconTypeSelect,
        selectedIcon,
        imageID,
        imageURL,
        alt,
        lottieURl,
        loop,
        reversedir,
        svgUrl,
        imgTagWidth,
        imgTagHeight,
        description,
        parentIconTypeSelect,
        parentSelectedIcon,
        parentSvgUrl,
        parentImageID,
        parentImageURL,
        parentImgTagWidth,
        parentImgTagHeight,
        parentLottieURl,
        parentLoop,
        parentReversedir,
    } = attributes;

    const { layoutPos, divider } = context;

    const reverse = reversedir ? -1 : 1;

    const parentReverse = parentReversedir ? -1 : 1;

    const blockProps = useBlockProps({
        className: clsx(blockId, "premium-bullet-list__wrapper", className),
    });

    const blockStyles = useMemo(
        () => loadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    const SVGIcon = useMemo(
        () => renderSVGIcon(iconTypeSelect ? svgUrl : parentSvgUrl),
        [iconTypeSelect, svgUrl, parentSvgUrl],
    );

    const finalIcon = iconTypeSelect ? selectedIcon : parentSelectedIcon;
    const finalImageURL = iconTypeSelect ? imageURL : parentImageURL;

    useBlockId(props, "premium-list-item");

    useEffect(() => {
        if (layoutPos !== attributes.layoutPos) {
            setAttributes({ layoutPos: layoutPos });
        }
        if (divider !== attributes.divider) {
            setAttributes({ divider: divider });
        }
    }, [layoutPos, divider]);

    useEffect(() => {
        if (lottieplayer.current) {
            if (iconTypeSelect === "lottie") {
                lottieplayer.current.setPlayerDirection(reverse);
                lottieplayer.current.setLoop(loop);

                if (loop) {
                    lottieplayer.current.play();
                }
            } else if (parentIconTypeSelect === "lottie") {
                lottieplayer.current.setPlayerDirection(parentReverse);
                lottieplayer.current.setLoop(parentLoop);

                if (parentLoop) {
                    lottieplayer.current.play();
                }
            }
        }
    }, [
        iconTypeSelect,
        parentIconTypeSelect,
        reverse,
        loop,
        parentLoop,
        parentReverse,
    ]);

    return (
        <Fragment>
            <Inspector {...{ attributes, setAttributes }} />
            <li
                {...blockProps}
                style={{
                    ...props.style,
                }}
            >
                <PBGCssLoader {...{ blockStyles }} />
                <BlockContent blockProps={props}>
                    <div className={`premium-bullet-list__content-wrap`}>
                        {showIcon && (
                            <div className="premium-bullet-list__icon-wrap">
                                {(iconTypeSelect || parentIconTypeSelect) ===
                                    "icon" && (
                                    <span className="premium-bullet-list__content-icon">
                                        <GenIcon
                                            className={`premium-bullet-list-icon ${finalIcon}`}
                                            name={finalIcon}
                                            htmltag={"span"}
                                            icon={
                                                "fa" ===
                                                finalIcon.substring(0, 2)
                                                    ? FaIco[finalIcon]
                                                    : Ico[finalIcon]
                                            }
                                        />
                                    </span>
                                )}
                                {(imageURL || parentImageURL) &&
                                    (iconTypeSelect || parentIconTypeSelect) ===
                                        "img" && (
                                        <img
                                            src={
                                                iconTypeSelect
                                                    ? imageURL
                                                    : parentImageURL
                                            }
                                            className={`wp-image-${
                                                iconTypeSelect
                                                    ? imageID
                                                    : parentImageID
                                            }`}
                                            alt={alt}
                                            loading="lazy"
                                            width={
                                                iconTypeSelect
                                                    ? imgTagWidth
                                                    : parentImgTagWidth
                                            }
                                            height={
                                                iconTypeSelect
                                                    ? imgTagHeight
                                                    : parentImgTagHeight
                                            }
                                        />
                                    )}
                                {(svgUrl || parentSvgUrl) &&
                                    "svg" ===
                                        (iconTypeSelect ||
                                            parentIconTypeSelect) && (
                                        <div
                                            id={`premium-list-item-svg-${blockId}`}
                                            className="premium-list-item-svg-class"
                                        >
                                            {SVGIcon}
                                        </div>
                                    )}
                                {(lottieURl || parentLottieURl) &&
                                    "lottie" ===
                                        (iconTypeSelect ||
                                            parentIconTypeSelect) && (
                                        <span className="premium-lottie-animation">
                                            <Player
                                                ref={lottieplayer}
                                                src={
                                                    iconTypeSelect
                                                        ? lottieURl
                                                        : parentLottieURl
                                                }
                                                loop={
                                                    iconTypeSelect
                                                        ? loop
                                                        : parentLoop
                                                }
                                                autoplay={true}
                                            />
                                        </span>
                                    )}
                            </div>
                        )}
                        <div className="premium-bullet-list__label-wrap">
                            <RichText
                                tagName="span"
                                placeholder={__("Title")}
                                value={title}
                                className="premium-bullet-list__label"
                                onChange={(val) =>
                                    setAttributes({ title: val })
                                }
                                multiline={false}
                                allowedformats={[]}
                            />
                            {description && (
                                <span className="premium-bullet-list__description">
                                    {description}
                                </span>
                            )}
                        </div>
                    </div>
                </BlockContent>
            </li>
            {divider && (
                <div
                    className={`premium-bullet-list-divider-${layoutPos}`}
                ></div>
            )}
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
