/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { getBlobByURL, isBlobURL, revokeBlobURL } from "@wordpress/blob";
import { useDispatch, useSelect } from "@wordpress/data";
import { compose } from "@wordpress/compose";
import {
    MediaPlaceholder,
    useBlockProps,
    store as blockEditorStore,
} from "@wordpress/block-editor";
import { useEffect, useState, useMemo, useCallback } from "@wordpress/element";
import { store as noticesStore } from "@wordpress/notices";
import { store as coreStore } from "@wordpress/core-data";

/**
 * Internal dependencies
 */
import { DefaultImage, addPreviewType, PBGCssLoader, useBlockId } from "@pbg/components";
import { getPaddingCss, getMarginCss } from "@pbg/helpers";
import LoadStyles from "./styling";
import Image from "./image";
import Setting from "./Setting";
import {
    LINK_DESTINATION_ATTACHMENT,
    LINK_DESTINATION_CUSTOM,
    LINK_DESTINATION_MEDIA,
    LINK_DESTINATION_NONE,
    ALLOWED_MEDIA_TYPES,
} from "./constants";
import PBG_Block_Icons from "../../../assets/icons/block-icons";

export const pickRelevantMediaFiles = (image, size) => {
    const imageProps = Object.fromEntries(
        Object.entries(image ?? {}).filter(([key]) =>
            ["alt", "id", "link", "caption"].includes(key),
        ),
    );

    imageProps.url =
        image?.sizes?.[size]?.url ||
        image?.media_details?.sizes?.[size]?.source_url ||
        image.url;

    return imageProps;
};

// Is the url for the image hosted externally. An externally hosted image has no id and is not a blob url.
export const isExternalImage = (id, url) => url && !id && !isBlobURL(url);

const isTemporaryImage = (id, url) => !id && isBlobURL(url);

// Checks if WP generated the specified image size. Size generation is skipped when the image is smaller than the said size.
function hasDefaultSize(image, defaultSize) {
    return (
        "url" in (image?.sizes?.[defaultSize] ?? {}) ||
        "source_url" in (image?.media_details?.sizes?.[defaultSize] ?? {})
    );
}

export function ImageEdit(props) {
    const { attributes, setAttributes, isSelected, className, clientId } =
        props;

    const {
        url = "",
        caption,
        id,
        blockId,
        cover,
        margin,
        padding,
    } = attributes;

    const [temporaryURL, setTemporaryURL] = useState();

    const { imageDefaultSize, imageSizes, mediaUpload } = useSelect(
        (select) => {
            const settings = select(blockEditorStore).getSettings();

            return {
                imageDefaultSize: settings.imageDefaultSize,
                imageSizes: settings.imageSizes,
                mediaUpload: settings.mediaUpload,
            };
        },
        [],
    );

    const image = useSelect(
        (select) =>
            id
                ? select(coreStore).getEntityRecord(
                      "postType",
                      "attachment",
                      id,
                      { context: "view" },
                  )
                : null,
        [id],
    );

    const { createErrorNotice } = useDispatch(noticesStore);

    const isExternal = isExternalImage(id, url);
    const src = isExternal ? url : undefined;
    const mediaPreview = !!url && <DefaultImage className={className} />;

    const blockProps = useBlockProps({
        className: clsx(className, blockId, "premium-image"),
    });

    const blockStyles = useMemo(
        () => LoadStyles(attributes, props.deviceType),
        [attributes, props.deviceType],
    );

    function onUploadError(message) {
        createErrorNotice(message, { type: "snackbar" });
        setAttributes({
            src: undefined,
            id: undefined,
            url: undefined,
        });
        setTemporaryURL(undefined);
    }

    const onSelectImage = useCallback(
        (media) => {
            if (!media || !media.url) {
                setAttributes({
                    url: undefined,
                    alt: undefined,
                    id: undefined,
                    title: undefined,
                    caption: undefined,
                });
                return;
            }

            if (isBlobURL(media.url)) {
                setTemporaryURL(media.url);
                return;
            }

            setTemporaryURL();

            let mediaAttributes = pickRelevantMediaFiles(
                media,
                imageDefaultSize,
            );

            if (caption && !mediaAttributes.caption) {
                const { caption: omittedCaption, ...restMediaAttributes } =
                    mediaAttributes;
                mediaAttributes = restMediaAttributes;
            }

            let additionalAttributes;

            if (!media.id || media.id !== id) {
                additionalAttributes = {
                    sizeSlug: hasDefaultSize(media, imageDefaultSize)
                        ? imageDefaultSize
                        : "full",
                };
            } else {
                additionalAttributes = { url };
            }

            let linkDestination = attributes.linkDestination;
            if (!linkDestination) {
                switch (
                    window?.wp?.media?.view?.settings?.defaultProps?.link ||
                    LINK_DESTINATION_NONE
                ) {
                    case "file":
                    case LINK_DESTINATION_MEDIA:
                        linkDestination = LINK_DESTINATION_MEDIA;
                        break;
                    case "post":
                    case LINK_DESTINATION_ATTACHMENT:
                        linkDestination = LINK_DESTINATION_ATTACHMENT;
                        break;
                    case LINK_DESTINATION_CUSTOM:
                        linkDestination = LINK_DESTINATION_CUSTOM;
                        break;
                    case LINK_DESTINATION_NONE:
                        linkDestination = LINK_DESTINATION_NONE;
                        break;
                }
            }

            // Check if the image is linked to it's media.
            let href;
            switch (linkDestination) {
                case LINK_DESTINATION_MEDIA:
                    href = media.url;
                    break;
                case LINK_DESTINATION_ATTACHMENT:
                    href = media.link;
                    break;
            }
            mediaAttributes.href = href;

            setAttributes({
                ...mediaAttributes,
                ...additionalAttributes,
                linkDestination,
            });
        },
        [
            id,
            url,
            caption,
            imageDefaultSize,
            attributes.linkDestination,
            window?.wp?.media?.view?.settings?.defaultProps?.link,
        ],
    );

    function onSelectURL(newURL) {
        if (newURL !== url) {
            setAttributes({
                url: newURL,
                id: undefined,
                sizeSlug: imageDefaultSize,
            });
        }
    }

    useBlockId(props, "premium-image");

    let isTemp = isTemporaryImage(id, url);

    useEffect(() => {
        if (!isTemp) {
            return;
        }

        const file = getBlobByURL(url);

        if (file) {
            mediaUpload({
                filesList: [file],
                onFileChange: ([img]) => {
                    onSelectImage(img);
                },
                allowedTypes: ALLOWED_MEDIA_TYPES,
                onError: (message) => {
                    isTemp = false;
                    onUploadError(message);
                },
            });
        }
       }, [isTemp, url, mediaUpload, onSelectImage, onUploadError]);
       
    useEffect(() => {
        if (isTemp) {
            setTemporaryURL(url);
            return;
        }
        revokeBlobURL(temporaryURL);
    }, [isTemp, url]);

    return cover.length ? (
        <img
            src={cover}
            alt="image"
            width="100%"
            style={{
                border: `1px solid #DDDDDD`,
            }}
        />
    ) : (
        <figure
            {...blockProps}
            style={{
                ...props.style,
                ...getPaddingCss(padding, props.deviceType),
                ...getMarginCss(margin, props.deviceType),
            }}
        >
            <Setting
                attributes={attributes}
                setAttributes={setAttributes}
                image={image}
                imageSizes={imageSizes}
                onSelectImage={onSelectImage}
            />
            <PBGCssLoader {...{ blockStyles }} />
            {(temporaryURL || url) && (
                <Image
                    temporaryURL={temporaryURL}
                    attributes={attributes}
                    setAttributes={setAttributes}
                    isSelected={isSelected}
                    onSelectImage={onSelectImage}
                    onSelectURL={onSelectURL}
                    onUploadError={onUploadError}
                    mediaUpload={mediaUpload}
                    image={image}
                    props={props}
                />
            )}

            <MediaPlaceholder
                icon={PBG_Block_Icons?.image}
                labels={{
                    title: __("Premium Image", "premium-blocks-for-gutenberg"),
                    instructions: __(
                        "Upload an image file, pick one from your media library, or add one with a URL.",
                        "premium-blocks-for-gutenberg",
                    ),
                }}
                onSelect={onSelectImage}
                onSelectURL={onSelectURL}
                onError={onUploadError}
                accept="image/*"
                allowedTypes={ALLOWED_MEDIA_TYPES}
                value={{ id, src }}
                mediaPreview={mediaPreview}
                disableMediaButtons={temporaryURL || url}
            />
        </figure>
    );
}

export default compose(addPreviewType)(ImageEdit);
