import {
    generateCss,
    getBackgroundCss,
    getBorderCss,
    getMarginCss,
    getPaddingCss,
    getShadowCss,
    handleResponsiveSingleValue,
    getTypoCss,
} from "../../components/HelperFunction";

const loadStyles = (attributes, deviceType) => {
    const {
        blockId,
        titleTabs,
        tabsTypes,
        tabStyle,
        menuAlign,
        tabsAlign,
        tabVerticalAlign,
        tabsWidth,
        circleSize,
        sepColor,
        backColor,
        stretchTabs,
        backHover,
        tabBorder,
        tabShadow,
        tabMargin,
        tabPadding,
        tabHoverShadow,
        tabHoverMargin,
        tabHoverPadding,
        BackActiveColor,
        tabActiveBorder,
        tabActiveShadow,
        tabActiveMargin,
        tabActivePadding,
        iconPosition,
        iconColor,
        iconBackground,
        iconHoverBackground,
        iconHoverColor,
        iconHoverBorder,
        iconActiveColor,
        iconActiveBackground,
        iconActiveBorder,
        iconBorder,
        iconShadow,
        iconMargin,
        iconPadding,
        titleColor,
        titleHoverColor,
        titleActiveColor,
        titleTypography,
        titleShadow,
        titleBorder,
        titleMargin,
        titlePadding,
        descBorder,
        descBoxShadow,
        descMargin,
        descPadding,
        containerBackColor,
        containerBorder,
        containerBoxShadow,
        subColor,
        subHoverColor,
        subActiveColor,
        subTypography,
        subShadow,
        subBorder,
        subMargin,
        subPadding,
        bottomColor,
        wrapBackColor,
        wrapBorder,
        wrapBoxShadow,
        wrapMargin,
        wrapPadding,
        tabBorderHover,
        tabGap,
        tabContentBackground,
    } = attributes;

    const styles = {};

    if (tabStyle === "style2") {
        styles[
            `.${blockId}.premium-tabs-style-style2 .premium-tabs-nav li .active-line`
        ] = {
            "background-color": bottomColor,
        };
        styles[
            `.${blockId}.premium-tabs-style-style2 .premium-tabs-nav.horizontal li  .active-line`
        ] = {
            height: `${handleResponsiveSingleValue(deviceType, circleSize)}`,
        };
        styles[
            `.${blockId}.premium-tabs-style-style2 .premium-tabs-nav.vertical li .active-line`
        ] = {
            width: `${handleResponsiveSingleValue(deviceType, circleSize)}`,
        };
    }

    styles[`.${blockId} .premium-tabs-nav .premium-tabs-nav-list`] = {
        "justify-content": handleResponsiveSingleValue(deviceType, menuAlign),
    };

    styles[`.${blockId}.premium-tabs-vertical .premium-tabs-nav`] = {
        width: handleResponsiveSingleValue(deviceType, tabsWidth),
    };

    styles[`.${blockId}.premium-tabs-vertical .premium-content-wrap`] = {
        width: `calc(100% - ${handleResponsiveSingleValue(
            deviceType,
            tabsWidth
        )});`,
    };

    styles[`.${blockId}.premium-tabs-vertical > .pbg-content-wrap`] = {
        gap: handleResponsiveSingleValue(deviceType, tabGap),
    };

    styles[`.${blockId}.premium-tabs-horizontal .premium-tabs-nav`] = {
        "margin-bottom": handleResponsiveSingleValue(deviceType, tabGap),
    };

    if (tabStyle === "style3") {
        styles[
            `.${blockId}.premium-tabs-style-style3 .premium-tabs-nav ul.premium-tabs-nav-list `
        ] = {
            "background-color": wrapBackColor,
            ...getMarginCss(wrapMargin, deviceType),
            ...getPaddingCss(wrapPadding, deviceType),
            ...getBorderCss(wrapBorder, deviceType),
            ...getShadowCss(wrapBoxShadow, "box-shadow"),
        };
    }

    styles[
        `.${blockId}.premium-tabs-style-style3 ul.premium-tabs-horizontal li::after, .${blockId}.premium-tabs-style-style3 ul.premium-tabs-vertical li::after`
    ] = {
        "background-color": sepColor,
    };

    styles[`.${blockId}:not(.premium-tabs-icon-column) .premium-tab-link `] = {
        "justify-content": handleResponsiveSingleValue(
            deviceType,
            stretchTabs ? menuAlign : tabsAlign
        ),
    };

    styles[`.${blockId}.premium-tabs-icon-column .premium-tab-link`] = {
        "align-items": handleResponsiveSingleValue(
            deviceType,
            stretchTabs ? menuAlign : tabsAlign
        ),
    };

    styles[`.${blockId} .premium-tab-link .premium-tab-title-container`] = {
        "align-items": stretchTabs
            ? handleResponsiveSingleValue(deviceType, tabsAlign) === "center"
                ? "center"
                : handleResponsiveSingleValue(deviceType, tabsAlign)
            : handleResponsiveSingleValue(deviceType, tabsAlign),
        "text-align": stretchTabs
            ? handleResponsiveSingleValue(deviceType, tabsAlign) === "center"
                ? "center"
                : handleResponsiveSingleValue(deviceType, tabsAlign) ===
                  "flex-end"
                ? "right"
                : "left"
            : handleResponsiveSingleValue(deviceType, tabsAlign) ===
              "flex-start"
            ? "left"
            : handleResponsiveSingleValue(deviceType, tabsAlign) === "flex-end"
            ? "right"
            : "center",
        ...(iconPosition === "row-reverse"
            ? {
                  "align-items":
                      handleResponsiveSingleValue(deviceType, tabsAlign) ===
                      "flex-start"
                          ? "flex-end"
                          : handleResponsiveSingleValue(
                                deviceType,
                                tabsAlign
                            ) === "flex-end"
                          ? "flex-start"
                          : handleResponsiveSingleValue(
                                deviceType,
                                tabsAlign
                            ) === "center"
                          ? "center"
                          : "",
              }
            : {}),
    };

    if (tabsTypes == "vertical") {
        styles[` .${blockId} .premium-content-wrap`] = {
            "align-self": `${handleResponsiveSingleValue(
                deviceType,
                tabVerticalAlign
            )}`,
        };
    }

    styles[`.${blockId} .premium-tabs-nav ul li .premium-tab-link`] = {
        ...getBorderCss(tabBorder, deviceType),
        ...getBackgroundCss(backColor, deviceType),
        ...getMarginCss(tabMargin, deviceType),
        ...getPaddingCss(tabPadding, deviceType),
        filter: `drop-shadow( ${getShadowCss(tabShadow)})`,
    };

    styles[`.${blockId} .premium-tabs-nav ul li.active .premium-tab-link`] = {
        ...getBackgroundCss(BackActiveColor, deviceType),
        ...getPaddingCss(tabActivePadding, deviceType),
        ...getMarginCss(tabActiveMargin, deviceType),
        ...getBorderCss(tabActiveBorder, deviceType),
        filter: `drop-shadow(${getShadowCss(tabActiveShadow)})`,
    };

    styles[
        `.${blockId} .premium-tabs-nav ul li:not(.active):hover .premium-tab-link`
    ] = {
        ...getBackgroundCss(backHover, deviceType),
        ...getMarginCss(tabHoverMargin, deviceType),
        ...getPaddingCss(tabHoverPadding, deviceType),
        ...getBorderCss(tabBorderHover, deviceType),
        filter: `drop-shadow(${getShadowCss(tabHoverShadow)})`,
    };

    styles[
        `.${blockId} .premium-tabs-nav .premium-tab-link .premium-tab-title-container .premium-tab-title`
    ] = {
        color: titleColor,
        ...getTypoCss(titleTypography, deviceType),
        ...getMarginCss(titleMargin, deviceType),
        ...getPaddingCss(titlePadding, deviceType),
        ...getBorderCss(titleBorder, deviceType),
        ...getShadowCss(titleShadow, "text-shadow"),
    };

    styles[
        `.${blockId} .premium-tabs-nav-list-item:hover .premium-tab-link .premium-tab-title-container .premium-tab-title`
    ] = {
        color: titleHoverColor,
    };

    styles[`.${blockId} .active .premium-tab-title`] = {
        color: `${titleActiveColor} !important`,
    };

    styles[
        `.${blockId} .premium-tabs-nav .premium-tab-link .premium-tab-title-container .premium-tab-desc`
    ] = {
        color: subColor,
        ...getTypoCss(subTypography, deviceType),
        ...getMarginCss(subMargin, deviceType),
        ...getPaddingCss(subPadding, deviceType),
        ...getBorderCss(subBorder, deviceType),
        ...getShadowCss(subShadow, "text-shadow"),
    };

    styles[
        `.${blockId} .premium-tabs-nav .premium-tabs-nav-list-item:hover .premium-tab-link .premium-tab-title-container .premium-tab-desc`
    ] = {
        color: subHoverColor,
    };

    styles[`.${blockId} .active .premium-tab-desc`] = {
        color: `${subActiveColor} !important`,
    };

    styles[`.${blockId} .premium-tab-content`] = {
        ...getBackgroundCss(tabContentBackground, deviceType),
        ...getMarginCss(descMargin, deviceType),
        ...getPaddingCss(descPadding, deviceType),
        ...getBorderCss(descBorder, deviceType),
        ...getShadowCss(descBoxShadow, "box-shadow"),
    };

    styles[`.${blockId}`] = {
        "background-color": containerBackColor,
        ...getBorderCss(containerBorder, deviceType),
        ...getShadowCss(containerBoxShadow, "box-shadow"),
    };

    // Icon Styles
    styles[
        `.${blockId} .premium-tabs-nav .premium-tab-link .premium-icon-type`
    ] = {
        color: iconColor,
        fill: iconColor,
        filter: `drop-shadow(${getShadowCss(iconShadow)})`,
        "background-color": iconBackground,
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[
        `.${blockId} .premium-tabs-nav .premium-tab-link .premium-icon-type:not(.icon-type-fe) svg`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[
        `.${blockId} .premium-tabs-nav .premium-tab-link .premium-icon-type:not(.icon-type-fe) svg *`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    styles[`.${blockId} .premium-tabs-nav .premium-tab-link img`] = {
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
        filter: `drop-shadow(${getShadowCss(iconShadow)})`,
    };

    styles[
        `.${blockId} .premium-tabs-nav .premium-tab-link .premium-lottie-animation svg`
    ] = {
        filter: `drop-shadow(${getShadowCss(iconShadow)})`,
        "background-color": iconBackground,
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[
        `.${blockId} .premium-tabs-nav .premium-tab-link .premium-tabs-svg-class svg`
    ] = {
        color: iconColor,
        fill: iconColor,
        filter: `drop-shadow(${getShadowCss(iconShadow)})`,
        "background-color": iconBackground,
        ...getBorderCss(iconBorder, deviceType),
        ...getPaddingCss(iconPadding, deviceType),
        ...getMarginCss(iconMargin, deviceType),
    };

    styles[
        `.${blockId} .premium-tabs-nav .premium-tab-link .premium-tabs-svg-class svg *`
    ] = {
        color: iconColor,
        fill: iconColor,
    };

    // Icon Hovering styles
    styles[
        `.${blockId} .premium-tabs-nav li:hover .premium-tab-link .premium-icon-type, .${blockId} .premium-tabs-nav li:hover .premium-tab-link .premium-tabs-svg-class svg`
    ] = {
        color: iconHoverColor,
        fill: iconHoverColor,
        "background-color": iconHoverBackground,
        ...getBorderCss(iconHoverBorder, deviceType),
    };

    styles[
        `.${blockId} .premium-tabs-nav li:hover .premium-tab-link .premium-icon-type:not(.icon-type-fe) svg *, .${blockId} .premium-tabs-nav li:hover .premium-tab-link .premium-tabs-svg-class svg *`
    ] = {
        color: iconHoverColor,
        fill: iconHoverColor,
    };

    styles[`.${blockId} .premium-tabs-nav li:hover .premium-tab-link img`] = {
        ...getBorderCss(iconHoverBorder, deviceType),
    };

    styles[
        `.${blockId} .premium-tabs-nav li:hover .premium-tab-link .premium-lottie-animation svg`
    ] = {
        "background-color": iconHoverBackground,
        ...getBorderCss(iconHoverBorder, deviceType),
    };

    // Icon active styles
    styles[
        `.${blockId} .premium-tabs-nav li.active .premium-tab-link .premium-icon-type, .${blockId} .premium-tabs-nav li.active .premium-tab-link .premium-tabs-svg-class svg`
    ] = {
        color: iconActiveColor,
        fill: iconActiveColor,
        "background-color": iconActiveBackground,
        ...getBorderCss(iconActiveBorder, deviceType),
    };

    styles[
        `.${blockId} .premium-tabs-nav li.active .premium-tab-link .premium-icon-type:not(.icon-type-fe) svg *, .${blockId} .premium-tabs-nav li.active .premium-tab-link .premium-tabs-svg-class svg *`
    ] = {
        color: iconActiveColor,
        fill: iconActiveColor,
    };

    styles[`.${blockId} .premium-tabs-nav li.active .premium-tab-link img`] = {
        ...getBorderCss(iconActiveBorder, deviceType),
    };

    styles[
        `.${blockId} .premium-tabs-nav li.active .premium-tab-link .premium-lottie-animation svg`
    ] = {
        "background-color": iconActiveBackground,
        ...getBorderCss(iconActiveBorder, deviceType),
    };

    (titleTabs ?? []).forEach((tab, index) => {
        styles[
            `.${blockId} .premium-tabs-nav #premium-tabs__tab${index} .premium-tab-link svg`
        ] = {
            width: `${handleResponsiveSingleValue(
                deviceType,
                tab?.iconSize
            )} !important`,
            height: `${handleResponsiveSingleValue(
                deviceType,
                tab?.iconSize
            )} !important`,
        };

        styles[
            `.${blockId} .premium-tabs-nav #premium-tabs__tab${index} .premium-tab-link img`
        ] = {
            width: `${handleResponsiveSingleValue(
                deviceType,
                tab?.iconSize
            )} !important`,
        };
    });

    return generateCss(styles);
};
export default loadStyles;
