/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * Wordpress dependencies
 */
import { isBlobURL } from "@wordpress/blob";
import {
    Spinner,
    ToolbarButton,
    ToolbarGroup,
    Dashicon,
} from "@wordpress/components";
import { useSelect, useDispatch } from "@wordpress/data";
import {
    BlockControls,
    RichText,
    ImageURLInputUI as _ImageURLInputUI,
    __experimentalImageURLInputUI as _ExperimentalImageURLInputUI,
    MediaReplaceFlow,
    store as blockEditorStore,
} from "@wordpress/block-editor";
// Stable in WP7; fall back to experimental on WP6
const ImageURLInputUI = _ImageURLInputUI ?? _ExperimentalImageURLInputUI;
import { useEffect, useState, useRef, useMemo } from "@wordpress/element";
import { __, _x, sprintf } from "@wordpress/i18n";
import { getFilename } from "@wordpress/url";
import { store as noticesStore } from "@wordpress/notices";

/**
 * Internal dependencies
 */
import { BlockContent, Icons } from "@pbg/components";
import { isExternalImage } from "./edit";
import { ALLOWED_MEDIA_TYPES } from "./constants";

export default function Image({
    temporaryURL,
    attributes,
    setAttributes,
    isSelected,
    onSelectImage,
    onSelectURL,
    onUploadError,
    mediaUpload,
    image,
    props,
}) {
    const {
        url = "",
        alt,
        caption,
        id,
        href,
        rel,
        linkClass,
        linkDestination,
        linkTarget,
        hoverEffect,
        enableCaption,
        enableOverlay,
        disableLazy,
        naturalWidth,
        naturalHeight,
    } = attributes;

    const [{ loadedNaturalWidth, loadedNaturalHeight }, setLoadedNaturalSize] =
        useState({});

    const [externalBlob, setExternalBlob] = useState();

    const imageRef = useRef();

    const { createErrorNotice, createSuccessNotice } =
        useDispatch(noticesStore);

    const { multiSelectedClientIds, getBlockName } = useSelect((select) => {
        const { getMultiSelectedBlockClientIds, getBlockName } =
            select(blockEditorStore);

        return {
            multiSelectedClientIds: getMultiSelectedBlockClientIds(),
            getBlockName,
        };
    }, []);

    const multiImageSelection =
        multiSelectedClientIds.length &&
        multiSelectedClientIds.every(
            (_clientId) => getBlockName(_clientId) === "premium/image",
        );

    const canUploadMedia = !!mediaUpload;

    const defaultedAlt = useMemo(() => {
        if (alt) return alt;

        const filename = getFilename(url);
        return filename
            ? sprintf(
                __(
                    "This image has an empty alt attribute; its file name is %s",
                ),
                filename,
            )
            : __("This image has an empty alt attribute");
    }, [alt, url]);

    function uploadExternal() {
        mediaUpload({
            filesList: [externalBlob],
            onFileChange([img]) {
                onSelectImage(img);

                if (isBlobURL(img.url)) {
                    return;
                }

                setExternalBlob();
                createSuccessNotice(__("Image uploaded."), {
                    type: "snackbar",
                });
            },
            allowedTypes: ALLOWED_MEDIA_TYPES,
            onError(message) {
                createErrorNotice(message, { type: "snackbar" });
            },
        });
    }

    useEffect(() => {
        if (!isExternalImage(id, url) || !isSelected || !canUploadMedia) {
            setExternalBlob();
            return;
        }

        if (externalBlob) return;

        window
            // Avoid cache, which seems to help avoid CORS problems.
            .fetch(url.includes("?") ? url : url + "?")
            .then((response) => response.blob())
            .then((blob) => setExternalBlob(blob))
            // Do nothing, cannot upload.
            .catch(() => { });
    }, [id, url, isSelected, externalBlob, canUploadMedia]);

    useEffect(() => {
        if (!url) {
            return;
        }

        const getWidth =
            imageRef.current?.naturalWidth || loadedNaturalWidth || undefined;
        const getHeight =
            imageRef.current?.naturalHeight || loadedNaturalHeight || undefined;

        // Avoid marking the post dirty while the image is still loading, or when
        // dimensions already match the saved attributes.
        if (getWidth === undefined && getHeight === undefined) {
            return;
        }

        if (getWidth !== naturalWidth || getHeight !== naturalHeight) {
            setAttributes({
                naturalWidth: getWidth,
                naturalHeight: getHeight,
            });
        }
    }, [
        url,
        loadedNaturalWidth,
        loadedNaturalHeight,
        naturalWidth,
        naturalHeight,
        setAttributes,
    ]);

    const controls = (
        <>
            <BlockControls>
                {!multiImageSelection && (
                    <ToolbarGroup>
                        <ImageURLInputUI
                            url={href || ""}
                            onChangeUrl={(props) => setAttributes(props)}
                            linkDestination={linkDestination}
                            mediaUrl={(image && image.source_url) || url}
                            mediaLink={image && image.link}
                            linkTarget={linkTarget}
                            linkClass={linkClass}
                            rel={rel}
                        />
                    </ToolbarGroup>
                )}
            </BlockControls>
            {!multiImageSelection && (
                <BlockControls group="other">
                    <MediaReplaceFlow
                        mediaId={id}
                        mediaURL={url}
                        allowedTypes={ALLOWED_MEDIA_TYPES}
                        accept="image/*"
                        onSelect={onSelectImage}
                        onSelectURL={onSelectURL}
                        onError={onUploadError}
                    />
                </BlockControls>
            )}
            {!multiImageSelection && externalBlob && (
                <BlockControls>
                    <ToolbarGroup>
                        <ToolbarButton
                            onClick={uploadExternal}
                            icon={
                                <span className="premium-toolbar-button-pb-badge">
                                    <Dashicon icon="upload" />
                                    {Icons.pbBadge}
                                </span>
                            }
                            label={__("Upload external image")}
                        />
                    </ToolbarGroup>
                </BlockControls>
            )}
        </>
    );

    const img = (
        <div className={`premium-image-container`}>
            <div
                className={`premium-image-wrap premium-image-wrap-${hoverEffect} `}
            >
                {enableOverlay && <div className="premium-image-overlay"></div>}
                <img
                    src={temporaryURL || url}
                    alt={defaultedAlt}
                    className={clsx({
                        "no-lazyload": disableLazy,
                    })}
                    onLoad={(event) => {
                        setLoadedNaturalSize({
                            loadedNaturalWidth: event.target?.naturalWidth,
                            loadedNaturalHeight: event.target?.naturalHeight,
                        });
                    }}
                    ref={imageRef}
                    width={naturalWidth}
                    height={naturalHeight}
                />
                {temporaryURL && <Spinner />}
            </div>
        </div>
        /* eslint-enable jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/click-events-have-key-events */
    );

    return (
        <>
            <BlockContent blockProps={props}>
                {controls}
                {img}
                {enableCaption &&
                    (!RichText.isEmpty(caption) || isSelected) && (
                        <RichText
                            identifier="caption"
                            className={`premium-image-caption`}
                            tagName="figcaption"
                            aria-label={__("Image caption text")}
                            placeholder={__("Add caption")}
                            value={caption}
                            allowedformats={[]}
                            onChange={(value) =>
                                setAttributes({ caption: value })
                            }
                        />
                    )}
            </BlockContent>
        </>
    );
}
