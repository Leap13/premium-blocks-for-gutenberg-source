/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * Wordpress dependencies
 */
import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";
import { Fragment } from "@wordpress/element";

/**
 * Internal dependencies
 */
import { GenIcon, FaIco, Ico, Icons } from "@pbg/components";

const deprecatedAttributes = {
    blockId: {
        type: "string",
    },
    align: {
        type: "object",
        default: {
            Desktop: "center",
            Tablet: "center",
            Mobile: "center",
        },
    },
    triggerSettings: {
        type: "object",
        default: {
            trigger: "button",
            btnText: "Premium Off-Canvas",
            btnSize: "md",
            icon: "dashicons admin-site",
            iconType: "fe",
            iconSpacing: "",
            triggerImgID: "",
            triggerImgURL: "",
            triggerImgAlt: "",
            imgTagHeight: "",
            imgTagWidth: "",
        },
    },
    showIcon: {
        type: "boolean",
        default: false,
    },
    iconPosition: {
        type: "string",
        default: "before",
        isStyle: true,
    },
    triggerTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            textTransform: "",
            fontFamily: "Default",
            textDecoration: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
        },
        isStyle: true,
    },
    triggerStyles: {
        type: "object",
        default: {
            color: "",
            hoverColor: "",
            triggerBack: {
                backgroundType: "",
                backgroundColor: "",
                backgroundImageID: "",
                backgroundImageURL: "",
                backgroundPosition: {
                    Desktop: "",
                    Tablet: "",
                    Mobile: "",
                },
                backgroundRepeat: {
                    Desktop: "no-repeat",
                    Tablet: "",
                    Mobile: "",
                },
                backgroundSize: {
                    Desktop: "cover",
                    Tablet: "",
                    Mobile: "",
                },
                fixed: false,
                gradientLocationOne: "0",
                gradientColorTwo: "",
                gradientLocationTwo: "100",
                gradientType: "linear",
                gradientAngle: "180",
                gradientPosition: "center center",
            },
            triggerHoverBack: {
                backgroundType: "",
                backgroundColor: "",
                backgroundImageID: "",
                backgroundImageURL: "",
                backgroundPosition: {
                    Desktop: "",
                    Tablet: "",
                    Mobile: "",
                },
                backgroundRepeat: {
                    Desktop: "no-repeat",
                    Tablet: "",
                    Mobile: "",
                },
                backgroundSize: {
                    Desktop: "cover",
                    Tablet: "",
                    Mobile: "",
                },
                fixed: false,
                gradientLocationOne: "0",
                gradientColorTwo: "",
                gradientLocationTwo: "100",
                gradientType: "linear",
                gradientAngle: "180",
                gradientPosition: "center center",
            },
        },
        isStyle: true,
    },
    backgroundPresets: {
        type: "string",
        default: "",
        isStyle: true,
    },
    triggerBorder: {
        type: "object",
        default: {
            borderType: "none",
            borderColor: "",
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
        },
        isStyle: true,
    },
    triggerBorderH: {
        type: "object",
        default: "",
        isStyle: true,
    },
    triggerShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
        isStyle: true,
    },
    triggerShadowHover: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
        isStyle: true,
    },
    triggerTextShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
        },
        isStyle: true,
    },
    triggerMargin: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
        isStyle: true,
    },
    triggerPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
        isStyle: true,
    },
    contentStyles: {
        type: "object",
        default: {
            offCanvasType: "slide",
            position: "right",
            cornerPosition: "bottomright",
            transition: "overlay",
            cornerTransition: "slide",
            hasOverlay: true,
            overlayColor: "#000000b3",
            changeOverlayCursor: false,
        },
    },
    contentBackground: {
        type: "object",
        default: {
            backgroundType: "",
            backgroundColor: "",
            backgroundImageID: "",
            backgroundImageURL: "",
            backgroundPosition: {
                Desktop: "top left",
                Tablet: "",
                Mobile: "",
            },
            backgroundRepeat: {
                Desktop: "no-repeat",
                Tablet: "",
                Mobile: "",
            },
            backgroundSize: {
                Desktop: "auto",
                Tablet: "",
                Mobile: "",
            },
            fixed: false,
            gradientLocationOne: "0",
            gradientColorTwo: "",
            gradientLocationTwo: "100",
            gradientAngle: "180",
            gradientPosition: "center center",
            gradientType: "linear",
        },
        isStyle: true,
    },
    contentShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
        isStyle: true,
    },
    contentBorder: {
        type: "object",
        default: {
            borderType: "none",
            borderColor: "",
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
        },
        isStyle: true,
    },
    contentPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
        isStyle: true,
    },
    contentWidth: {
        type: "object",
        default: {
            Desktop: "350",
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },
    contentHeight: {
        type: "object",
        default: {
            Desktop: "250",
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },
    contentVerticalAlign: {
        type: "object",
        default: {
            Desktop: "flex-start",
            Tablet: "",
            Mobile: "",
        },
    },
    contentEntranceAnimation: {
        type: "object",
        default: {
            contentAnimation: "",
            animationDuration: "1000",
            animationDelay: "",
            animationCurve: "linear",
        },
    },
    closeEnabled: {
        type: "boolean",
        default: true,
    },
    closeIcon: {
        type: "string",
        default: "style1",
    },
    closePosition: {
        type: "string",
        default: "right",
    },
    closeOnESC: {
        type: "boolean",
        default: true,
    },
    closeOnClickOutside: {
        type: "boolean",
        default: true,
    },
    closeStyles: {
        type: "object",
        default: {
            color: "",
            backColor: "",
            hoverColor: "",
            hoverBackColor: "",
        },
        isStyle: true,
    },
    closeMargin: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
        isStyle: true,
    },
    closePadding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
        isStyle: true,
    },
    closeBorder: {
        type: "object",
        default: {
            borderType: "none",
            borderColor: "",
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
        },
        isStyle: true,
    },
    closeSize: {
        type: "object",
        default: {
            Desktop: "15",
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
    closeBorderHC: {
        type: "string",
        default: "",
        isStyle: true,
    },
    loop: {
        type: "boolean",
        default: true,
        isStyle: true,
    },
    icons: {
        type: "array",
        default: [
            {
                iconn: "dashicons admin-site",
                link: "",
                target: "_self",
                size: "25",
                width: "2",
                title: "",
                style: "default",
            },
        ],
    },
    selectedIcon: {
        type: "string",
        default: "dashicons admin-site",
    },
    iconTypeSelect: {
        type: "string",
        default: "icon",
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
    iconBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "",
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
        },
        isStyle: true,
    },
    borderHoverColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    iconMargin: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
        isStyle: true,
    },
    iconPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
        isStyle: true,
    },
    iconHoverBG: {
        type: "object",
        default: {
            backgroundType: "",
            backgroundColor: "",
            backgroundImageID: "",
            backgroundImageURL: "",
            backgroundPosition: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
            },
            backgroundRepeat: {
                Desktop: "no-repeat",
                Tablet: "",
                Mobile: "",
            },
            backgroundSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
            },
            fixed: false,
            gradientLocationOne: "0",
            gradientColorTwo: "",
            gradientLocationTwo: "100",
            gradientAngle: "180",
            gradientPosition: "center center",
            gradientType: "linear",
        },
        isStyle: true,
    },
    iconBG: {
        type: "object",
        default: {
            backgroundType: "",
            backgroundColor: "",
            backgroundImageID: "",
            backgroundImageURL: "",
            backgroundPosition: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
            },
            backgroundRepeat: {
                Desktop: "no-repeat",
                Tablet: "",
                Mobile: "",
            },
            backgroundSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
            },
            fixed: false,
            gradientLocationOne: "0",
            gradientColorTwo: "",
            gradientLocationTwo: "100",
            gradientAngle: "180",
            gradientPosition: "center center",
            gradientType: "linear",
        },
        isStyle: true,
    },
    iconColor: {
        type: "string",
        default: "",
    },
    iconHoverColor: {
        type: "string",
        default: "",
    },
    imageID: {
        type: "number",
        isStyle: true,
    },
    imageURL: {
        type: "string",
        isStyle: true,
    },
    imageAlt: {
        type: "string",
        default: "",
        isStyle: true,
    },
    imgWidth: {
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
    imgTagHeight: {
        type: "number",
        default: 0,
        isStyle: true,
    },
    imgTagWidth: {
        type: "number",
        default: 0,
        isStyle: true,
    },
    lottieURl: {
        type: "string",
        default: "",
        isStyle: true,
    },
    reversedir: {
        type: "boolean",
        default: false,
        isStyle: true,
    },
    svgUrl: {
        type: "string",
        default: "",
        isStyle: true,
    },
    effect: {
        type: "string",
        default: "none",
        isStyle: true,
    },
    effectDir: {
        type: "string",
        default: "top",
        isStyle: true,
    },
};

const deprecated = [
    {
        attributes: deprecatedAttributes,
        migrate: (attributes) => {
            const { closeEnabled, closeIcon, ...restAttributes } = attributes;
            return {
                ...restAttributes,
                closeIcon: closeEnabled
                    ? closeIcon === "style1"
                        ? "close"
                        : closeIcon === "style2"
                          ? "closeCircle"
                          : "closeSquare"
                    : "none",
            };
        },
        save: ({ attributes, className }) => {
            const {
                blockId,
                triggerSettings,
                showIcon,
                iconPosition,
                contentStyles,
                closeEnabled,
                closeIcon,
                closePosition,
                closeOnESC,
                closeOnClickOutside,
                icons,
                iconTypeSelect,
                selectedIcon,
                imageID,
                imageURL,
                imageAlt,
                imgTagWidth,
                imgTagHeight,
                svgUrl,
                lottieURl,
                loop,
                reversedir,
                effect,
                effectDir,
                contentEntranceAnimation,
            } = attributes;

            const blockProps = useBlockProps.save({
                className: clsx(className, `premium-off-canvas ${blockId}`),
            });

            return (
                <div
                    {...blockProps}
                    data-blockId={blockId}
                    data-triggerType={triggerSettings.trigger}
                    data-contentPosition={contentStyles.position}
                    data-contentTransition={contentStyles.transition}
                    data-contentCornerTransition={
                        contentStyles.cornerTransition
                    }
                    data-offCanvasType={contentStyles.offCanvasType}
                    data-closeOnESC={closeOnESC}
                    data-closeOnClickOutside={closeOnClickOutside}
                    data-iconTypeSelect={iconTypeSelect}
                    data-svgUrl={svgUrl}
                    data-contentEntranceAnimation={JSON.stringify(
                        contentEntranceAnimation,
                    )}
                >
                    <div className={`premium-off-canvas-trigger`}>
                        {triggerSettings.trigger === "button" && (
                            <button
                                className={`premium-off-canvas-trigger-btn premium-button wp-block-button__link premium-button__${triggerSettings.btnSize} premium-button__${effect} premium-button__${effectDir} premium-button__${iconPosition}`}
                                data-icontype={iconTypeSelect}
                                id={blockId}
                            >
                                {showIcon && (
                                    <Fragment>
                                        {iconTypeSelect == "icon" && (
                                            <GenIcon
                                                className={`premium-off-canvas-icon ${selectedIcon} ${triggerSettings.iconType} 
      `}
                                                name={selectedIcon}
                                                icon={
                                                    "fa" ===
                                                    selectedIcon.substring(0, 2)
                                                        ? FaIco[selectedIcon]
                                                        : Ico[selectedIcon]
                                                }
                                                strokeWidth={
                                                    "fe" ===
                                                    selectedIcon.substring(0, 2)
                                                        ? icons[0].width
                                                        : undefined
                                                }
                                            />
                                        )}
                                        {iconTypeSelect == "img" && (
                                            <img
                                                src={imageURL}
                                                alt={imageAlt}
                                                className={`wp-image-${imageID}`}
                                                width={imgTagWidth}
                                                height={imgTagHeight}
                                                loading="lazy"
                                            />
                                        )}
                                        {iconTypeSelect === "svg" && (
                                            <div
                                                id={`premium-off-canvas-svg-${blockId}`}
                                                className="premium-off-canvas-svg-class"
                                            ></div>
                                        )}
                                        {iconTypeSelect == "lottie" &&
                                            lottieURl && (
                                                <span
                                                    className="premium-off-canvas-lottie-animation premium-lottie-animation"
                                                    data-loop={loop}
                                                    data-lottieurl={`${lottieURl}`}
                                                    data-reverse={reversedir}
                                                    data-trigger={"none"}
                                                ></span>
                                            )}
                                    </Fragment>
                                )}
                                <span>{triggerSettings.btnText}</span>
                            </button>
                        )}
                        {triggerSettings.trigger === "icon" && (
                            <GenIcon
                                className={`premium-off-canvas-trigger-icon ${selectedIcon} ${triggerSettings.iconType}`}
                                name={selectedIcon}
                                icon={
                                    "fa" === selectedIcon.substring(0, 2)
                                        ? FaIco[selectedIcon]
                                        : Ico[selectedIcon]
                                }
                                strokeWidth={
                                    "fe" === selectedIcon.substring(0, 2)
                                        ? icons[0].width
                                        : undefined
                                }
                            />
                        )}
                        {triggerSettings.trigger === "image" &&
                            triggerSettings.triggerImgURL && (
                                <img
                                    src={triggerSettings.triggerImgURL}
                                    alt={triggerSettings.triggerImgAlt}
                                    className={`premium-off-canvas-trigger-img wp-image-${triggerSettings.triggerImgID}`}
                                    width={triggerSettings.imgTagWidth}
                                    height={triggerSettings.imgTagHeight}
                                    loading="lazy"
                                />
                            )}
                        {triggerSettings.trigger === "svg" && (
                            <div
                                id={`premium-off-canvas-trigger-svg-${blockId}`}
                                className="premium-off-canvas-trigger-svg-class"
                            ></div>
                        )}
                        {triggerSettings.trigger === "lottie" && lottieURl && (
                            <span
                                className="premium-off-canvas-trigger-lottie-animation premium-lottie-animation"
                                data-loop={loop}
                                data-lottieurl={`${lottieURl}`}
                                data-reverse={reversedir}
                                data-trigger={"none"}
                            ></span>
                        )}
                    </div>

                    <div
                        className={`${blockId} premium-off-canvas-wrapper`}
                        aria-hidden="true"
                    >
                        <div
                            className={clsx(
                                "premium-off-canvas-content",
                                contentStyles.offCanvasType,
                                {
                                    [`off-canvas-position-${contentStyles.position}`]:
                                        contentStyles.offCanvasType ===
                                            "slide" &&
                                        (contentStyles.transition ===
                                            "overlay" ||
                                            contentStyles.transition ===
                                                "push"),
                                    "off-canvas-push":
                                        contentStyles.offCanvasType ===
                                            "slide" &&
                                        contentStyles.transition === "push",
                                    "off-canvas-slide":
                                        contentStyles.offCanvasType ===
                                            "corner" &&
                                        contentStyles.cornerTransition ===
                                            "slide",
                                    "off-canvas-bounce-in":
                                        contentStyles.offCanvasType ===
                                            "corner" &&
                                        contentStyles.cornerTransition ===
                                            "bounce-in",
                                    [contentStyles.cornerPosition]:
                                        contentStyles.offCanvasType ===
                                            "corner" &&
                                        (contentStyles.cornerTransition ===
                                            "slide" ||
                                            contentStyles.cornerTransition ===
                                                "bounce-in"),
                                },
                            )}
                        >
                            <div className="premium-off-canvas-content-body">
                                <div className="premium-off-canvas-content-body-inner-blocks-wrapper">
                                    <InnerBlocks.Content />
                                </div>
                            </div>

                            {closeEnabled && (
                                <div
                                    className={`premium-off-canvas-content-close-button ${closePosition}`}
                                >
                                    {closeIcon === "style1"
                                        ? Icons.close
                                        : closeIcon === "style2"
                                          ? Icons.closeCircle
                                          : Icons.closeSquare}
                                </div>
                            )}
                        </div>
                        <div
                            className={`premium-off-canvas-overlay ${
                                contentStyles.hasOverlay &&
                                contentStyles.changeOverlayCursor
                                    ? "off-canvas-cursor-close"
                                    : ""
                            }`}
                            style={
                                contentStyles.hasOverlay
                                    ? {
                                          backgroundColor:
                                              contentStyles.overlayColor,
                                      }
                                    : { backgroundColor: "unset" }
                            }
                        ></div>
                    </div>
                </div>
            );
        },
    },
];

export default deprecated;
