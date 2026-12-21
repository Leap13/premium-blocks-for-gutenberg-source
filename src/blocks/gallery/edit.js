/**
 * External dependencies
 */
import clsx from "clsx";
import imagesLoaded from "imagesloaded";
/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useSelect, useDispatch, resolveSelect } from "@wordpress/data";
import {
    useBlockProps,
    MediaPlaceholder,
    store as blockEditorStore,
} from "@wordpress/block-editor";
import {
    Fragment,
    useState,
    useRef,
    useEffect,
    useLayoutEffect,
    useMemo,
    useCallback,
} from "@wordpress/element";
import { compose } from "@wordpress/compose";
import { createBlobURL } from "@wordpress/blob";
import { store as coreStore } from "@wordpress/core-data";
import { store as noticesStore } from "@wordpress/notices";

/**
 * Internal dependencies
 */
import {
    getMarginCss,
    filterEmptyAttributes,
} from "@pbg/helpers";
import { BlockContent, addPreviewType, PBGCssLoader, useBlockId } from "@pbg/components";
import MediaItems from "./MediaItems";
import Inspector from "./Inspector";
import LoadStyles from "./styling";
import PBG_Block_Icons from "../../../assets/icons/block-icons";

export const getRelevantImageProps = (image, size = "large") => {
    const imageProps = Object.fromEntries(
        Object.entries(image ?? {}).filter(([key]) =>
            ["alt", "caption", "id", "url", "title", "description"].includes(
                key,
            ),
        ),
    );
    imageProps.url =
        image?.sizes?.[size]?.url ||
        image?.media_details?.sizes?.[size]?.source_url ||
        image?.url ||
        image?.source_url;

    imageProps.title =
        typeof imageProps?.title === "object"
            ? imageProps?.title?.raw || ""
            : imageProps?.title || "";

    imageProps.description =
        typeof imageProps?.description === "object"
            ? imageProps?.description?.raw || ""
            : imageProps?.description || "";

    return imageProps;
};

const mediaObject = {
    media: {
        id: "",
        url: "",
    },
    width: {
        Desktop: 4,
        Tablet: undefined,
        Mobile: undefined,
    },
    height: {
        Desktop: 4,
        Tablet: undefined,
        Mobile: undefined,
    },
    getFromMedia: false,
    imgTitle: "Image",
    imgDesc: undefined,
    imageLink: false,
    wholeLightbox: false,
    imageLinkUrl: undefined,
    imageLinkTarget: false,
    imageLinkFollow: false,
    Category: "[]",
};

const Edit = (props) => {
    const { className, attributes, setAttributes, clientId, deviceType } =
        props;

    const {
        cover,
        repeaterMedia,
        blockId,
        layout,
        moreButton,
        moreButtonText,
        initalNumImg,
        imgToShow,
        gradientLayer,
        hoverEffect,
        columns,
        repeaterCategory,
        firstCatLabel,
        firstFilter,
        filterTab,
        generalMargin,
        imageSize,
        imgSkin,
        Height,
    } = attributes;

    const postsRef = useRef(null);
    const isotopeRef = useRef(null);
    const imagesLoadedRef = useRef(null);
    const resizeObserverRef = useRef(null);
    const timeoutRef = useRef(null);

    const [filterKey, setFilterKey] = useState("*");
    const [loadMoreNum, setLoadMoreNum] = useState(0);

    const getPostsArray = useCallback(
        (filterValue = "*") => {
            let filteredData = [];
            let displayedData = [];

            if (!filterTab || (filterTab && filterValue === "*")) {
                filteredData = [...repeaterMedia];
            } else {
                filteredData = repeaterMedia.filter((media) => {
                    // Handle invalid or empty category data gracefully
                    if (!media.Category || media.Category === "[]")
                        return false;

                    try {
                        const categories = JSON.parse(media.Category);

                        if (!Array.isArray(categories)) return false;

                        return categories.some((cat) => {
                            // Handle backward compatibility with objects 2_2_11
                            if (typeof cat === "object") {
                                return cat.value === filterValue;
                            }
                            // Handle array of strings
                            if (typeof cat === "string") {
                                return cat === filterValue;
                            }
                            return false;
                        });
                    } catch {
                        return false; // Exclude items with invalid JSON
                    }
                });
            }

            const maxNumber = moreButton
                ? initalNumImg + loadMoreNum
                : filteredData.length;
            displayedData = filteredData.slice(0, maxNumber);

            return { filteredData, displayedData };
        },
        [repeaterMedia, filterTab, moreButton, initalNumImg, loadMoreNum],
    );

    // Get current filter and posts data
    const { filteredData, displayedData } = useMemo(
        () => getPostsArray(filterKey),
        [getPostsArray, filterKey],
    );

    const { isParentBlockVisible, mediaUpload } = useSelect(
        (select) => {
            const { getBlockRootClientId, isBlockVisible, getSettings } =
                select(blockEditorStore);

            return {
                isParentBlockVisible: isBlockVisible(
                    getBlockRootClientId(clientId),
                ),
                mediaUpload: getSettings().mediaUpload,
            };
        },
        [clientId],
    );

    const { createErrorNotice } = useDispatch(noticesStore);

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    const updateLayout = useCallback(() => {
        const galleryElement = postsRef.current;
        if (!galleryElement) return;

        const items = Array.from(
            galleryElement.querySelectorAll(".premium-gallery-item"),
        );
        if (!items.length) return;

        if (layout === "metro") {
            const gridWidth = galleryElement.getBoundingClientRect().width;
            const cellSize = gridWidth / 12;

            const updates = items.map((item, index) => {
                const cells = repeaterMedia[index]?.width?.[deviceType] || 4;
                const vCells = repeaterMedia[index]?.height?.[deviceType] || 4;

                return {
                    item,
                    styles: {
                        width: `${(cells / 12) * 100}%`,
                        height: `${Math.round(vCells * cellSize)}px`,
                    },
                    imageContainer: item.querySelector(
                        ".premium-gallery-img-container",
                    ),
                };
            });

            updates.forEach(({ item, styles, imageContainer }) => {
                item.style.width = styles.width;
                if (imgSkin === "style3") {
                    if (imageContainer)
                        imageContainer.style.height = styles.height;
                    item.style.height = "";
                } else {
                    item.style.height = styles.height;
                    if (imageContainer) imageContainer.style.height = "";
                }
            });
        } else {
            // Reset styles for non-metro layouts
            items.forEach((item) => {
                item.style.width = "";
                item.querySelector(
                    ".premium-gallery-img-container",
                ).style.height = "";
                item.style.height = "";
            });
        }
    }, [layout, repeaterMedia, imgSkin, deviceType]);

    const createIsotopeConfig = (layoutMode) => {
        const baseConfig = {
            itemSelector: ".premium-gallery-item",
            percentPosition: true,
            resize: false,
        };

        if (layoutMode === "fitRows" || layoutMode === "masonry") {
            // Even or Masonry Layout
            return {
                ...baseConfig,
                layoutMode,
                masonry: {
                    columnWidth: ".premium-gallery-item",
                },
            };
        } else {
            // Metro Layout
            return {
                ...baseConfig,
                layoutMode: "masonry",
                masonry: {
                    columnWidth: postsRef.current.clientWidth / 12,
                },
            };
        }
    };

    const initLayout = (retryCount = 0) => {
        if (!postsRef.current) return;

        const { defaultView } = postsRef.current.ownerDocument;

        if (!defaultView?.Isotope) {
            if (retryCount < 10) {
                setTimeout(() => initLayout(retryCount + 1), 100);
            } else {
                console.warn("Isotope library is not loaded.");
            }
            return;
        }

        updateLayout();
        const config = createIsotopeConfig(layout);

        imagesLoadedRef.current = imagesLoaded(postsRef.current, () => {
            isotopeRef.current = new defaultView.Isotope(
                postsRef.current,
                config,
            );

            imagesLoadedRef.current.on("progress", () => {
                isotopeRef.current.arrange();
            });
        });
    };

    const updateIsotopeLayout = (shouldReloadItems = false) => {
        if (!isotopeRef.current) return;

        updateLayout();
        const config = createIsotopeConfig(layout);

        /**
         * Using reloadItems() with arrange() causing issues with item visibility
         * so we added a condition to call it only when adding/removing items.
         */
        if (shouldReloadItems) {
            isotopeRef.current.reloadItems();
        }

        isotopeRef.current.arrange(config);

        imagesLoadedRef.current = imagesLoaded(postsRef.current, () => {
            isotopeRef.current.arrange();

            imagesLoadedRef.current.on("progress", () => {
                isotopeRef.current.arrange();
            });
        });
    };

    const checkMorePosts = () => {
        return filteredData.length > initalNumImg + loadMoreNum;
    };

    const handleFilterKeyChange = (event, value) => {
        if (!event.target.matches("a.category")) {
            return;
        }

        if (value !== filterKey) {
            setLoadMoreNum(0);
        }

        setFilterKey(value);
        const buttonGroup = event.target.closest(
            ".premium-gallery-cats-container",
        );

        buttonGroup.querySelector(".active")?.classList.remove("active");
        event.target.classList.add("active");

        if (isotopeRef.current) {
            const filterValue = value === "*" ? "*" : `.premium-img-${value}`;
            isotopeRef.current.arrange({ filter: filterValue });
        }
    };

    const handleGalleryUpdate = async (media) => {
        const isNewFileUploads =
            Object.prototype.toString.call(media) === "[object FileList]";

        const processedImages = isNewFileUploads
            ? Array.from(media).map((file) => {
                if (!file.url) {
                    return {
                        url: createBlobURL(file),
                    };
                }

                return file;
            })
            : media;

        if (!processedImages?.length) return;

        const updateAttributes = (mediaItems) => {
            const newMediaObjects = mediaItems.map((mediaItem, index) => ({
                ...mediaObject,
                media: getRelevantImageProps(mediaItem, imageSize),
                imgTitle: `image #${index + 1}`,
                id: index,
            }));

            setAttributes({
                repeaterMedia: filterEmptyAttributes(newMediaObjects),
            });
        };

        const allImagesValid = processedImages.every((image) => image?.url);

        if (allImagesValid) {
            updateAttributes(processedImages);
        }

        if (isNewFileUploads) {
            const fileArray = Array.from(media);

            const uploadedMedia = await Promise.all(
                fileArray.map(
                    (file) =>
                        new Promise((resolve, reject) => {
                            mediaUpload({
                                filesList: [file],
                                onFileChange: ([uploadedMedia]) => {
                                    if (uploadedMedia && uploadedMedia.id) {
                                        resolve(uploadedMedia);
                                    }
                                },
                                onError: (error) => {
                                    createErrorNotice(error, {
                                        type: "snackbar",
                                    });
                                    resolve({
                                        id: undefined,
                                        url: undefined,
                                    });
                                },
                                allowedTypes: ["image"],
                            });
                        }),
                ),
            );

            updateAttributes(uploadedMedia);
        } else {
            const detailedMedia = await Promise.all(
                processedImages.map(async (image) => {
                    try {
                        return await resolveSelect(coreStore).getEntityRecord(
                            "postType",
                            "attachment",
                            id,
                            { context: "view" },
                        );
                    } catch (error) {
                        return image;
                    }
                }),
            );

            updateAttributes(detailedMedia);
        }
    };

    useBlockId(props, "premium-gallery");

    // Update all image URLs when imageSize changes
    useEffect(() => {
        if (!repeaterMedia?.length || !imageSize) return;

        const updateImageUrls = async () => {
            const imageIds = repeaterMedia
                .map((mediaItem) => mediaItem?.media?.id)
                .filter(Boolean);

            if (!imageIds.length) return;

            try {
                const images = await resolveSelect(coreStore).getEntityRecords(
                    "postType",
                    "attachment",
                    {
                        include: imageIds,
                        per_page: imageIds.length,
                        context: "view",
                    },
                );

                if (!images?.length) return;

                const imageMap = new Map(images.map((img) => [img.id, img]));

                let hasChanges = false;
                const updatedMedia = repeaterMedia.map((mediaItem) => {
                    const imageId = mediaItem?.media?.id;
                    if (!imageId) return mediaItem;

                    const image = imageMap.get(imageId);
                    if (!image) return mediaItem;

                    const newUrl =
                        image?.sizes?.[imageSize]?.url ||
                        image?.media_details?.sizes?.[imageSize]?.source_url ||
                        image?.url ||
                        image?.source_url;

                    if (newUrl && newUrl !== mediaItem.media.url) {
                        hasChanges = true;
                        return {
                            ...mediaItem,
                            media: {
                                ...mediaItem.media,
                                url: newUrl,
                            },
                        };
                    }

                    return mediaItem;
                });

                if (hasChanges) {
                    setAttributes({
                        repeaterMedia: updatedMedia,
                    });
                }
            } catch (error) {
                console.warn("Failed to fetch images:", error);
            }
        };

        updateImageUrls();
    }, [imageSize]);

    useEffect(() => {
        if (filterTab) {
            const filter = firstFilter ? "*" : repeaterCategory[0].value;
            setFilterKey(filter);
        } else {
            setFilterKey("*");
        }
    }, [filterTab, firstFilter]);

    useLayoutEffect(() => {
        initLayout();

        return () => {
            if (isotopeRef.current) {
                isotopeRef.current.destroy();
                isotopeRef.current = null;
            }
            if (imagesLoadedRef.current) {
                imagesLoadedRef.current.off("always");
                imagesLoadedRef.current.off("progress");
                imagesLoadedRef.current = null;
            }
        };
    }, [postsRef.current]);

    useLayoutEffect(() => {
        resizeObserverRef.current = new ResizeObserver(() => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);

            timeoutRef.current = setTimeout(() => {
                updateIsotopeLayout();
            }, 100);
        });

        if (postsRef.current) {
            updateIsotopeLayout();
            resizeObserverRef.current.observe(postsRef.current);
        }

        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            if (resizeObserverRef.current)
                resizeObserverRef.current.disconnect();
            if (imagesLoadedRef.current) {
                imagesLoadedRef.current.off("always");
                imagesLoadedRef.current = null;
            }
        };
    }, [
        displayedData,
        moreButton,
        layout,
        columns,
        repeaterMedia,
        imgSkin,
        deviceType,
        Height,
        postsRef.current,
    ]);

    useEffect(() => {
        if (isParentBlockVisible && isotopeRef.current) {
            isotopeRef.current.layout();
        }
    }, [isParentBlockVisible]);

    useEffect(() => {
        updateIsotopeLayout(true);
    }, [repeaterMedia.length]);

    return cover.length ? (
        <div>
            <img
                src={cover}
                alt="gallery"
                width="100%"
                style={{ width: "100%" }}
            />
        </div>
    ) : (
        <Fragment>
            <Inspector {...{ attributes, setAttributes, setLoadMoreNum }} />
            <div
                {...useBlockProps({
                    className: clsx(
                        className,
                        `${blockId} premium-media-gallery premium-img-gallery premium-img-gallery-${layout} ${hoverEffect}`,
                    ),
                })}
                style={{
                    ...props.style,
                    ...getMarginCss(generalMargin, deviceType),
                }}
            >
                {repeaterMedia.length === 0 ? (
                    <Fragment>
                        <MediaPlaceholder
                            icon={PBG_Block_Icons?.gallery}
                            labels={{
                                title: __(
                                    "Premium Gallery",
                                    "premium-blocks-for-gutenberg",
                                ),
                                instructions: __(
                                    "Upload images or select from your media library.",
                                    "premium-blocks-for-gutenberg",
                                ),
                            }}
                            handleUpload={false}
                            onSelect={handleGalleryUpdate}
                            onError={(error) =>
                                createErrorNotice(error, { type: "snackbar" })
                            }
                            accept="image/*"
                            allowedTypes={["image"]}
                            multiple={true}
                            addToGallery={true}
                            gallery={true}
                            disableDropZone={true}
                        />
                    </Fragment>
                ) : (
                    <Fragment>
                        <PBGCssLoader {...{ blockStyles }} />
                        <BlockContent blockProps={props}>
                            {filterTab && (
                                <div className="premium-img-gallery-filter">
                                    <ul className="premium-gallery-cats-container">
                                        {firstFilter && (
                                            <li
                                                data-filter="*"
                                                onClick={(event) =>
                                                    handleFilterKeyChange(
                                                        event,
                                                        "*",
                                                    )
                                                }
                                            >
                                                <a
                                                    className={`category ${firstFilter
                                                            ? "active"
                                                            : ""
                                                        }`}
                                                >
                                                    {firstCatLabel !== ""
                                                        ? firstCatLabel
                                                        : "All"}
                                                </a>
                                            </li>
                                        )}
                                        {repeaterCategory.map(
                                            ({ value, label }, index) => {
                                                return (
                                                    <li
                                                        key={index}
                                                        data-filter={`premium-img-${value}`}
                                                        onClick={(event) =>
                                                            handleFilterKeyChange(
                                                                event,
                                                                `${value}`,
                                                            )
                                                        }
                                                    >
                                                        <a
                                                            className={`category ${firstFilter
                                                                    ? ""
                                                                    : index ===
                                                                        0
                                                                        ? "active"
                                                                        : ""
                                                                }`}
                                                        >
                                                            {label}
                                                        </a>
                                                    </li>
                                                );
                                            },
                                        )}
                                    </ul>
                                </div>
                            )}
                            <div
                                className="premium-gallery-container"
                                style={{ position: "relative" }}
                                ref={postsRef}
                            >
                                <Fragment>
                                    {layout === "metro" && (
                                        <div className="grid-sizer"></div>
                                    )}

                                    <MediaItems
                                        mediaList={repeaterMedia}
                                        attributes={attributes}
                                        displayedData={displayedData}
                                    />
                                </Fragment>

                                {moreButton &&
                                    gradientLayer &&
                                    checkMorePosts() && (
                                        <div className="premium-gallery-gradient-layer"></div>
                                    )}
                            </div>

                            {moreButton && checkMorePosts() && (
                                <div className="premium-gallery-load-more">
                                    <button
                                        className="premium-gallery-load-more-btn premium-button wp-block-button__link"
                                        onClick={() => {
                                            setLoadMoreNum(
                                                (current) =>
                                                    current + imgToShow,
                                            );
                                            setTimeout(() => {
                                                if (isotopeRef.current) {
                                                    const filterValue =
                                                        filterKey === "*"
                                                            ? "*"
                                                            : `.premium-img-${filterKey}`;
                                                    isotopeRef.current.arrange({
                                                        filter: filterValue,
                                                    });
                                                }
                                            }, 50);
                                        }}
                                    >
                                        {moreButtonText}
                                    </button>
                                </div>
                            )}
                        </BlockContent>
                    </Fragment>
                )}
            </div>
        </Fragment>
    );
};

export default compose(addPreviewType)(Edit);
