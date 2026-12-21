/**
 * Internal dependencies
 */
import {
    generateCss,
    handleResponsiveSingleValue,
    getBackgroundCss,
    getBorderCss,
    getMarginCss,
    getPaddingCss,
    getTypoCss,
    getShadowCss,
} from "@pbg/helpers";

const LoadStyles = (
    attributes,
    isSidebarOpened,
    isListViewOpened,
    isInserterOpened,
    editorCanvas,
    deviceType,
) => {
    const {
        blockId,
        triggerSettings,
        iconPosition,
        triggerTypography,
        triggerStyles,
        triggerBorder,
        triggerBorderH,
        triggerShadow,
        triggerShadowHover,
        triggerTextShadow,
        triggerMargin,
        triggerPadding,
        contentStyles,
        contentBackground,
        contentShadow,
        contentBorder,
        contentPadding,
        contentWidth,
        contentHeight,
        contentVerticalAlign,
        contentEntranceAnimation,
        closeStyles,
        closeSize,
        closeBorder,
        closeMargin,
        closePadding,
        closeBorderHC,
        align,
        iconSize,
        iconBorder,
        borderHoverColor,
        iconMargin,
        iconPadding,
        iconBG,
        iconHoverBG,
        iconColor,
        iconHoverColor,
        imgWidth,
    } = attributes;

    const {
        contentAnimation,
        animationDuration,
        animationDelay,
        animationCurve,
    } = contentEntranceAnimation;

    const HEADER_HEIGHT = document.querySelector(
        ".interface-interface-skeleton__header",
    )?.offsetHeight;
    const FOOTER_HEIGHT = document.querySelector(
        ".interface-interface-skeleton__footer",
    )?.offsetHeight;

    const SIDEBAR_WIDTH = 280;

    const SEC_SIDEBAR_WIDTH = 350;

    const SPECTRA_SIDEBAR_WIDTH =
        document.querySelector(".spectra-ee-quick-access__sidebar")
            ?.offsetWidth ?? 0;

    const styles = {};

    styles[`.${blockId} .premium-off-canvas-trigger`] = {
        "text-align": handleResponsiveSingleValue(deviceType, align),
        ...getMarginCss(triggerMargin, deviceType),
    };
    styles[
        `.${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-btn.wp-block-button__link`
    ] = {
        ...getBackgroundCss(triggerStyles.triggerBack, deviceType),
        ...getPaddingCss(triggerPadding, deviceType),
        ...getBorderCss(triggerBorder, deviceType),
        ...getShadowCss(triggerShadow, "box-shadow"),
        ...getShadowCss(triggerTextShadow, "text-shadow"),
        ...getTypoCss(triggerTypography, deviceType),
        color: triggerStyles.color,
    };

    styles[
        `.${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-btn:hover`
    ] = {
        ...getBackgroundCss(triggerStyles.triggerHoverBack, deviceType),
        ...getShadowCss(triggerShadowHover, "box-shadow"),
        color: triggerStyles.hoverColor,
        "border-color": triggerBorderH,
    };

    styles[
        `.${blockId} .premium-off-canvas-trigger .premium-button__slide::before, .${blockId} .premium-off-canvas-trigger .premium-button__shutter::before, .${blockId} .premium-off-canvas-trigger .premium-button__radial::before`
    ] = { ...getBackgroundCss(triggerStyles.triggerHoverBack, deviceType) };

    styles[
        `.${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-btn.premium-button__${iconPosition} .premium-off-canvas-icon, .${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-btn.premium-button__${iconPosition} img, .${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-btn.premium-button__${iconPosition} .premium-off-canvas-svg-class, .${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-btn.premium-button__${iconPosition} .premium-off-canvas-lottie-animation`
    ] = {
        [iconPosition === "before" ? "margin-right" : "margin-left"]:
            `${triggerSettings.iconSpacing}px`,
    };
    styles[
        `.${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-btn .premium-off-canvas-icon, .${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-icon`
    ] = {
        color: iconColor,
        fill: iconColor,
        ...getBackgroundCss(iconBG, deviceType),
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };
    styles[
        `.${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-btn .premium-off-canvas-icon svg, .${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-icon svg`
    ] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            iconSize,
        )} !important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            iconSize,
        )} !important`,
    };

    styles[
        `.${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-btn .premium-off-canvas-icon:not(.icon-type-fe) svg, .${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-icon:not(.icon-type-fe) svg`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[
        `.${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-btn img`
    ] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            imgWidth,
        )} !important`,
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };
    styles[
        `.${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-btn .premium-off-canvas-lottie-animation svg, .${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-lottie-animation svg`
    ] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            imgWidth,
        )} !important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            imgWidth,
        )} !important`,
        ...getBackgroundCss(iconBG, deviceType),
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[
        `.${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-btn .premium-off-canvas-svg-class svg, .${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-svg-class svg`
    ] = {
        width: `${handleResponsiveSingleValue(
            deviceType,
            iconSize,
        )} !important`,
        height: `${handleResponsiveSingleValue(
            deviceType,
            iconSize,
        )} !important`,
        color: iconColor,
        fill: iconColor,
        ...getBackgroundCss(iconBG, deviceType),
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[
        `.${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-btn .premium-off-canvas-icon:not(.icon-type-fe) svg *, .${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-icon:not(.icon-type-fe) svg *`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[
        `.${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-btn .premium-off-canvas-svg-class svg *, .${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-svg-class svg *`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[
        `.${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-btn:hover .premium-off-canvas-icon, .${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-icon:hover`
    ] = {
        color: iconHoverColor,
        fill: iconHoverColor,
        ...getBackgroundCss(iconHoverBG, deviceType),
        "border-color": borderHoverColor,
    };
    styles[
        `.${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-btn:hover .premium-off-canvas-svg-class svg, .${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-svg-class:hover svg`
    ] = {
        ...getBackgroundCss(iconHoverBG, deviceType),
        "border-color": borderHoverColor,
        color: iconHoverColor,
        fill: iconHoverColor,
    };

    styles[
        `.${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-btn:hover .premium-off-canvas-icon:not(.icon-type-fe) svg *, .${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-icon:not(.icon-type-fe):hover svg *`
    ] = {
        color: iconHoverColor,
        fill: iconHoverColor,
    };

    styles[
        `.${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-btn:hover .premium-off-canvas-svg-class svg *, .${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-svg-class:hover svg *`
    ] = {
        color: iconHoverColor,
        fill: iconHoverColor,
    };

    styles[
        `.${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-btn:hover .premium-off-canvas-lottie-animation svg, .${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-lottie-animation:hover svg`
    ] = {
        ...getBackgroundCss(iconHoverBG, deviceType),
        "border-color": borderHoverColor,
    };
    // Styles for Trigger Image
    styles[
        `.${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-img`
    ] = {
        width: handleResponsiveSingleValue(deviceType, imgWidth),
        ...getBorderCss(triggerBorder, deviceType),
        ...getPaddingCss(triggerPadding, deviceType),
        ...getShadowCss(triggerShadow, "box-shadow"),
    };
    styles[
        `.${blockId} .premium-off-canvas-trigger .premium-off-canvas-trigger-img:hover`
    ] = {
        ...getShadowCss(triggerShadowHover, "box-shadow"),
        "border-color": triggerBorderH,
    };
    // Styles for Content Panel
    styles[
        `.${blockId} .premium-off-canvas-content .premium-off-canvas-content-body`
    ] = {
        ...getBackgroundCss(contentBackground, deviceType),
        ...getPaddingCss(contentPadding, deviceType),
        ...getBorderCss(contentBorder, deviceType),
        ...getShadowCss(contentShadow, "box-shadow"),
        "justify-content": `${handleResponsiveSingleValue(
            deviceType,
            contentVerticalAlign,
        )}`,
    };

    if (contentAnimation) {
        styles[
            `.${blockId} .premium-off-canvas-content.panel-active .premium-off-canvas-content-body > *`
        ] = {
            "animation-duration": `${animationDuration}ms`,
            "animation-delay": `${animationDelay}ms`,
            "animation-timing-function": animationCurve,
        };
    }

    // Styles for Close Button
    styles[`.${blockId} .premium-off-canvas-content-close-button`] = {
        "background-color": closeStyles.backColor,
        ...getMarginCss(closeMargin, deviceType),
        ...getBorderCss(closeBorder, deviceType),
        ...getPaddingCss(closePadding, deviceType),
        width: `${handleResponsiveSingleValue(deviceType, closeSize)}`,
        height: `${handleResponsiveSingleValue(deviceType, closeSize)}`,
    };
    styles[
        `.${blockId} .premium-off-canvas-content-close-button svg, .${blockId} .premium-off-canvas-content-close-button svg *`
    ] = { fill: closeStyles.color };
    styles[`.${blockId} .premium-off-canvas-content-close-button:hover`] = {
        "background-color": closeStyles.hoverBackColor,
        "border-color": closeBorderHC,
    };
    styles[
        `.${blockId} .premium-off-canvas-content-close-button:hover svg, .${blockId} .premium-off-canvas-content-close-button:hover svg *`
    ] = { fill: closeStyles.hoverColor };

    if (!contentStyles.hasOverlay) {
        styles[`.${blockId} .premium-off-canvas-overlay`] = {
            "background-color": "unset",
        };
    } else {
        styles[`.${blockId} .premium-off-canvas-overlay`] = {
            "background-color": contentStyles.overlayColor,
        };
    }

    if (!editorCanvas) {
        styles[
            `.${blockId} .premium-off-canvas-content ~ .premium-off-canvas-overlay`
        ] = {
            "margin-top": HEADER_HEIGHT + "px",
            [FOOTER_HEIGHT ? "margin-bottom" : ""]: FOOTER_HEIGHT + "px",
        };

        if (
            contentStyles.position === "right" ||
            contentStyles.cornerPosition.endsWith("right")
        ) {
            styles[
                `.${blockId} .premium-off-canvas-content ~ .premium-off-canvas-overlay`
            ] = {
                ...styles[
                    `.${blockId} .premium-off-canvas-content ~ .premium-off-canvas-overlay`
                ],
                "margin-right": isSidebarOpened ? `${SIDEBAR_WIDTH}px` : `0px`,
            };
        }

        if (
            contentStyles.position === "left" ||
            contentStyles.cornerPosition.endsWith("left")
        ) {
            styles[
                `.${blockId} .premium-off-canvas-content ~ .premium-off-canvas-overlay`
            ] = {
                ...styles[
                    `.${blockId} .premium-off-canvas-content ~ .premium-off-canvas-overlay`
                ],
                "margin-left":
                    isListViewOpened || isInserterOpened
                        ? SEC_SIDEBAR_WIDTH + SPECTRA_SIDEBAR_WIDTH + "px"
                        : SPECTRA_SIDEBAR_WIDTH + "px",
            };
        }
    }

    // Handle APIVersion2 for Content Panel
    if (!editorCanvas) {
        styles[`.${blockId} .premium-off-canvas-content`] = {
            ...(contentStyles.offCanvasType === "slide"
                ? {
                      width:
                          (contentStyles.position === "top" ||
                              contentStyles.position === "bottom") &&
                          isSidebarOpened
                              ? isListViewOpened || isInserterOpened
                                  ? window.innerWidth -
                                    SPECTRA_SIDEBAR_WIDTH -
                                    SIDEBAR_WIDTH -
                                    SEC_SIDEBAR_WIDTH +
                                    "px"
                                  : window.innerWidth -
                                    SIDEBAR_WIDTH -
                                    SPECTRA_SIDEBAR_WIDTH +
                                    "px"
                              : isListViewOpened || isInserterOpened
                                ? window.innerWidth -
                                  SPECTRA_SIDEBAR_WIDTH -
                                  SEC_SIDEBAR_WIDTH +
                                  "px"
                                : window.innerWidth -
                                  SPECTRA_SIDEBAR_WIDTH +
                                  "px",
                  }
                : {}),
            "margin-top":
                (contentStyles.offCanvasType === "slide" &&
                    contentStyles.position !== "bottom") ||
                (contentStyles.offCanvasType === "corner" &&
                    contentStyles.cornerPosition.startsWith("top"))
                    ? HEADER_HEIGHT + "px"
                    : "",
            "margin-bottom":
                (contentStyles.offCanvasType === "slide" &&
                    contentStyles.position === "bottom") ||
                (contentStyles.offCanvasType === "corner" &&
                    contentStyles.cornerPosition.startsWith("bottom"))
                    ? FOOTER_HEIGHT + "px"
                    : "",
        };
        if (
            (contentStyles.offCanvasType === "slide" &&
                contentStyles.position === "right") ||
            (contentStyles.offCanvasType === "corner" &&
                contentStyles.cornerPosition.endsWith("right"))
        ) {
            styles[`.${blockId} .premium-off-canvas-content`] = {
                ...styles[`.${blockId} .premium-off-canvas-content`],
                "margin-right": isSidebarOpened
                    ? `${SIDEBAR_WIDTH}px !important`
                    : `0px !important`,
            };
        }

        if (
            (contentStyles.offCanvasType === "slide" &&
                contentStyles.position !== "right") ||
            (contentStyles.offCanvasType === "corner" &&
                !contentStyles.cornerPosition.endsWith("right"))
        ) {
            styles[`.${blockId} .premium-off-canvas-content`] = {
                ...styles[`.${blockId} .premium-off-canvas-content`],
                "margin-left":
                    isListViewOpened || isInserterOpened
                        ? SEC_SIDEBAR_WIDTH +
                          SPECTRA_SIDEBAR_WIDTH +
                          "px !important"
                        : SPECTRA_SIDEBAR_WIDTH + "px !important",
            };
        }
    }

    if (
        contentStyles.position &&
        contentStyles.offCanvasType === "slide" &&
        contentStyles.transition === "push"
    ) {
        const pushStyles =
            contentStyles.position === "top" ||
            contentStyles.position === "bottom"
                ? {
                      top:
                          `${contentStyles.position === "bottom" ? `-` : ``}` +
                          `${handleResponsiveSingleValue(
                              deviceType,
                              contentHeight,
                          )} !important`,
                  }
                : {
                      left:
                          `calc(${
                              contentStyles.position === "right" ? `-` : ``
                          }` +
                          `${handleResponsiveSingleValue(
                              deviceType,
                              contentWidth,
                          )}) !important`,
                  };

        if (!editorCanvas) {
            //Handle APIVersion2
            styles[`.editor-visual-editor`] = {
                top: "0px",
                left: "0px",
                transition: "all 0.5s",
                "overflow-x": "hidden",
            };

            styles[
                `.editor-visual-editor:has(.${blockId} .premium-off-canvas-content.panel-active)`
            ] = { ...pushStyles };

            styles[`.interface-interface-skeleton__content`] = {
                "overflow-x": "hidden",
            };
        } else {
            //Handle APIVersion3
            styles[`.block-editor-iframe__html`] = {
                position: "relative",
                top: "0px",
                left: "0px",
                transition: "all 0.5s",
                "overflow-x": "hidden",
            };
            styles[
                `.block-editor-iframe__html:has(.${blockId} .premium-off-canvas-content.panel-active)`
            ] = { ...pushStyles };
        }
    }
    if (
        contentStyles.offCanvasType === "corner" &&
        contentStyles.cornerTransition === "slide"
    ) {
        styles[
            `.${blockId} .premium-off-canvas-content.off-canvas-slide.${contentStyles.cornerPosition}`
        ] = {
            [contentStyles.cornerPosition === "topleft" ||
            contentStyles.cornerPosition === "topright"
                ? "top"
                : "bottom"]: `-${handleResponsiveSingleValue(
                deviceType,
                contentHeight,
            )}`,
            [contentStyles.cornerPosition === "topleft" ||
            contentStyles.cornerPosition === "bottomleft"
                ? "left"
                : "right"]: `-${handleResponsiveSingleValue(
                deviceType,
                contentWidth,
            )}`,
        };
    }
    if (
        contentStyles.offCanvasType === "corner" &&
        contentStyles.cornerTransition === "bounce-in"
    ) {
        styles[
            `.${blockId} .premium-off-canvas-content.off-canvas-bounce-in.${contentStyles.cornerPosition}.panel-active`
        ] = {
            width: `${handleResponsiveSingleValue(deviceType, contentWidth)}`,
            height: `${handleResponsiveSingleValue(deviceType, contentHeight)}`,
        };
    }
    styles[
        `.${blockId} .premium-off-canvas-content-body > .block-editor-inner-blocks > .block-editor-block-list__layout > [class*="wp-block-"][class*="-container"]`
    ] = { "margin-right": "auto", "margin-left": "auto" };

    return generateCss(styles);
};

export default LoadStyles;
