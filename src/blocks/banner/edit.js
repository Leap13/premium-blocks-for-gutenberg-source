/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose } from "@wordpress/compose";
import { useDispatch } from "@wordpress/data";
import { store as noticesStore } from "@wordpress/notices";
import { Fragment, useMemo, useCallback } from "@wordpress/element";
import {
    RichText,
    MediaPlaceholder,
    useBlockProps,
} from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import { BlockContent, addPreviewType, PBGCssLoader, useBlockId } from "@pbg/components";
import Inspector from "./inspector";
import LoadStyles from "./styling";

function Edit(props) {
    const { setAttributes, className, clientId, attributes, deviceType } =
        props;

    const {
        cover,
        imageURL,
        alt,
        title,
        titleTag,
        desc,
        effect,
        blockId,
        imgTagWidth,
        imgTagHeight,
        responsive,
        hoverEffect,
        hovered,
        hoverBackground,
        height,
    } = attributes;

    const { createErrorNotice } = useDispatch(noticesStore);

    const onUploadError = useCallback((message) => {
        createErrorNotice(message, { type: "snackbar" });
        setAttributes({
            imageID: undefined,
            imageURL: undefined,
            alt: undefined,
            imgTagWidth: undefined,
            imgTagHeight: undefined,
        });
    }, []);

    const handleSelectImage = useCallback((media) => {
        if (!media || !media.url) {
            setAttributes({
                imageID: undefined,
                imageURL: undefined,
                alt: undefined,
                imgTagWidth: undefined,
                imgTagHeight: undefined,
            });
            return;
        }

        setAttributes({
            imageID: media?.id,
            imageURL: media?.url,
            alt: media?.alt,
            imgTagWidth: media?.width ?? media?.media_details?.width,
            imgTagHeight: media?.height ?? media?.media_details?.height,
        });
    }, []);

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    useBlockId(props, "premium-banner");

    return cover && cover.length ? (
        <div>
            <img
                src={cover}
                alt="banner"
                width="100%"
                style={{ width: "100%" }}
            />
        </div>
    ) : (
        <Fragment>
            <Inspector
                attributes={attributes}
                setAttributes={setAttributes}
                handleSelectImage={handleSelectImage}
                onUploadError={onUploadError}
            />
            <div
                {...useBlockProps({
                    className: clsx(
                        blockId,
                        `premium-banner__responsive_${responsive}`,
                        className,
                    ),
                })}
                style={{
                    ...props.style,
                }}
            >
                <PBGCssLoader {...{ blockStyles }} />
                {!imageURL && (
                    <MediaPlaceholder
                        labels={{
                            title: __(
                                "Premium Banner",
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
                            setAttributes({ imageURL: value })
                        }
                        onSelect={handleSelectImage}
                        onError={onUploadError}
                    />
                )}
                {imageURL && (
                    <BlockContent blockProps={props}>
                        <div className="premium-banner">
                            <div
                                className={clsx(
                                    "premium-banner__inner",
                                    "premium-banner__min",
                                    `premium-banner__${effect}`,
                                    `premium-banner__${hoverEffect}`,
                                    `hover_${hovered}`,
                                )}
                            >
                                <div
                                    className={clsx(
                                        "premium-banner__bg-overlay",
                                        {
                                            "premium-banner-hover-overlay":
                                                !hoverBackground,
                                        },
                                    )}
                                ></div>
                                <div
                                    className={clsx(
                                        "premium-banner__img_wrap",
                                        `premium-banner__${height}`,
                                    )}
                                >
                                    <img
                                        className="premium-banner__img"
                                        alt={alt}
                                        src={imageURL}
                                        width={imgTagWidth}
                                        height={imgTagHeight}
                                        loading="lazy"
                                    />
                                </div>
                                <div className="premium-banner__content">
                                    <div className="premium-banner__title_wrap">
                                        <RichText
                                            tagName={titleTag.toLowerCase()}
                                            className="premium-banner__title"
                                            value={title}
                                            onChange={(newText) =>
                                                setAttributes({
                                                    title: newText,
                                                })
                                            }
                                            allowedformats={[]}
                                        />
                                    </div>
                                    <div className="premium-banner__desc_wrap">
                                        <RichText
                                            tagName="p"
                                            className="premium-banner__desc"
                                            value={desc}
                                            onChange={(newText) =>
                                                setAttributes({ desc: newText })
                                            }
                                            allowedformats={[]}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </BlockContent>
                )}
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
