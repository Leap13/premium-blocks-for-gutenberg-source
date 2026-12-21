/**
 * External dependencies
 */
import { Player } from "@lottiefiles/react-lottie-player";
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose } from "@wordpress/compose";
import { useEffect, Fragment, useRef, useMemo } from "@wordpress/element";
import { MediaPlaceholder, useBlockProps } from "@wordpress/block-editor";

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
    const { setAttributes, className, clientId, attributes, deviceType } =
        props;

    const lottieplayer = useRef(null);

    const {
        cover,
        blockId,
        imageURL,
        alt,
        iconStyles,
        selectedIcon,
        imgTagHeight,
        imgTagWidth,
        svgUrl,
        lottieURl,
        loop,
        reversedir,
        iconTypeSelect,
    } = attributes;

    const reverse = reversedir ? -1 : 1;

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    const SVGIcon = useMemo(() => renderSVGIcon(svgUrl), [svgUrl]);

    useBlockId(props, "premium-image-separator");

    useEffect(() => {
        if (lottieplayer.current) {
            lottieplayer.current.setPlayerDirection(reverse);
            lottieplayer.current.setLoop(loop);

            if (loop) {
                lottieplayer.current.play();
            }
        }
    }, [reverse, loop]);

    return cover.length ? (
        <div>
            <img
                src={cover}
                alt="image-separator"
                width="100%"
                style={{ width: "100%" }}
            />
        </div>
    ) : (
        <Fragment>
            <Inspector attributes={attributes} setAttributes={setAttributes} />
            <div
                {...useBlockProps({
                    className: clsx(
                        className,
                        `premium-image-separator ${blockId}`,
                    ),
                })}
                style={{ ...props.style }}
            >
                <PBGCssLoader blockStyles={blockStyles} />
                <BlockContent blockProps={props}>
                    <div className={`premium-image-separator-container`}>
                        {iconTypeSelect === "icon" && (
                            <GenIcon
                                className={`premium-image-separator-icon ${selectedIcon} premium-image-separator-${iconStyles[0].advancedBorder}`}
                                name={selectedIcon}
                                icon={
                                    "fa" === selectedIcon.substring(0, 2)
                                        ? FaIco[selectedIcon]
                                        : Ico[selectedIcon]
                                }
                            />
                        )}
                        {iconTypeSelect === "img" && (
                            <Fragment>
                                {imageURL ? (
                                    <img
                                        alt={alt}
                                        src={imageURL}
                                        loading="lazy"
                                        width={imgTagWidth}
                                        height={imgTagHeight}
                                    />
                                ) : (
                                    <MediaPlaceholder
                                        labels={{
                                            title: __(
                                                "Premium Image Separator",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            instructions: __(
                                                "Upload an image file, pick one from your media library, or add one with a URL.",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        }}
                                        accept={["image"]}
                                        allowedTypes={["image"]}
                                        value={imageURL}
                                        onSelectURL={(value) =>
                                            setAttributes({
                                                imageURL: value,
                                            })
                                        }
                                        onSelect={(media) => {
                                            setAttributes({
                                                imageID: media.id,
                                                imageURL: media.url,
                                                imgTagWidth: media.width,
                                                imgTagHeight: media.height,
                                            });
                                        }}
                                    />
                                )}
                            </Fragment>
                        )}
                        {"svg" === iconTypeSelect && (
                            <div
                                id={`premium-image-separator-svg-${blockId}`}
                                className="premium-image-separator-svg-class"
                                data-src={svgUrl}
                            >
                                {SVGIcon}
                            </div>
                        )}
                        {lottieURl && "lottie" === iconTypeSelect && (
                            <span className="premium-lottie-animation">
                                <Player
                                    ref={lottieplayer}
                                    src={lottieURl}
                                    loop={loop}
                                    autoplay={true}
                                />
                            </span>
                        )}
                    </div>
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
