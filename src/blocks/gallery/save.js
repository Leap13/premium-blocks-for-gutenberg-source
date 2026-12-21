/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { Fragment } from "@wordpress/element";
import { useBlockProps } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import { render_image_caption, render_icons } from "./utils";

export default function save({ attributes, className }) {
    const {
        blockId,
        hoverEffect,
        layout,
        filterTab,
        firstCatLabel,
        repeaterCategory,
        firstFilter,
        repeaterMedia,
        imgSkin,
        moreButton,
        gradientLayer,
        enableLightbox,
        lightBoxIcon,
        linksIcon,
        moreButtonText,
    } = attributes;

    const blockProps = useBlockProps.save({
        className: clsx(
            `${blockId} premium-img-gallery premium-img-gallery-${layout} ${hoverEffect}`,
            className,
        ),
    });

    return (
        <div {...blockProps} data-id={blockId}>
            {filterTab && (
                <div className="premium-img-gallery-filter">
                    <ul className="premium-gallery-cats-container">
                        {firstFilter && (
                            <li
                                data-filter="*"
                                onClick={(event) =>
                                    handleFilterKeyChange(event, "*")
                                }
                            >
                                <a
                                    className={`category ${
                                        firstFilter ? "active" : ""
                                    }`}
                                >
                                    {firstCatLabel !== ""
                                        ? firstCatLabel
                                        : "All"}
                                </a>
                            </li>
                        )}
                        {Array.from(repeaterCategory).map((item, index) => {
                            return (
                                <li
                                    key={index}
                                    data-filter={`premium-img-${item.value}`}
                                    onClick={(event) =>
                                        handleFilterKeyChange(
                                            event,
                                            `premium-img-${item.value}`,
                                        )
                                    }
                                >
                                    <a
                                        className={`category ${
                                            firstFilter
                                                ? ""
                                                : index === 0
                                                  ? "active"
                                                  : ""
                                        }`}
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
            <div className="premium-gallery-container">
                {layout === "metro" && <div className="grid-sizer"></div>}

                {Array.from(repeaterMedia).map((item, index) => {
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
                            key={index}
                            className={clsx(
                                `premium-gallery-item  premium-gallery-item-hidden premium-img-${filters}`,
                            )}
                        >
                            <div className={`premium-gallery-img ${imgSkin} `}>
                                <div className="premium-gallery-img-container">
                                    <img
                                        src={
                                            item?.media?.url ??
                                            PremiumBlocksSettings.defaultAuthImg
                                        }
                                        title={
                                            item?.getFromMedia
                                                ? item?.media?.title
                                                : item.imgTitle
                                        }
                                        alt={item?.media?.alt}
                                        className={`wp-image-${item?.media?.id}`}
                                        loading="lazy"
                                    />
                                    {imgSkin === "style3" && (
                                        <div className="premium-gallery-icons-wrapper">
                                            <div className="premium-gallery-icons-inner-container">
                                                {render_icons(
                                                    item,
                                                    enableLightbox,
                                                    lightBoxIcon,
                                                    linksIcon,
                                                    item?.wholeLightbox,
                                                    false,
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                                {imgSkin !== "style2" ? (
                                    "default" === imgSkin ||
                                    "style1" === imgSkin ? (
                                        <Fragment>
                                            <div className="premium-gallery-icons-wrapper">
                                                <div className="premium-gallery-icons-inner-container">
                                                    {render_icons(
                                                        item,
                                                        enableLightbox,
                                                        lightBoxIcon,
                                                        linksIcon,
                                                        item?.wholeLightbox,
                                                        false,
                                                    )}
                                                </div>
                                            </div>
                                            {render_image_caption(item)}
                                        </Fragment>
                                    ) : (
                                        <Fragment>
                                            {render_image_caption(item)}
                                        </Fragment>
                                    )
                                ) : (
                                    <div className="premium-gallery-icons-caption-container">
                                        <div className="premium-gallery-icons-caption-cell">
                                            {render_icons(
                                                item,
                                                enableLightbox,
                                                lightBoxIcon,
                                                linksIcon,
                                                item?.wholeLightbox,
                                                false,
                                            )}
                                            {render_image_caption(item)}
                                        </div>
                                    </div>
                                )}

                                {item?.imageLink && item?.imageLinkUrl ? (
                                    <a
                                        className="premium-gallery-whole-link"
                                        href={item?.imageLinkUrl}
                                        rel={`noopener noreferrer ${
                                            item?.imageLinkFollow
                                                ? "nofollow"
                                                : ""
                                        }`}
                                        target={
                                            item?.imageLinkTarget
                                                ? "_blank"
                                                : "_self"
                                        }
                                    >
                                        <span></span>
                                    </a>
                                ) : enableLightbox && item?.wholeLightbox ? (
                                    <a
                                        className="premium-gallery-whole-link"
                                        {...{
                                            ["data-fslightbox"]: "gallery",
                                        }}
                                        href={item?.media?.url}
                                        rel="nofollow"
                                    >
                                        <span></span>
                                    </a>
                                ) : (
                                    ""
                                )}
                            </div>
                        </div>
                    );
                })}
                {moreButton && gradientLayer && (
                    <div className="premium-gallery-gradient-layer"></div>
                )}
            </div>
            {moreButton && (
                <div className="premium-gallery-load-more premium-gallery-btn-hidden  premium-gallery-item-hidden">
                    <button className="premium-gallery-load-more-btn  premium-button wp-block-button__link">
                        {moreButtonText}
                    </button>
                </div>
            )}
        </div>
    );
}
