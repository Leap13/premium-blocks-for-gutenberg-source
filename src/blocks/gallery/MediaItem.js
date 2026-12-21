/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { Fragment, useState } from "@wordpress/element";
import { isBlobURL } from "@wordpress/blob";
import { Spinner } from "@wordpress/components";
/**
 * Internal dependencies
 */
import { render_image_caption, render_icons } from "./utils";

function MediaItem(props) {
    const { index, item, attributes, isVisible = true } = props;

    const { imgSkin, linksIcon, enableLightbox, lightBoxIcon } = attributes;

    const { getFromMedia, imgTitle, media, wholeLightbox } = item;

    const [{ loadedNaturalWidth, loadedNaturalHeight }, setLoadedNaturalSize] =
        useState({});

    let filters;

    if (item.Category && item.Category.length > 0) {
        filters = JSON.parse(item.Category);

        filters = filters.map((filter) => {
            // Handle backward compatibility with objects 2_2_11
            if (typeof filter === "object") {
                return filter.value;
            }
            // Handle array of strings
            if (typeof filter === "string") {
                return filter;
            }
        });

        filters = filters.toString();

        filters = filters.replaceAll(",", " premium-img-");
    } else {
        filters = "";
    }

    return (
        <div
            className={clsx(
                `premium-gallery-item  premium-gallery-item-${index} premium-img-${filters}`,
                !isVisible && "premium-gallery-item-hidden",
            )}
        >
            <div className={`premium-gallery-img ${imgSkin}`}>
                <div className="premium-gallery-img-container">
                    <img
                        className={`wp-image-${media?.id}`}
                        onLoad={(event) => {
                            setLoadedNaturalSize({
                                loadedNaturalWidth: event.target?.naturalWidth,
                                loadedNaturalHeight:
                                    event.target?.naturalHeight,
                            });
                        }}
                        src={
                            item?.media?.url ??
                            PremiumBlocksSettings.defaultAuthImg
                        }
                        title={getFromMedia ? media?.title : imgTitle}
                        alt={media?.alt}
                        width={loadedNaturalWidth}
                        height={loadedNaturalHeight}
                        loading="lazy"
                    />
                    {isBlobURL(media?.url) ? (
                        <div className="pbg-spinner-wrapper">
                            <Spinner />
                        </div>
                    ) : (
                        imgSkin === "style3" && (
                            <div className="premium-gallery-icons-wrapper">
                                <div className="premium-gallery-icons-inner-container">
                                    {render_icons(
                                        item,
                                        enableLightbox,
                                        lightBoxIcon,
                                        linksIcon,
                                        wholeLightbox,
                                        true,
                                    )}
                                </div>
                            </div>
                        )
                    )}
                </div>
                {!isBlobURL(media?.url) ? (
                    imgSkin !== "style2" ? (
                        "default" === imgSkin || "style1" === imgSkin ? (
                            <Fragment>
                                <div className="premium-gallery-icons-wrapper">
                                    <div className="premium-gallery-icons-inner-container">
                                        {render_icons(
                                            item,
                                            enableLightbox,
                                            lightBoxIcon,
                                            linksIcon,
                                            wholeLightbox,
                                            true,
                                        )}
                                    </div>
                                </div>
                                {render_image_caption(item)}
                            </Fragment>
                        ) : (
                            <Fragment>{render_image_caption(item)}</Fragment>
                        )
                    ) : (
                        <div className="premium-gallery-icons-caption-container">
                            <div className="premium-gallery-icons-caption-cell">
                                {render_icons(
                                    item,
                                    enableLightbox,
                                    lightBoxIcon,
                                    linksIcon,
                                    wholeLightbox,
                                    true,
                                )}
                                {render_image_caption(item)}
                            </div>
                        </div>
                    )
                ) : (
                    ""
                )}
            </div>
        </div>
    );
}

export default MediaItem;
