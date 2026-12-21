/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { useBlockProps, RichText } from "@wordpress/block-editor";
import { Fragment } from "@wordpress/element";
/**
 * Internal dependencies
 */
import { GenIcon, FaIco, Ico } from "@pbg/components";

const deprecatedAttributes_2_2_2 = {
    blockId: {
        type: "string",
    },
    showIcon: {
        type: "boolean",
        default: true,
    },
    title: {
        type: "string",
    },
    iconType: {
        type: "string",
        default: "icon",
    },
    icon: {
        type: "string",
        default: "ic_circleRight",
    },
    enableLink: {
        type: "boolean",
        default: false,
    },
    linkURL: {
        type: "string",
        default: "#",
    },
    openInNewTab: {
        type: "boolean",
        default: false,
    },
    imageID: {
        type: "string",
    },
    imageURL: {
        type: "string",
    },
    alt: {
        type: "string",
        default: "",
    },
    layoutPos: {
        type: "string",
        isStyle: true,
    },
    divider: {
        type: "boolean",
        default: false,
    },
    iconSize: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    icons: {
        type: "array",
        default: [
            {
                iconn: "ic_circleRight",
                link: "",
                target: "_self",
                size: "20",
                width: "2",
                title: "",
                style: "default",
            },
        ],
        isStyle: true,
    },
    iconTypeSelect: {
        type: "string",
        default: "",
    },
    selectedIcon: {
        type: "string",
        default: "",
    },
    lottieURl: {
        type: "string",
    },
    loop: {
        type: "boolean",
        default: true,
    },
    imgTagHeight: {
        type: "number",
        default: 0,
    },
    imgTagWidth: {
        type: "number",
        default: 0,
    },
    reversedir: {
        type: "boolean",
        default: false,
    },
    svgUrl: {
        type: "string",
        default: "",
    },
    description: {
        type: "string",
        default: "",
    },
    follow: {
        type: "boolean",
        default: false,
    },
    itemBackgroundColor: {
        type: "string",
        default: "",
    },
    itemBackgroundHoverColor: {
        type: "string",
        default: "",
    },
    iconColor: {
        type: "string",
        default: "",
    },
    iconHoverColor: {
        type: "string",
        default: "",
    },
    titleColor: {
        type: "string",
        default: "",
    },
    titleHoverColor: {
        type: "string",
        default: "",
    },
    descriptionColor: {
        type: "string",
        default: "",
    },
    descriptionHoverColor: {
        type: "string",
        default: "",
    },
    parentIconTypeSelect: {
        type: "string",
        default: "icon",
    },
    parentSelectedIcon: {
        type: "string",
        default: "ic_circleRight",
    },
    parentSvgUrl: {
        type: "string",
        default: "",
    },
    parentImageID: {
        type: "string",
    },
    parentImageURL: {
        type: "string",
    },
    parentImgTagHeight: {
        type: "number",
        default: 0,
    },
    parentImgTagWidth: {
        type: "number",
        default: 0,
    },
    parentLottieURl: {
        type: "string",
    },
    parentLoop: {
        type: "boolean",
        default: true,
    },
    parentReversedir: {
        type: "boolean",
        default: false,
    },
};

const deprecated = {
    attributes: deprecatedAttributes_2_2_2,
    migrate: (attributes) => {
        let newAttributes = {
            iconTypeSelect: attributes.iconTypeSelect || "",
            selectedIcon: attributes.selectedIcon || "",
            description: "",
            follow: false,
            itemBackgroundColor: "",
            itemBackgroundHoverColor: "",
            iconColor: "",
            iconHoverColor: "",
            titleColor: "",
            titleHoverColor: "",
            descriptionColor: "",
            descriptionHoverColor: "",
            parentIconTypeSelect: "icon",
            parentSelectedIcon: "ic_circleRight",
            parentSvgUrl: "",
            parentImageID: "",
            parentImageURL: "",
            parentImgTagHeight: 0,
            parentImgTagWidth: 0,
            parentLottieURl: "",
            parentLoop: true,
            parentReversedir: false,
            iconSize: {
                Desktop: attributes?.iconSize?.Desktop ?? "",
                Tablet: attributes?.iconSize?.Tablet ?? "",
                Mobile: attributes?.iconSize?.Mobile ?? "",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
        };

        return Object.assign(attributes, newAttributes);
    },
    save: ({ attributes, className }) => {
        const {
            blockId,
            showIcon,
            title,
            iconTypeSelect,
            selectedIcon,
            enableLink,
            linkURL,
            openInNewTab,
            imageURL,
            alt,
            icons,
            lottieURl,
            loop,
            reversedir,
            svgUrl,
            imgTagWidth,
            imgTagHeight,
            divider,
            layoutPos,
            description,
            follow,
            parentIconTypeSelect,
            parentSelectedIcon,
            parentSvgUrl,
            parentImageURL,
            parentImgTagWidth,
            parentImgTagHeight,
            parentLottieURl,
            parentLoop,
            parentReversedir,
        } = attributes;

        const blockProps = useBlockProps.save({
            className: clsx(blockId, "premium-bullet-list__wrapper", className),
        });

        return (
            <Fragment>
                <li {...blockProps}>
                    <div
                        className={`premium-bullet-list__content-wrap`}
                        data-icontype={iconTypeSelect || parentIconTypeSelect}
                        id={blockId}
                    >
                        {showIcon && (
                            <div className="premium-bullet-list__icon-wrap">
                                {(iconTypeSelect || parentIconTypeSelect) ===
                                    "icon" && (
                                    <span className="premium-bullet-list__content-icon">
                                        <GenIcon
                                            className={`premium-bullet-list-icon ${
                                                iconTypeSelect
                                                    ? selectedIcon
                                                    : parentSelectedIcon
                                            }`}
                                            htmltag={"span"}
                                            name={
                                                iconTypeSelect
                                                    ? selectedIcon
                                                    : parentSelectedIcon
                                            }
                                            icon={
                                                "fa" ===
                                                (iconTypeSelect
                                                    ? selectedIcon
                                                    : parentSelectedIcon
                                                ).substring(0, 2)
                                                    ? FaIco[
                                                          iconTypeSelect
                                                              ? selectedIcon
                                                              : parentSelectedIcon
                                                      ]
                                                    : Ico[
                                                          iconTypeSelect
                                                              ? selectedIcon
                                                              : parentSelectedIcon
                                                      ]
                                            }
                                        />
                                    </span>
                                )}
                                {(imageURL || parentImageURL) &&
                                    "img" ===
                                        (iconTypeSelect ||
                                            parentIconTypeSelect) && (
                                        <img
                                            src={
                                                iconTypeSelect
                                                    ? imageURL
                                                    : parentImageURL
                                            }
                                            srcSet={
                                                iconTypeSelect
                                                    ? imageURL
                                                    : parentImageURL
                                            }
                                            sizes="(max-width: 480px) 150px"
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
                                            data-src={
                                                iconTypeSelect
                                                    ? svgUrl
                                                    : parentSvgUrl
                                            }
                                        ></div>
                                    )}
                                {(lottieURl || parentLottieURl) &&
                                    (iconTypeSelect || parentIconTypeSelect) ==
                                        "lottie" && (
                                        <span
                                            className="premium-lottie-animation"
                                            data-loop={
                                                iconTypeSelect
                                                    ? loop
                                                    : parentLoop
                                            }
                                            data-lottieurl={`${
                                                iconTypeSelect
                                                    ? lottieURl
                                                    : parentLottieURl
                                            }`}
                                            data-reverse={
                                                iconTypeSelect
                                                    ? reversedir
                                                    : parentReversedir
                                            }
                                            data-trigger={"none"}
                                        ></span>
                                    )}
                            </div>
                        )}
                        {enableLink && (
                            <a
                                className="premium-bullet-list-link"
                                href={linkURL}
                                target={openInNewTab ? "_blank" : "_self"}
                                rel={`noopener noreferrer ${
                                    follow ? "nofollow" : ""
                                }`}
                                aria-label="list-item-link"
                            />
                        )}
                        <div className="premium-bullet-list__label-wrap">
                            <RichText.Content
                                tagName="span"
                                value={title}
                                className="premium-bullet-list__label"
                            />
                            {description && (
                                <span className="premium-bullet-list__description">
                                    {description}
                                </span>
                            )}
                        </div>
                    </div>
                </li>
                {divider && (
                    <div
                        className={`premium-bullet-list-divider-${layoutPos}`}
                    ></div>
                )}
            </Fragment>
        );
    },
};

export default deprecated;
