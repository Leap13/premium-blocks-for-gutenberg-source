/**
 * External dependencies
 */
import WebFont from "webfontloader";

/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerPlugin } from "@wordpress/plugins";
import {
    PluginSidebar as EditSitePluginSidebar,
    PluginSidebarMoreMenuItem as EditSitePluginSidebarMoreMenuItem,
} from "@wordpress/editor";
import { useSelect } from "@wordpress/data";
import { store as coreStore } from "@wordpress/core-data";
import { useEffect, Fragment } from "@wordpress/element";

/**
 * Internal dependencies
 */
import { SettingsProvider } from "../store/settings-store";
import { generateCss } from "../../../components/HelperFunction";
import { getPreviewDeviceType } from "../../../components/PreviewType";
import GlobalStylesUI from "../ui";
import "../styles/index.scss";

const SidebarIconItem = () => {
    return (
        <svg
            id="Layer_1"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 19.71 19.12"
        >
            <g id="Global_Settings">
                <path d="M19.34,6.4c-.57-1.68-1.92-3.12-3.42-4.12C13.72.75,11.13.09,8.7,0c-1.04-.05-2.04.11-3,.35C2.07,1.4-.32,5,.12,9.03c.19,1.89.89,3.8,1.94,5.53,1,1.52,2.34,2.93,3.99,3.7,1.8.88,3.8,1.09,5.51.61,2.16-.55,3.8-2.04,5.11-3.69.66-.78,1.21-1.65,1.69-2.56.39-.76.78-1.52.99-2.38.34-1.18.46-2.52-.01-3.84ZM13.86,12.13c-.78.23-1.65.15-2.39-.33-.13-.09-.58-.51-.93-.88l-.18-.19-.4-.43-.37-.4h-.02s-1.71-1.91-1.71-1.91c-.5-.34-1.07-.37-1.54-.19-.79.29-1.35,1.16-1.07,2.12.17.58.59.95,1.07,1.12.92.32,2.11-.1,2.39-1.2.08.04.78.86.81.95.07.2-.5.78-.68.93-.71.6-1.62.8-2.52.61-.07,0-.13-.03-.2-.04-.31-.09-.62-.33-.95-.36v2.22h-1.22v-5.22c0-.06.12-.43.16-.52.32-.97,1.21-1.7,2.21-1.93.72-.17,1.49-.07,2.13.38.15.1.72.69,1.12,1.14l.08.1.73.82.16.17c.63.72,1.3,1.64,2.22,1.75.42.05.79,0,1.1-.14,1.15-.48,1.52-1.95.27-2.84-.09-.06-.17-.12-.27-.16-1.13-.56-2.43.24-2.56,1.53l-1.21-1.44v-3.27h1.21v2.29c.36-.07.66-.35,1-.46.54-.15,1.07-.13,1.56.01,1.31.38,2.32,1.67,2.23,3.11-.07,1.33-1.05,2.33-2.23,2.66Z" />
            </g>
        </svg>
    );
};
const SidebarIcon = () => {
    return (
        <svg
            id="Layer_1"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 19.71 19.12"
        >
            <g id="Global_Settings">
                <path d="M19.34,6.4c-.57-1.68-1.92-3.12-3.42-4.12C13.72.75,11.13.09,8.7,0c-1.04-.05-2.04.11-3,.35C2.07,1.4-.32,5,.12,9.03c.19,1.89.89,3.8,1.94,5.53,1,1.52,2.34,2.93,3.99,3.7,1.8.88,3.8,1.09,5.51.61,2.16-.55,3.8-2.04,5.11-3.69.66-.78,1.21-1.65,1.69-2.56.39-.76.78-1.52.99-2.38.34-1.18.46-2.52-.01-3.84ZM13.86,12.13c-.78.23-1.65.15-2.39-.33-.13-.09-.58-.51-.93-.88l-.18-.19-.4-.43-.37-.4h-.02s-1.71-1.91-1.71-1.91c-.5-.34-1.07-.37-1.54-.19-.79.29-1.35,1.16-1.07,2.12.17.58.59.95,1.07,1.12.92.32,2.11-.1,2.39-1.2.08.04.78.86.81.95.07.2-.5.78-.68.93-.71.6-1.62.8-2.52.61-.07,0-.13-.03-.2-.04-.31-.09-.62-.33-.95-.36v2.22h-1.22v-5.22c0-.06.12-.43.16-.52.32-.97,1.21-1.7,2.21-1.93.72-.17,1.49-.07,2.13.38.15.1.72.69,1.12,1.14l.08.1.73.82.16.17c.63.72,1.3,1.64,2.22,1.75.42.05.79,0,1.1-.14,1.15-.48,1.52-1.95.27-2.84-.09-.06-.17-.12-.27-.16-1.13-.56-2.43.24-2.56,1.53l-1.21-1.44v-3.27h1.21v2.29c.36-.07.66-.35,1-.46.54-.15,1.07-.13,1.56.01,1.31.38,2.32,1.67,2.23,3.11-.07,1.33-1.05,2.33-2.23,2.66Z" />
            </g>
        </svg>
    );
};
const loadGlobalStyles = (globalStyle) => {
    const {
        colorPalette,
        globalColors,
        globalTypography,
        deviceType,
        applyColorsToDefault,
        applyTypographyToDefault,
        layoutSettings,
    } = globalStyle;
    const css = loadStyles(
        colorPalette,
        globalColors,
        globalTypography,
        applyColorsToDefault,
        applyTypographyToDefault,
        deviceType,
        layoutSettings
    );

    return css;
};

const loadStyles = (
    colorPalette,
    globalColors,
    globalTypography,
    applyColorsToDefault,
    applyTypographyToDefault,
    deviceType,
    layoutSettings
) => {
    if (!colorPalette || !globalColors?.colors) {
        return "";
    }
    const {
        heading1,
        heading2,
        heading3,
        heading4,
        heading5,
        heading6,
        button,
        paragraph,
    } = globalTypography;

    const styles = {};

    let css = "";

    // Colors
    if (colorPalette !== "theme") {
        styles[":root"] = {};
        globalColors.colors.map((item, index) => {
            styles[":root"][`--pbg-global-${item.slug}`] = item.color;
            return item;
        });
        styles[`[class*="wp-block-premium"]`] = {
            color: `var(--pbg-global-color3)`,
        };

        styles[
            `[class*="wp-block-premium"] h1, [class*="wp-block-premium"] h2, [class*="wp-block-premium"] h3,[class*="wp-block-premium"] h4,[class*="wp-block-premium"] h5,[class*="wp-block-premium"] h6, [class*="wp-block-premium"] a:not([class*="button"])`
        ] = {
            color: `var(--pbg-global-color2)`,
        };

        styles[
            `[class*="wp-block-premium"] .premium-button, [class*="wp-block-premium"] .premium-button a, [class*="wp-block-premium"] .premium-modal-box-modal-lower-close`
        ] = {
            color: `var(--pbg-global-color5)`,
            "background-color": `var(--pbg-global-color1)`,
            "border-color": `var(--pbg-global-color4)`,
        };

        styles[`[class*="wp-block-premium"] a:not([class*="button"]):hover`] = {
            color: `var(--pbg-global-color1)`,
        };

        // Core Blocks Styles
        if (applyColorsToDefault) {
            styles[`.editor-styles-wrapper [data-type^="core/"]`] = {
                color: `var(--pbg-global-color3)`,
            };

            styles[
                `.editor-styles-wrapper h1[data-type^="core/"], .editor-styles-wrapper h2[data-type^="core/"], .editor-styles-wrapper h3[data-type^="core/"],.editor-styles-wrapper h4[data-type^="core/"],.editor-styles-wrapper h5[data-type^="core/"],.editor-styles-wrapper h6[data-type^="core/"], .editor-styles-wrapper [data-type^="core/"] a:not([class*="button"])`
            ] = {
                color: `var(--pbg-global-color2)`,
            };

            styles[
                `.editor-styles-wrapper .wp-block-button > div, .editor-styles-wrapper .wp-block-button > .wp-block-button__link`
            ] = {
                color: `var(--pbg-global-color5)`,
                "background-color": `var(--pbg-global-color1)`,
                "border-color": `var(--pbg-global-color4)`,
            };

            styles[
                `.editor-styles-wrapper [data-type^="core/"] a:not([class*="button"]):hover`
            ] = {
                color: `var(--pbg-global-color1)`,
            };
        }

        css += generateCss(styles);
    }
    // Block Spacing
    styles[
        "body .entry-content > * + *, .edit-post-visual-editor .editor-styles-wrapper .edit-post-visual-editor__post-title-wrapper > * + *:not(p), .edit-post-visual-editor .editor-styles-wrapper .block-editor-block-list__layout.is-root-container > * + *:not(p), .editor-styles-wrapper > .block-editor-block-list__layout.is-root-container > .wp-block + .wp-block:not(p), .editor-styles-wrapper > .block-editor-block-list__layout.is-root-container > .wp-block + .wp-block:not(p)"
    ] = {
        "margin-block-start": `${layoutSettings?.block_spacing}px`,
        "margin-top": `${layoutSettings?.block_spacing}px`,
    };

    // Typography
    styles[
        `[class*="wp-block-premium"] h1[class*="premium"], [class*="wp-block-premium"] h1[class*="premium"] > span`
    ] = {
        "font-size": `${heading1?.fontSize?.[deviceType]}${heading1?.fontSize?.unit?.[deviceType]}`,
        "font-style": heading1?.fontStyle,
        "font-family":
            heading1?.fontFamily === "Default"
                ? undefined
                : heading1?.fontFamily,
        "font-weight":
            heading1?.fontWeight === "Default"
                ? undefined
                : heading1?.fontWeight,
        "letter-spacing": `${heading1?.letterSpacing?.[deviceType]}${heading1?.letterSpacing?.unit}`,
        "text-decoration": heading1?.textDecoration,
        "text-transform": heading1?.textTransform,
        "line-height": `${heading1?.lineHeight?.[deviceType]}${heading1?.lineHeight?.unit}`,
    };

    styles[
        `[class*="wp-block-premium"] h2[class*="premium"], [class*="wp-block-premium"] h2[class*="premium"] > span`
    ] = {
        "font-size": `${heading2?.fontSize?.[deviceType]}${heading2?.fontSize?.unit?.[deviceType]}`,
        "font-style": heading2?.fontStyle,
        "font-family":
            heading2?.fontFamily === "Default"
                ? undefined
                : heading2?.fontFamily,
        "font-weight":
            heading2?.fontWeight === "Default"
                ? undefined
                : heading2?.fontWeight,
        "letter-spacing": `${heading2?.letterSpacing?.[deviceType]}${heading2?.letterSpacing?.unit}`,
        "text-decoration": heading2?.textDecoration,
        "text-transform": heading2?.textTransform,
        "line-height": `${heading2?.lineHeight?.[deviceType]}${heading2?.lineHeight?.unit}`,
    };

    styles[
        `[class*="wp-block-premium"] h3[class*="premium"], [class*="wp-block-premium"] h3[class*="premium"] > span`
    ] = {
        "font-size": `${heading3?.fontSize?.[deviceType]}${heading3?.fontSize?.unit?.[deviceType]}`,
        "font-style": heading3?.fontStyle,
        "font-family":
            heading3?.fontFamily === "Default"
                ? undefined
                : heading3?.fontFamily,
        "font-weight":
            heading3?.fontWeight === "Default"
                ? undefined
                : heading3?.fontWeight,
        "letter-spacing": `${heading3?.letterSpacing?.[deviceType]}${heading3?.letterSpacing?.unit}`,
        "text-decoration": heading3?.textDecoration,
        "text-transform": heading3?.textTransform,
        "line-height": `${heading3?.lineHeight?.[deviceType]}${heading3?.lineHeight?.unit}`,
    };

    styles[
        `[class*="wp-block-premium"] h4[class*="premium"], [class*="wp-block-premium"] h4[class*="premium"] > span`
    ] = {
        "font-size": `${heading4?.fontSize?.[deviceType]}${heading4?.fontSize?.unit?.[deviceType]}`,
        "font-style": heading4?.fontStyle,
        "font-family":
            heading4?.fontFamily === "Default"
                ? undefined
                : heading4?.fontFamily,
        "font-weight":
            heading4?.fontWeight === "Default"
                ? undefined
                : heading4?.fontWeight,
        "letter-spacing": `${heading4?.letterSpacing?.[deviceType]}${heading4?.letterSpacing?.unit}`,
        "text-decoration": heading4?.textDecoration,
        "text-transform": heading4?.textTransform,
        "line-height": `${heading4?.lineHeight?.[deviceType]}${heading4?.lineHeight?.unit}`,
    };

    styles[
        `[class*="wp-block-premium"] h5[class*="premium"], [class*="wp-block-premium"] h5[class*="premium"] > span`
    ] = {
        "font-size": `${heading5?.fontSize?.[deviceType]}${heading5?.fontSize?.unit?.[deviceType]}`,
        "font-style": heading5?.fontStyle,
        "font-family":
            heading5?.fontFamily === "Default"
                ? undefined
                : heading5?.fontFamily,
        "font-weight":
            heading5?.fontWeight === "Default"
                ? undefined
                : heading5?.fontWeight,
        "letter-spacing": `${heading5?.letterSpacing?.[deviceType]}${heading5?.letterSpacing?.unit}`,
        "text-decoration": heading5?.textDecoration,
        "text-transform": heading5?.textTransform,
        "line-height": `${heading5?.lineHeight?.[deviceType]}${heading5?.lineHeight?.unit}`,
    };

    styles[
        `[class*="wp-block-premium"] h6[class*="premium"], [class*="wp-block-premium"] h6[class*="premium"] > span`
    ] = {
        "font-size": `${heading6?.fontSize?.[deviceType]}${heading6?.fontSize?.unit?.[deviceType]}`,
        "font-style": heading6?.fontStyle,
        "font-family":
            heading6?.fontFamily === "Default"
                ? undefined
                : heading6?.fontFamily,
        "font-weight":
            heading6?.fontWeight === "Default"
                ? undefined
                : heading6?.fontWeight,
        "letter-spacing": `${heading6?.letterSpacing?.[deviceType]}${heading6?.letterSpacing?.unit}`,
        "text-decoration": heading6?.textDecoration,
        "text-transform": heading6?.textTransform,
        "line-height": `${heading6?.lineHeight?.[deviceType]}${heading6?.lineHeight?.unit}`,
    };

    styles[
        `[class*="wp-block-premium"] .premium-button, [class*="wp-block-premium"] .premium-button a, [class*="wp-block-premium"] a:not(h1 > a):not(h2 > a):not(h3 > a):not(h4 > a):not(h5 > a):not(h6 > a)`
    ] = {
        "font-size": `${button?.fontSize?.[deviceType]}${button?.fontSize?.unit?.[deviceType]}`,
        "font-style": button?.fontStyle,
        "font-family":
            button?.fontFamily === "Default" ? undefined : button?.fontFamily,
        "font-weight":
            button?.fontWeight === "Default" ? undefined : button?.fontWeight,
        "letter-spacing": `${button?.letterSpacing?.[deviceType]}${button?.letterSpacing?.unit}`,
        "text-decoration": button?.textDecoration,
        "text-transform": button?.textTransform,
        "line-height": `${button?.lineHeight?.[deviceType]}${button?.lineHeight?.unit}`,
    };

    styles[
        `[class*="wp-block-premium"] p, [class*="wp-block-premium"] span:not(h1 span):not(h2 span):not(h3 span):not(h4 span):not(h5 span):not(h6 span):not(button > span):not(a > span), [class*="wp-block-premium"] label, [class*="wp-block-premium"] li, [class*="wp-block-premium"] .premium-form-input-label`
    ] = {
        "font-size": `${paragraph?.fontSize?.[deviceType]}${paragraph?.fontSize?.unit?.[deviceType]}`,
        "font-style": paragraph?.fontStyle,
        "font-family":
            paragraph?.fontFamily === "Default"
                ? undefined
                : paragraph?.fontFamily,
        "font-weight":
            paragraph?.fontWeight === "Default"
                ? undefined
                : paragraph?.fontWeight,
        "letter-spacing": `${paragraph?.letterSpacing?.[deviceType]}${paragraph?.letterSpacing?.unit}`,
        "text-decoration": paragraph?.textDecoration,
        "text-transform": paragraph?.textTransform,
        "line-height": `${paragraph?.lineHeight?.[deviceType]}${paragraph?.lineHeight?.unit}`,
    };

    // Core Blocks Styles
    if (applyTypographyToDefault) {
        styles[
            '.editor-styles-wrapper .block-editor-block-list__block[data-type^="core"] > h1, .editor-styles-wrapper h1.block-editor-block-list__block[data-type^="core"]'
        ] = {
            "font-size": `${heading1?.fontSize?.[deviceType]}${heading1?.fontSize?.unit?.[deviceType]}`,
            "font-style": heading1?.fontStyle,
            "font-family":
                heading1?.fontFamily === "Default"
                    ? undefined
                    : heading1?.fontFamily,
            "font-weight":
                heading1?.fontWeight === "Default"
                    ? undefined
                    : heading1?.fontWeight,
            "letter-spacing": `${heading1?.letterSpacing?.[deviceType]}${heading1?.letterSpacing?.unit}`,
            "text-decoration": heading1?.textDecoration,
            "text-transform": heading1?.textTransform,
            "line-height": `${heading1?.lineHeight?.[deviceType]}${heading1?.lineHeight?.unit}`,
        };

        styles[
            '.editor-styles-wrapper .block-editor-block-list__block[data-type^="core"] > h2, .editor-styles-wrapper h2.block-editor-block-list__block[data-type^="core"]'
        ] = {
            "font-size": `${heading2?.fontSize?.[deviceType]}${heading2?.fontSize?.unit?.[deviceType]}`,
            "font-style": heading2?.fontStyle,
            "font-family":
                heading2?.fontFamily === "Default"
                    ? undefined
                    : heading2?.fontFamily,
            "font-weight":
                heading2?.fontWeight === "Default"
                    ? undefined
                    : heading2?.fontWeight,
            "letter-spacing": `${heading2?.letterSpacing?.[deviceType]}${heading2?.letterSpacing?.unit}`,
            "text-decoration": heading2?.textDecoration,
            "text-transform": heading2?.textTransform,
            "line-height": `${heading2?.lineHeight?.[deviceType]}${heading2?.lineHeight?.unit}`,
        };

        styles[
            '.editor-styles-wrapper .block-editor-block-list__block[data-type^="core"] > h3, .editor-styles-wrapper h3.block-editor-block-list__block[data-type^="core"]'
        ] = {
            "font-size": `${heading3?.fontSize?.[deviceType]}${heading3?.fontSize?.unit?.[deviceType]}`,
            "font-style": heading3?.fontStyle,
            "font-family":
                heading3?.fontFamily === "Default"
                    ? undefined
                    : heading3?.fontFamily,
            "font-weight":
                heading3?.fontWeight === "Default"
                    ? undefined
                    : heading3?.fontWeight,
            "letter-spacing": `${heading3?.letterSpacing?.[deviceType]}${heading3?.letterSpacing?.unit}`,
            "text-decoration": heading3?.textDecoration,
            "text-transform": heading3?.textTransform,
            "line-height": `${heading3?.lineHeight?.[deviceType]}${heading3?.lineHeight?.unit}`,
        };

        styles[
            '.editor-styles-wrapper .block-editor-block-list__block[data-type^="core"] > h4, .editor-styles-wrapper h4.block-editor-block-list__block[data-type^="core"]'
        ] = {
            "font-size": `${heading4?.fontSize?.[deviceType]}${heading4?.fontSize?.unit?.[deviceType]}`,
            "font-style": heading4?.fontStyle,
            "font-family":
                heading4?.fontFamily === "Default"
                    ? undefined
                    : heading4?.fontFamily,
            "font-weight":
                heading4?.fontWeight === "Default"
                    ? undefined
                    : heading4?.fontWeight,
            "letter-spacing": `${heading4?.letterSpacing?.[deviceType]}${heading4?.letterSpacing?.unit}`,
            "text-decoration": heading4?.textDecoration,
            "text-transform": heading4?.textTransform,
            "line-height": `${heading4?.lineHeight?.[deviceType]}${heading4?.lineHeight?.unit}`,
        };

        styles[
            '.editor-styles-wrapper .block-editor-block-list__block[data-type^="core"] > h5, .editor-styles-wrapper h5.block-editor-block-list__block[data-type^="core"]'
        ] = {
            "font-size": `${heading5?.fontSize?.[deviceType]}${heading5?.fontSize?.unit?.[deviceType]}`,
            "font-style": heading5?.fontStyle,
            "font-family":
                heading5?.fontFamily === "Default"
                    ? undefined
                    : heading5?.fontFamily,
            "font-weight":
                heading5?.fontWeight === "Default"
                    ? undefined
                    : heading5?.fontWeight,
            "letter-spacing": `${heading5?.letterSpacing?.[deviceType]}${heading5?.letterSpacing?.unit}`,
            "text-decoration": heading5?.textDecoration,
            "text-transform": heading5?.textTransform,
            "line-height": `${heading5?.lineHeight?.[deviceType]}${heading5?.lineHeight?.unit}`,
        };

        styles[
            '.editor-styles-wrapper .block-editor-block-list__block[data-type^="core"] > h6, .editor-styles-wrapper h6.block-editor-block-list__block[data-type^="core"]'
        ] = {
            "font-size": `${heading6?.fontSize?.[deviceType]}${heading6?.fontSize?.unit?.[deviceType]}`,
            "font-style": heading6?.fontStyle,
            "font-family":
                heading6?.fontFamily === "Default"
                    ? undefined
                    : heading6?.fontFamily,
            "font-weight":
                heading6?.fontWeight === "Default"
                    ? undefined
                    : heading6?.fontWeight,
            "letter-spacing": `${heading6?.letterSpacing?.[deviceType]}${heading6?.letterSpacing?.unit}`,
            "text-decoration": heading6?.textDecoration,
            "text-transform": heading6?.textTransform,
            "line-height": `${heading6?.lineHeight?.[deviceType]}${heading6?.lineHeight?.unit}`,
        };

        styles[
            ".editor-styles-wrapper .wp-block-button > div, .editor-styles-wrapper .wp-block-button > .wp-block-button__link"
        ] = {
            "font-size": `${button?.fontSize?.[deviceType]}${button?.fontSize?.unit?.[deviceType]}`,
            "font-style": button?.fontStyle,
            "font-family":
                button?.fontFamily === "Default"
                    ? undefined
                    : button?.fontFamily,
            "font-weight":
                button?.fontWeight === "Default"
                    ? undefined
                    : button?.fontWeight,
            "letter-spacing": `${button?.letterSpacing?.[deviceType]}${button?.letterSpacing?.unit}`,
            "text-decoration": button?.textDecoration,
            "text-transform": button?.textTransform,
            "line-height": `${button?.lineHeight?.[deviceType]}${button?.lineHeight?.unit}`,
        };

        styles[
            `.editor-styles-wrapper .block-editor-block-list__block.wp-block[data-type^="core"] > p, .editor-styles-wrapper p.block-editor-block-list__block.wp-block[data-type^="core"], .editor-styles-wrapper .block-editor-block-list__block.wp-block[data-type^="core"] > span, .editor-styles-wrapper span.block-editor-block-list__block.wp-block[data-type^="core"], .editor-styles-wrapper .block-editor-block-list__block.wp-block[data-type^="core"] > li.block-editor-block-list__block.wp-block[data-type^="core"], .editor-styles-wrapper li.block-editor-block-list__block.wp-block[data-type^="core"]`
        ] = {
            "font-size": `${paragraph?.fontSize?.[deviceType]}${paragraph?.fontSize?.unit?.[deviceType]}`,
            "font-style": paragraph?.fontStyle,
            "font-family":
                paragraph?.fontFamily === "Default"
                    ? undefined
                    : paragraph?.fontFamily,
            "font-weight":
                paragraph?.fontWeight === "Default"
                    ? undefined
                    : paragraph?.fontWeight,
            "letter-spacing": `${paragraph?.letterSpacing?.[deviceType]}${paragraph?.letterSpacing?.unit}`,
            "text-decoration": paragraph?.textDecoration,
            "text-transform": paragraph?.textTransform,
            "line-height": `${paragraph?.lineHeight?.[deviceType]}${paragraph?.lineHeight?.unit}`,
        };
    }

    css += generateCss(styles);
    return css;
};

const loadFonts = (globalTypography, editorDom = "") => {
    if (globalTypography && Object.keys(globalTypography).length) {
        Object.values(globalTypography).map((value) => {
            if (value?.fontFamily && value?.fontFamily !== "Default") {
                WebFont.load({
                    google: {
                        families: [
                            `${value?.fontFamily}:900,700,600,500,400,300,200,100,100italic,200italic,300italic,400italic,500italic,600italic,700italic,800italic,900italic`,
                        ],
                    },
                    context: editorDom || "",
                });
            }
        });
    }
};

const PremiumSidebar = () => {
    return (
        <SettingsProvider>
            <GlobalStylesUI />
        </SettingsProvider>
    );
};

const PluginSidebarEditSite = () => {
    return (
        <Fragment>
            <EditSitePluginSidebarMoreMenuItem
                target="premium-sidebar"
                icon={<SidebarIconItem />}
            >
                {__("Premium Blocks")}
            </EditSitePluginSidebarMoreMenuItem>
            <EditSitePluginSidebar
                name="premium-sidebar"
                icon={<SidebarIcon />}
                title={__("Premium Blocks", "premium-blocks-for-gutenberg")}
            >
                <PremiumSidebar />
            </EditSitePluginSidebar>
        </Fragment>
    );
};

const defaultGlobalColors = [];
const defaultGlobalTypography = [];
const defaultLayoutSettings = {};

// Global settings are saved through the core settings route, which requires manage_options.
// Other users can not read the site entity, their preview uses a read only copy.
const canManageGlobalSettings = !!pbgGlobalSettings?.canManage;
const readOnlyGlobalSettings = pbgGlobalSettings?.settings || {};

const PremiumGlobalStyles = () => {
    const deviceType = getPreviewDeviceType();

    const {
        globalColors,
        colorPalette,
        globalTypography,
        applyColorsToDefault,
        applyTypographyToDefault,
        layoutSettings,
    } = useSelect((select) => {
        const { getEditedEntityRecord } = select(coreStore);
        const siteSettings = canManageGlobalSettings
            ? getEditedEntityRecord("root", "site")
            : readOnlyGlobalSettings;
        const pbgGlobalColors =
            siteSettings?.pbg_global_colors || defaultGlobalColors;
        const pbgDefaultPalette =
            siteSettings?.pbg_global_color_palette || "theme";
        const globalTypography =
            siteSettings?.pbg_global_typography || defaultGlobalTypography;
        const applyColorsToDefault =
            siteSettings?.pbg_global_colors_to_default || false;
        const applyTypographyToDefault =
            siteSettings?.pbg_global_typography_to_default || false;
        const pbgLayoutSettings =
            siteSettings?.pbg_global_layout || defaultLayoutSettings;

        return {
            globalColors: pbgGlobalColors,
            colorPalette: pbgDefaultPalette,
            globalTypography: globalTypography,
            applyColorsToDefault,
            applyTypographyToDefault,
            layoutSettings: pbgLayoutSettings,
        };
    }, []);

    useEffect(() => {
        const loadStyleSheet = (editorDom) => {
            const css = loadGlobalStyles({
                globalColors,
                colorPalette,
                globalTypography,
                deviceType,
                applyColorsToDefault,
                applyTypographyToDefault,
                layoutSettings,
            });
            const styleSheet = editorDom.querySelector(
                "#premium-style-preview-css"
            );

            if (styleSheet) {
                if (styleSheet.styleSheet) {
                    styleSheet.styleSheet.cssText = css;
                } else {
                    styleSheet.innerHTML = css;
                }
            } else {
                const style = document.createElement("style");
                style.setAttribute("id", "premium-style-preview-css");
                editorDom.appendChild(style);
                style.type = "text/css";
                if (style.styleSheet) {
                    style.styleSheet.cssText = css;
                } else {
                    style.appendChild(document.createTextNode(css));
                }
            }
        };
        const postEditorDom = document.querySelector(`.editor-styles-wrapper`);
        if (postEditorDom) {
            loadFonts(globalTypography);
            loadStyleSheet(postEditorDom);
            return;
        }

        let interval = null;
        let siteEditorDom = document.querySelector(
            `iframe[name="editor-canvas"]`
        );

        interval = setInterval(() => {
            siteEditorDom = document.querySelector(
                `iframe[name="editor-canvas"]`
            );
            if (siteEditorDom) {
                const editorBody = siteEditorDom.contentDocument.body;
                if (editorBody && editorBody?.childNodes?.length !== 0) {
                    clearInterval(interval);
                    const rootConatiner = editorBody.querySelector(
                        ".block-editor-block-list__layout.is-root-container"
                    );
                    if (rootConatiner) {
                        loadFonts(
                            globalTypography,
                            siteEditorDom.contentWindow
                        );
                        loadStyleSheet(rootConatiner);
                    }
                }
            }
        }, 200);

        return () => {
            clearInterval(interval);
        };
    }, [
        globalColors,
        colorPalette,
        globalTypography,
        deviceType,
        applyColorsToDefault,
        applyTypographyToDefault,
        layoutSettings,
    ]);

    return null;
};

if (
    pbgGlobalSettings.apiData?.["enable-site-editor-sidebar"] &&
    pbgGlobalSettings.isBlockTheme
) {
    if (canManageGlobalSettings) {
        registerPlugin("plugin-premium-blocks-edit-site", {
            render: PluginSidebarEditSite,
        });
    }
    registerPlugin("plugin-premium-blocks-edit-site-styles", {
        render: PremiumGlobalStyles,
    });
}
