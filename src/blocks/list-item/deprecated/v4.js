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

const attributes = {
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
            Desktop: 20,
            Tablet: 20,
            Mobile: 20,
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
        default: "icon",
    },
    selectedIcon: {
        type: "string",
        default: "ic_circleRight",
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
};

const deprecated = {
    attributes: attributes,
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
        } = attributes;

        const blockProps = useBlockProps.save({
            className: clsx(blockId, "premium-bullet-list__wrapper", className),
        });

        return (
            <Fragment>
                <li {...blockProps}>
                    <div
                        className={`premium-bullet-list__content-wrap`}
                        data-icontype={iconTypeSelect}
                        id={blockId}
                    >
                        {showIcon && (
                            <div className="premium-bullet-list__icon-wrap">
                                {iconTypeSelect === "icon" && (
                                    <span className="premium-bullet-list__content-icon">
                                        <GenIcon
                                            className={`premium-bullet-list-icon ${selectedIcon}`}
                                            htmltag={"span"}
                                            name={selectedIcon}
                                            icon={
                                                "fa" ===
                                                selectedIcon.substring(0, 2)
                                                    ? FaIco[selectedIcon]
                                                    : Ico[selectedIcon]
                                            }
                                        />
                                    </span>
                                )}
                                {imageURL && "img" === iconTypeSelect && (
                                    <img
                                        src={imageURL}
                                        srcSet={imageURL}
                                        sizes="(max-width: 480px) 150px"
                                        alt={alt}
                                        loading="lazy"
                                        width={imgTagWidth}
                                        height={imgTagHeight}
                                    />
                                )}
                                {"svg" === iconTypeSelect && (
                                    <div
                                        id={`premium-list-item-svg-${blockId}`}
                                        className="premium-list-item-svg-class"
                                        data-src={svgUrl}
                                    ></div>
                                )}
                                {lottieURl && iconTypeSelect == "lottie" && (
                                    <span
                                        className="premium-lottie-animation"
                                        data-loop={loop}
                                        data-lottieurl={`${lottieURl}`}
                                        data-reverse={reversedir}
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
                                rel="noopener noreferrer"
                                aria-label="list-item-link"
                            />
                        )}
                        <div className="premium-bullet-list__label-wrap">
                            <RichText.Content
                                tagName="span"
                                value={title}
                                className="premium-bullet-list__label"
                            />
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
