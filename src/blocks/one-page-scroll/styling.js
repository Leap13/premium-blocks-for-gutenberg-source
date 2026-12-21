/**
 * External dependencies
 */
import {
    getBorderCss,
    getShadowCss,
    getMarginCss,
    getPaddingCss,
    getTypoCss,
    generateCss,
    handleResponsiveSingleValue,
} from "@pbg/helpers";

const LoadStyles = (
    attributes,
    deviceType,
    isSidebarOpened,
    isListViewOpened,
    isInserterOpened,
    editorCanvas,
) => {
    const {
        blockId,
        enableMenu,
        menuPosition,
        menuVerticalOffset,
        menuHorizontalOffset,
        menuTypography,
        menuTextColor,
        menuTextHoverColor,
        menuTextActiveColor,
        menuBackgroundColor,
        menuBackgroundHoverColor,
        menuBackgroundActiveColor,
        menuBoxShadow,
        menuHoverBoxShadow,
        menuActiveBoxShadow,
        menuBorder,
        menuBorderHoverColor,
        menuBorderActiveColor,
        menuMargin,
        menuPadding,
        tooltipColor,
        tooltipBackgroundColor,
        tooltipTypography,
        tooltipBorder,
        tooltipShadow,
        tooltipMargin,
        tooltipPadding,
        enableDots,
        dotsHorizontalPosition,
        dotsVerticalPosition,
        dotsSize,
        dotsSpacing,
        dotsColor,
        dotsActiveColor,
        dotsBorder,
        dotsBorderActiveColor,
        linesWidth,
        linesHeight,
        navigationBackgroundColor,
        navigationBoxShadow,
        navigationBorder,
        navigationMargin,
        navigationPadding,
        enableArrows,
        arrowsPosition,
        arrowsVerticalOffset,
        arrowsHorizontalOffset,
        arrowsSize,
        arrowsColor,
        arrowsHoverColor,
    } = attributes;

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

    // Dots
    styles[`.${blockId} .pbg-one-page-scroll-dots`] = {
        "background-color": navigationBackgroundColor,
        ...getShadowCss(navigationBoxShadow, "box-shadow"),
        ...getBorderCss(navigationBorder, deviceType),
        ...getMarginCss(navigationMargin, deviceType),
        ...getPaddingCss(navigationPadding, deviceType),
    };

    styles[
        `.${blockId} .pbg-one-page-scroll-dots .pbg-one-page-scroll-dots-list`
    ] = {
        gap: handleResponsiveSingleValue(deviceType, dotsSpacing),
    };
    // Circle Dots
    styles[
        `.${blockId} .pbg-one-page-scroll-dots.circle .pbg-one-page-scroll-dots-list .pbg-one-page-scroll-dot`
    ] = {
        width: `${handleResponsiveSingleValue(deviceType, dotsSize)}`,
        height: `${handleResponsiveSingleValue(deviceType, dotsSize)}`,
    };
    // Lines Dots
    styles[
        `.${blockId} .pbg-one-page-scroll-dots.lines .pbg-one-page-scroll-dots-list .pbg-one-page-scroll-dot`
    ] = {
        width: `${handleResponsiveSingleValue(deviceType, linesWidth)}`,
        height: `${handleResponsiveSingleValue(deviceType, linesHeight)}`,
    };
    // Circle & Lines Dots Inner
    styles[
        `.${blockId} .pbg-one-page-scroll-dots .pbg-one-page-scroll-dots-list .pbg-one-page-scroll-dot .pbg-one-page-scroll-dot__inner span`
    ] = {
        "background-color": dotsColor,
        ...getBorderCss(dotsBorder, deviceType),
    };
    styles[
        `.${blockId} .pbg-one-page-scroll-dots .pbg-one-page-scroll-dots-list .pbg-one-page-scroll-dot:hover .pbg-one-page-scroll-dot__inner span, .${blockId} .pbg-one-page-scroll-dots .pbg-one-page-scroll-dots-list .pbg-one-page-scroll-dot.active .pbg-one-page-scroll-dot__inner span`
    ] = {
        "background-color": dotsActiveColor,
        "border-color": dotsBorderActiveColor,
    };
    //Dots Tooltips
    styles[`.${blockId} .pbg-one-page-scroll-dot__tooltip`] = {
        color: tooltipColor,
        "background-color": tooltipBackgroundColor,
        ...getTypoCss(tooltipTypography, deviceType),
        ...getBorderCss(tooltipBorder, deviceType),
        ...getShadowCss(tooltipShadow, "box-shadow"),
        ...getPaddingCss(tooltipPadding, deviceType),
        ...getMarginCss(tooltipMargin, deviceType),
        "--tooltip-arrow-color": tooltipBackgroundColor,
    };

    // Menu
    styles[`.${blockId} .pbg-one-page-scroll-menu-list`] = {
        top: handleResponsiveSingleValue(deviceType, menuVerticalOffset),
        ...(menuPosition === "left"
            ? {
                  left: handleResponsiveSingleValue(
                      deviceType,
                      menuHorizontalOffset,
                  ),
              }
            : {}),
        ...(menuPosition === "right"
            ? {
                  right: handleResponsiveSingleValue(
                      deviceType,
                      menuHorizontalOffset,
                  ),
              }
            : {}),
    };

    styles[
        `.${blockId} .pbg-one-page-scroll-menu-list .pbg-one-page-scroll-menu-item`
    ] = {
        color: menuTextColor,
        "background-color": menuBackgroundColor,
        ...getShadowCss(menuBoxShadow, "box-shadow"),
        ...getTypoCss(menuTypography, deviceType),
        ...getBorderCss(menuBorder, deviceType),
        ...getMarginCss(menuMargin, deviceType),
        ...getPaddingCss(menuPadding, deviceType),
    };

    styles[
        `.${blockId} .pbg-one-page-scroll-menu-list .pbg-one-page-scroll-menu-item:not(.active):hover`
    ] = {
        color: menuTextHoverColor,
        "background-color": menuBackgroundHoverColor,
        "border-color": menuBorderHoverColor,
        ...getShadowCss(menuHoverBoxShadow, "box-shadow"),
    };

    styles[
        `.${blockId} .pbg-one-page-scroll-menu-list .pbg-one-page-scroll-menu-item.active`
    ] = {
        color: menuTextActiveColor,
        "background-color": menuBackgroundActiveColor,
        "border-color": menuBorderActiveColor,
        ...getShadowCss(menuActiveBoxShadow, "box-shadow"),
    };

    // Arrows
    if (arrowsPosition && arrowsPosition !== "center") {
        styles[`.${blockId} .pbg-one-page-scroll-arrows span`] = {
            ...(arrowsPosition === "left"
                ? {
                      left: handleResponsiveSingleValue(
                          deviceType,
                          arrowsHorizontalOffset,
                      ),
                  }
                : {
                      right: handleResponsiveSingleValue(
                          deviceType,
                          arrowsHorizontalOffset,
                      ),
                  }),
        };
    }

    styles[`.${blockId} .pbg-one-page-scroll-arrows .arrow-top`] = {
        top: handleResponsiveSingleValue(deviceType, arrowsVerticalOffset),
    };
    styles[`.${blockId} .pbg-one-page-scroll-arrows .arrow-bottom`] = {
        bottom: handleResponsiveSingleValue(deviceType, arrowsVerticalOffset),
    };

    styles[`.${blockId} .pbg-one-page-scroll-arrows span svg`] = {
        width: handleResponsiveSingleValue(deviceType, arrowsSize),
        height: handleResponsiveSingleValue(deviceType, arrowsSize),
        color: arrowsColor,
        fill: arrowsColor,
    };

    styles[`.${blockId} .pbg-one-page-scroll-arrows span:hover svg`] = {
        color: arrowsHoverColor,
        fill: arrowsHoverColor,
    };

    // Handle APIversion 2 for Nav Dots
    if (!editorCanvas && enableDots) {
        styles[`.${blockId} .pbg-one-page-scroll-dots`] = {
            ...styles[`.${blockId} .pbg-one-page-scroll-dots`],
            ...(dotsVerticalPosition === "top"
                ? { "margin-top": `${HEADER_HEIGHT}px` }
                : {}),
            ...(dotsVerticalPosition === "bottom"
                ? { "margin-bottom": `${FOOTER_HEIGHT}px` }
                : {}),
        };

        if (dotsHorizontalPosition === "right") {
            styles[`.${blockId} .pbg-one-page-scroll-dots`] = {
                ...styles[`.${blockId} .pbg-one-page-scroll-dots`],
                "margin-right": isSidebarOpened ? `${SIDEBAR_WIDTH}px` : "",
            };
        }

        if (dotsHorizontalPosition === "left") {
            styles[`.${blockId} .pbg-one-page-scroll-dots`] = {
                ...styles[`.${blockId} .pbg-one-page-scroll-dots`],
                "margin-left":
                    isListViewOpened || isInserterOpened
                        ? SEC_SIDEBAR_WIDTH + SPECTRA_SIDEBAR_WIDTH + "px "
                        : SPECTRA_SIDEBAR_WIDTH + "px ",
            };
        }

        if (dotsHorizontalPosition === "center") {
            styles[`.${blockId} .pbg-one-page-scroll-dots`] = {
                ...styles[`.${blockId} .pbg-one-page-scroll-dots`],
                ...(isSidebarOpened
                    ? { left: `calc(50% - ${SIDEBAR_WIDTH / 2}px) ` }
                    : {}),
                ...(isListViewOpened || isInserterOpened
                    ? {
                          left: `calc(50% + ${SEC_SIDEBAR_WIDTH / 2}px${
                              isSidebarOpened ? ` - ${SIDEBAR_WIDTH / 2}px` : ""
                          }) `,
                      }
                    : {}),
            };
        }
    }

    // Handle APIversion 2 for Menu Items
    if (!editorCanvas && enableMenu) {
        styles[`.${blockId} .pbg-one-page-scroll-menu-list`] = {
            ...styles[`.${blockId} .pbg-one-page-scroll-menu-list`],
            "margin-top": `${HEADER_HEIGHT}px`,
        };

        if (menuPosition === "right") {
            styles[`.${blockId} .pbg-one-page-scroll-menu-list`] = {
                ...styles[`.${blockId} .pbg-one-page-scroll-menu-list`],
                "margin-right": isSidebarOpened ? `${SIDEBAR_WIDTH}px ` : "",
            };
        }

        if (menuPosition === "left") {
            styles[`.${blockId} .pbg-one-page-scroll-menu-list`] = {
                ...styles[`.${blockId} .pbg-one-page-scroll-menu-list`],
                "margin-left":
                    isListViewOpened || isInserterOpened
                        ? SEC_SIDEBAR_WIDTH + SPECTRA_SIDEBAR_WIDTH + "px "
                        : SPECTRA_SIDEBAR_WIDTH + "px ",
            };
        }

        if (menuPosition === "center") {
            styles[`.${blockId} .pbg-one-page-scroll-menu-list`] = {
                ...styles[`.${blockId} .pbg-one-page-scroll-menu-list`],
                ...(isSidebarOpened
                    ? { left: `calc(50% - ${SIDEBAR_WIDTH / 2}px) ` }
                    : {}),
                ...(isListViewOpened || isInserterOpened
                    ? {
                          left: `calc(50% + ${SEC_SIDEBAR_WIDTH / 2}px${
                              isSidebarOpened ? ` - ${SIDEBAR_WIDTH / 2}px` : ""
                          }) `,
                      }
                    : {}),
            };
        }
    }

    // Hadnle APIversion 2 for Arrows
    if (!editorCanvas && enableArrows) {
        styles[`.${blockId} .pbg-one-page-scroll-arrows .arrow-top`] = {
            ...styles[`.${blockId} .pbg-one-page-scroll-arrows .arrow-top`],
            "margin-top": `${HEADER_HEIGHT}px`,
        };

        styles[`.${blockId} .pbg-one-page-scroll-arrows .arrow-bottom`] = {
            ...styles[`.${blockId} .pbg-one-page-scroll-arrows .arrow-bottom`],
            "margin-bottom": `${FOOTER_HEIGHT}px`,
        };

        if (arrowsPosition === "right") {
            styles[`.${blockId} .pbg-one-page-scroll-arrows span`] = {
                ...styles[`.${blockId} .pbg-one-page-scroll-arrows span`],
                "margin-right": isSidebarOpened ? `${SIDEBAR_WIDTH}px ` : "",
            };
        }

        if (arrowsPosition === "left") {
            styles[`.${blockId} .pbg-one-page-scroll-arrows span`] = {
                ...styles[`.${blockId} .pbg-one-page-scroll-arrows span`],
                "margin-left":
                    isListViewOpened || isInserterOpened
                        ? SEC_SIDEBAR_WIDTH + SPECTRA_SIDEBAR_WIDTH + "px "
                        : SPECTRA_SIDEBAR_WIDTH + "px ",
            };
        }

        if (arrowsPosition === "center") {
            styles[`.${blockId} .pbg-one-page-scroll-arrows span`] = {
                ...styles[`.${blockId} .pbg-one-page-scroll-arrows span`],
                ...(isSidebarOpened
                    ? { left: `calc(50% - ${SIDEBAR_WIDTH / 2}px) ` }
                    : {}),
                ...(isListViewOpened || isInserterOpened
                    ? {
                          left: `calc(50% + ${SEC_SIDEBAR_WIDTH / 2}px${
                              isSidebarOpened ? ` - ${SIDEBAR_WIDTH / 2}px` : ""
                          }) `,
                      }
                    : {}),
            };
        }
    }

    return generateCss(styles);
};

export default LoadStyles;
