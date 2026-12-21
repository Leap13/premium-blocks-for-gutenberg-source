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
    hideDesktop: {
        type: "boolean",
        default: false,
    },
    hideTablet: {
        type: "boolean",
        default: false,
    },
    hideMobile: {
        type: "boolean",
        default: false,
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
            unit: "px",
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
    isEligible: (attributes) => {
        return (
            attributes?.iconSize?.unit &&
            typeof attributes?.iconSize?.unit !== "object"
        );
    },
    migrate: (attributes) => {
        let newAttributes = {
            iconSize: {
                Desktop: attributes?.iconSize?.Desktop,
                Tablet: attributes?.iconSize?.Tablet,
                Mobile: attributes?.iconSize?.Mobile,
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
        };

        return Object.assign(attributes, newAttributes);
    },
    save: ({ attributes }) => {
        const {
            blockId,
            hideDesktop,
            hideTablet,
            hideMobile,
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
            className: clsx(blockId, "premium-bullet-list__wrapper", {
                ["premium-desktop-hidden"]: hideDesktop,
                ["premium-tablet-hidden"]: hideTablet,
                ["premium-mobile-hidden"]: hideMobile,
            }),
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
