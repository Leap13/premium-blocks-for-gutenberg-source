/**
 * External dependencies
 */
import parse, { domToReact } from "html-react-parser";
import isEqual from "lodash/isEqual";

/**
 * WordPress dependencies
 */
import { addFilter } from "@wordpress/hooks";
import { Icon } from "@wordpress/components";

/**
 * Internal dependencies
 */
import { getFontFamily } from "./typography/util";

export const gradientBackground = (value, deviceType) => {
    if (!value) return;

    const {
        backgroundType,
        backgroundColor,
        backgroundRepeat,
        backgroundPosition,
        fixed,
        backgroundSize,
        gradientColorTwo,
        gradientPosition,
        gradientType,
        gradientLocationOne,
        gradientLocationTwo,
        gradientAngle,
        backgroundImageURL,
    } = value;

    let btnGrad, btnGrad2, btnbg;

    if (!backgroundType) return;

    if (backgroundType === "gradient") {
        // Use background color only if it's set, otherwise make it fully transparent
        btnGrad =
            backgroundColor && backgroundColor !== "transparent"
                ? backgroundColor
                : "rgba(0,0,0,0)";
        btnGrad2 =
            gradientColorTwo && gradientColorTwo !== ""
                ? gradientColorTwo
                : "#777";

        if (gradientType === "radial") {
            btnbg = `radial-gradient(at ${gradientPosition}, ${btnGrad} ${gradientLocationOne}%, ${btnGrad2} ${gradientLocationTwo}%)`;
        } else {
            btnbg = `linear-gradient(${gradientAngle}deg, ${btnGrad} ${gradientLocationOne}%, ${btnGrad2} ${gradientLocationTwo}%)`;
        }
    } else if (backgroundType === "transparent") {
        btnbg = ""; // No background image or color
    } else {
        btnbg = backgroundImageURL ? `url('${backgroundImageURL}')` : "";
    }

    return {
        backgroundColor:
            backgroundType === "transparent"
                ? "transparent"
                : backgroundType === "gradient"
                    ? ""
                    : backgroundColor, // Ensure transparency when needed
        backgroundImage: btnbg, // Prevent background image on transparent type
        backgroundRepeat: handleResponsiveSingleValue(
            deviceType,
            backgroundRepeat,
        ),
        backgroundPosition: handleResponsiveSingleValue(
            deviceType,
            backgroundPosition,
        ),
        backgroundSize: handleResponsiveSingleValue(deviceType, backgroundSize),
        backgroundAttachment: fixed ? "fixed" : "unset",
    };
};

export const borderCss = (value, device) => {
    return {
        borderStyle: value?.borderType,
        borderWidth: handleResponsiveMultiValue(device, value?.borderWidth),
        borderColor: value?.borderColor,
        borderRadius: handleResponsiveMultiValue(device, value?.borderRadius),
    };
};

const parseStyleString = (styleStr) => {
    if (!styleStr) return {};

    return styleStr
        .split(";")
        .filter((rule) => rule.trim())
        .reduce((acc, rule) => {
            const [property, value] = rule.split(":").map((s) => s.trim());
            if (property && value) {
                // Convert kebab-case to camelCase
                const camelProperty = property.replace(
                    /-([a-z])/g,
                    (match, letter) => letter.toUpperCase(),
                );
                acc[camelProperty] = value;
            }
            return acc;
        }, {});
};

// Helper function to convert SVG attributes to React props
const convertAttributesToReactProps = (attribs) => {
    if (!attribs) return {};

    const reactProps = {};

    Object.entries(attribs).forEach(([key, value]) => {
        // Convert common SVG attributes to React camelCase
        const reactKey = key
            .replace(/^aria-/, "aria-") // Keep aria- attributes as-is
            .replace(/^data-/, "data-") // Keep data- attributes as-is
            .replace(/-([a-z])/g, (match, letter) => letter.toUpperCase()) // Convert kebab-case to camelCase
            .replace(/^class$/, "className"); // Convert class to className

        reactProps[reactKey] = value;
    });

    return reactProps;
};

export const parseIcon = (icon) => {
    // Clean up the icon string and remove any parser placeholders
    const newIcon = icon
        .trim()
        .replace(/__HTML_DOM_PARSER_CARRIAGE_RETURN_PLACEHOLDER_\d+__/g, "")
        .replace(/\s+/g, " "); // Normalize whitespace

    const parseOptions = {
        trim: true,
        replace: ({ attribs, children, name, parent, type }) => {
            if (type !== "tag" || (!parent && name !== "svg") || !name) {
                return null;
            }

            // Handle style attribute separately and convert other attributes
            const { style, ...otherAttribs } = attribs || {};
            const styleObj = parseStyleString(style);
            const reactProps = convertAttributesToReactProps(otherAttribs);

            // Special handling for SVG root element to fix sizing issues
            if (name === "svg") {
                const { width, height, className, ariaHidden, ...svgAttribs } =
                    reactProps;

                // Build final props for SVG
                const finalProps = {
                    ...svgAttribs,
                    ...(className && { className }),
                    ...(ariaHidden !== undefined && {
                        "aria-hidden": ariaHidden,
                    }),
                };

                const Tag = name;
                return (
                    <Tag
                        {...finalProps}
                        style={styleObj}
                        width="24"
                        height="24"
                    >
                        {domToReact(children, parseOptions)}
                    </Tag>
                );
            }

            // Hyphens or colons in attribute names are lost in the default
            // process of html-react-parser. Spreading the reactProps object as
            // props ensures proper React attribute naming. Style is handled separately.
            const Tag = name;
            return (
                <Tag {...reactProps} style={styleObj}>
                    {domToReact(children, parseOptions)}
                </Tag>
            );
        },
    };
    return parse(newIcon, parseOptions);
};

export const paddingCss = (value, device) => {
    return {
        padding: handleResponsiveMultiValue(device, value),
    };
};
export const marginCss = (value, device) => {
    return {
        margin: handleResponsiveMultiValue(device, value),
    };
};

export const generateBlockId = (clientId) => {
    return clientId.split("-")[4];
};

export const generateCss = (styles) => {
    let styleCss = "";
    for (const selector in styles) {
        const selectorStyles = styles[selector];
        const filteredStyles = Object.keys(selectorStyles)
            .map((property) => {
                const value = selectorStyles[property];
                const valueWithoutUnits = value
                    ? value
                        .toString()
                        .replaceAll(/px|em|rem|!important|%/g, "")
                        .replaceAll(/\s/g, "")
                    : "";
                if (
                    value &&
                    !value.toString().includes("undefined") &&
                    valueWithoutUnits
                ) {
                    return `${property}: ${value};`;
                }
            })
            .filter((style) => !!style)
            .join("\n");
        styleCss += `${selector}{
                    ${filteredStyles}
                }\n`;
    }

    return styleCss;
};

export const filterJsCss = (styles) => {
    const asArray = Object.entries(styles);

    const filtered = asArray.filter(([property, value]) => {
        const valueWithoutUnits = value
            ? value
                .toString()
                .replaceAll(/px|em|rem|!important|%/g, "")
                .replaceAll(/\s/g, "")
            : "";

        return (
            value &&
            !value.toString().includes("undefined") &&
            valueWithoutUnits
        );
    });
    const filteredStyles = Object.fromEntries(filtered);

    return filteredStyles;
};

export const handleValue = (val, device = "") => {
    // Default to empty data
    let data = "";

    if (device) {
        // Check Desktop value first as fallback
        if (val && val.Desktop !== undefined && val.Desktop !== "") {
            data = `${val.Desktop}`;
        }

        // Override if the Tablet value is defined and the device is Tablet or Mobile
        if (
            val &&
            val.Tablet !== undefined &&
            val.Tablet !== "" &&
            (device === "Tablet" || device === "Mobile")
        ) {
            data = `${val.Tablet}`;
        }

        // Override if the Mobile value is defined and the device is Mobile
        if (
            val &&
            val.Mobile !== undefined &&
            val.Mobile !== "" &&
            device === "Mobile"
        ) {
            data = `${val.Mobile}`;
        }
    } else {
        if (val && val !== "") {
            data = `${val}`;
        }
    }

    return data;
};

export const handleResponsiveSingleValue = (device, val) => {
    // Default to empty data
    let data = "";

    // Check Desktop value first as fallback
    if (val && val.Desktop !== undefined && val.Desktop !== "") {
        data = `${val.Desktop}${val?.unit && val?.unit["Desktop"]
            ? val?.unit["Desktop"]
            : val.unit || ""
            }`;
    }

    // Override if the Tablet value is defined and the device is Tablet or Mobile
    if (
        val &&
        val.Tablet !== undefined &&
        val.Tablet !== "" &&
        (device === "Tablet" || device === "Mobile")
    ) {
        data = `${val.Tablet}${val?.unit && val?.unit["Tablet"]
            ? val?.unit["Tablet"]
            : val.unit || ""
            }`;
    }

    // Override if the Mobile value is defined and the device is Mobile
    if (
        val &&
        val.Mobile !== undefined &&
        val.Mobile !== "" &&
        device === "Mobile"
    ) {
        data = `${val.Mobile}${val?.unit && val?.unit["Mobile"]
            ? val?.unit["Mobile"]
            : val.unit || ""
            }`;
    }

    return data;
};

export const handleResponsiveMultiValue = (device, val, singleSide = "") => {
    let data = "";

    const buildCssValue = (values, unit) => {
        const { top, right, bottom, left } = values;

        // If singleSide string is provided, only include specified side
        if (singleSide && typeof singleSide === "string") {
            const value = values[singleSide] ? values[singleSide] : "0";
            return `${value}${unit}`;
        }

        // Default behavior: include all sides (top right bottom left)
        return `${top ? top : "0"}${unit} ${right ? right : "0"}${unit} ${bottom ? bottom : "0"
            }${unit} ${left ? left : "0"}${unit}`;
    };

    if (device) {
        if (
            val &&
            val.Desktop !== undefined &&
            Object.values(val.Desktop).some((x) => x !== "")
        ) {
            const unit =
                typeof val.unit === "object"
                    ? val.unit["Desktop"]
                    : val.unit || "px";

            data = buildCssValue(val["Desktop"], unit);
        }
        if (
            val &&
            val.Tablet !== undefined &&
            Object.values(val.Tablet).some((x) => x !== "") &&
            (device === "Tablet" || device === "Mobile")
        ) {
            const unit =
                typeof val.unit === "object"
                    ? val.unit["Tablet"]
                    : val.unit || "px";

            data = buildCssValue(val["Tablet"], unit);
        }
        if (
            val &&
            val.Mobile !== undefined &&
            Object.values(val.Mobile).some((x) => x !== "") &&
            device === "Mobile"
        ) {
            const unit =
                typeof val.unit === "object"
                    ? val.unit["Mobile"]
                    : val.unit || "px";

            data = buildCssValue(val["Mobile"], unit);
        }
    } else {
        if (
            val &&
            Object.entries(val).length > 2 &&
            Object.entries(val).some(
                ([k, x]) => k !== "unit" && k !== "link" && x !== "",
            )
        ) {
            const unit = val.unit || "px";

            data = buildCssValue(val, unit);
        }
    }

    return data;
};

export const videoBackground = (
    backgroundType,
    videoSource,
    videoURL,
    bgExternalVideo,
) => {
    if (backgroundType == "video") {
        if (videoSource == "local") {
            if (videoURL) {
                return (
                    <div className="premium-blocks-video-bg-wrap">
                        <video
                            className="premium-blocks-video-bg"
                            autoPlay
                            muted
                            loop
                        >
                            <source src={videoURL} />
                        </video>
                    </div>
                );
            }
        }
        if (videoSource == "external") {
            if (bgExternalVideo) {
                let video = bgExternalVideo,
                    src = "";
                if (video.match("youtube|youtu.be")) {
                    let id = 0;
                    if (video.match("embed") && video.split(/embed\//)[1]) {
                        id = video.split(/embed\//)[1].split('"')[0];
                    } else if (video.split(/v\/|v=|youtu\.be\//)[1]) {
                        id = video
                            .split(/v\/|v=|youtu\.be\//)[1]
                            .split(/[?&]/)[0];
                    }
                    src =
                        "//www.youtube.com/embed/" +
                        id +
                        "?playlist=" +
                        id +
                        "&iv_load_policy=3&enablejsapi=1&disablekb=1&autoplay=1&mute=1&controls=0&showinfo=0&rel=0&loop=1&wmode=transparent&widgetid=1";
                } else if (video.match("vimeo.com")) {
                    let id = video
                        .split(/video\/|https:\/\/vimeo\.com\//)[1]
                        .split(/[?&]/)[0];
                    src =
                        "//player.vimeo.com/video/" +
                        id +
                        "?autoplay=1&loop=1&title=0&byline=0&portrait=0";
                }
                return (
                    <div className="premium-blocks-video-bg-wrap">
                        <iframe
                            src={src}
                            frameBorder="0"
                            allowFullScreen
                        ></iframe>
                    </div>
                );
            }
        }
    }
};

export const animationAttr = (data) => {
    if (
        typeof data !== "undefined" &&
        typeof data.name !== "undefined" &&
        data.openAnimation
    ) {
        return { "data-premiumanimation": JSON.stringify(data) };
    } else {
        return {};
    }
};
export const gradientValue = (value) => {
    const {
        backgroundType,
        backgroundColor,
        gradientColorTwo,
        gradientPosition,
        gradientType,
        gradientLocationOne,
        gradientLocationTwo,
        gradientAngle,
        backgroundImageURL,
    } = value;

    let btnGrad, btnGrad2, btnbg;
    if (undefined !== backgroundType && "gradient" === backgroundType) {
        btnGrad =
            "transparent" === backgroundColor || undefined === backgroundColor
                ? "rgba(255,255,255,0)"
                : backgroundColor;
        btnGrad2 =
            undefined !== gradientColorTwo &&
                undefined !== gradientColorTwo &&
                "" !== gradientColorTwo
                ? gradientColorTwo
                : "#777";
        if ("radial" === gradientType) {
            btnbg = `radial-gradient(at ${gradientPosition}, ${btnGrad} ${gradientLocationOne}%, ${btnGrad2} ${gradientLocationTwo}%)`;
        } else if ("radial" !== gradientType) {
            btnbg = `linear-gradient(${gradientAngle}deg, ${btnGrad} ${gradientLocationOne}%, ${btnGrad2} ${gradientLocationTwo}%)`;
        }
    } else {
        btnbg = backgroundImageURL ? `url('${backgroundImageURL}')` : "none";
    }
    return btnbg;
};

export const getBorderCss = (value, deviceType, isInline = false) => {
    if (isInline) {
        return {
            borderStyle: value?.borderType,
            borderColor: value?.borderColor,
            borderWidth: `${handleResponsiveMultiValue(
                deviceType,
                value?.borderWidth,
            )}`,
            borderRadius: `${handleResponsiveMultiValue(
                deviceType,
                value?.borderRadius,
            )}`,
        };
    }

    return {
        "border-style": value?.borderType,
        "border-color": value?.borderColor,
        "border-width": `${handleResponsiveMultiValue(
            deviceType,
            value?.borderWidth,
        )}`,
        "border-radius": `${handleResponsiveMultiValue(
            deviceType,
            value?.borderRadius,
        )}`,
    };
};

export const getPaddingCss = (value, deviceType, postfix = "") => {
    const paddingValue = handleResponsiveMultiValue(deviceType, value);
    /**
     * Needed for handling the conflict between block's padding and advanced tab padding.
     * for example style={...props.style, ...getPaddingCss(padding, deviceType)}
     */
    if (!paddingValue) {
        return {};
    }

    return {
        padding: `${paddingValue} ${postfix}`,
    };
};

export const getMarginCss = (value, deviceType, postfix = "") => {
    const marginValue = handleResponsiveMultiValue(deviceType, value);
    /**
     * Needed for handling the conflict between block's padding and advanced tab padding.
     * for example style={...props.style, ...getMarginCss(margin, deviceType)}
     */
    if (!marginValue) {
        return {};
    }

    return {
        margin: `${marginValue} ${postfix}`,
    };
};

export const getBackgroundCss = (value, deviceType, additionalWord = "") => {
    if (!value) return;

    const {
        backgroundType,
        backgroundColor,
        backgroundRepeat,
        backgroundPosition,
        fixed,
        backgroundSize,
        gradientColorTwo,
        gradientPosition,
        gradientType,
        gradientLocationOne,
        gradientLocationTwo,
        gradientAngle,
        backgroundImageURL,
    } = value;

    let btnGrad,
        btnGrad2,
        btnbg = "";

    if (backgroundType === "gradient") {
        btnGrad =
            backgroundColor && backgroundColor !== "transparent"
                ? backgroundColor
                : "rgba(255,255,255,0)";
        btnGrad2 =
            gradientColorTwo && gradientColorTwo !== ""
                ? gradientColorTwo
                : "#777";

        btnbg =
            gradientType === "radial"
                ? `radial-gradient(at ${gradientPosition}, ${btnGrad} ${gradientLocationOne}%, ${btnGrad2} ${gradientLocationTwo}%)`
                : `linear-gradient(${gradientAngle}deg, ${btnGrad} ${gradientLocationOne}%, ${btnGrad2} ${gradientLocationTwo}%)`;
    } else if (backgroundType === "transparent") {
        btnbg = ""; // No background image or color
    } else {
        btnbg = backgroundImageURL ? `url('${backgroundImageURL}')` : "";
    }

    if (!backgroundType) {
        return;
    }
    return {
        "background-color":
            backgroundType === "transparent"
                ? `transparent ${additionalWord}`
                : backgroundType === "gradient"
                    ? ""
                    : `${backgroundColor} ${additionalWord}`,
        "background-image": `${btnbg}${additionalWord}`,
        "background-repeat": `${handleResponsiveSingleValue(
            deviceType,
            backgroundRepeat,
        )}${additionalWord}`,
        "background-position": `${handleResponsiveSingleValue(
            deviceType,
            backgroundPosition,
        )}${additionalWord}`,
        "background-size": `${handleResponsiveSingleValue(
            deviceType,
            backgroundSize,
        )}${additionalWord}`,
        "background-attachment": `${fixed ? "fixed" : "unset"
            }${additionalWord}`,
    };
};

export const createElementFromHTMLString = (
    htmlString,
    contentRef,
    name,
    blockId,
) => {
    if (contentRef && contentRef.current) {
        let container = contentRef.current.querySelector(
            `#premium-${name}-svg-${blockId}`,
        );
        if (container) {
            container.innerHTML = htmlString ?? "";
            return container.firstElementChild;
        }
    }
};

export const addSVGAttributes = (
    svgHTML,
    contentRef,
    name,
    blockId,
    attributesToAdd = {},
    attributesToRemove = [],
) => {
    const svgNode = createElementFromHTMLString(
        svgHTML,
        contentRef,
        name,
        blockId,
    );
    if (!svgNode) {
        return "";
    }

    Object.keys(attributesToAdd).forEach((key) => {
        svgNode.setAttribute(key, attributesToAdd[key]);
    });

    attributesToRemove.forEach((key) => {
        svgNode.removeAttribute(key);
    });
    return svgNode.outerHTML;
};

export const isPremiumBlock = (blockName) => {
    return blockName.startsWith("premium/");
};

const addVariationIdAttribute = (settings, name) => {
    if (!isPremiumBlock(name)) {
        return settings;
    }
    if (typeof settings.attributes !== "undefined") {
        settings.attributes = Object.assign(settings.attributes, {
            vUniqueId: {
                type: "string",
                default: "",
            },
        });
    }
    return settings;
};

addFilter(
    "blocks.registerBlockType",
    "pbg/variation-id-attribute",
    addVariationIdAttribute,
);

export const getBlockId = (blockName, attributes) => {
    let uniqueId = "";
    switch (blockName) {
        case "premium/container":
            if (attributes.block_id && attributes.block_id !== "") {
                uniqueId = `premium-container-${attributes.block_id}`;
            }
            break;
        default:
            uniqueId = attributes.blockId || "";
            break;
    }

    return uniqueId;
};

export const generateRandomIdForInput = () => {
    // Id from 8 numbers and letters.
    const id = Math.random().toString(36).substring(2, 10);
    return id;
};

export const filterEmptyAttributes = (attribute) => {
    // Quick return for empty values
    if (attribute === null || attribute === "") return undefined;
    if (typeof attribute !== "object") return attribute;

    // Handle arrays
    if (Array.isArray(attribute)) {
        // Avoid unnecessary work on empty arrays
        if (attribute.length === 0) return undefined;

        const filteredArray = [];

        // Process each array element recursively
        for (const item of attribute) {
            if (item !== undefined && item !== null && item !== "") {
                const processedItem = filterEmptyAttributes(item);
                if (processedItem !== undefined) {
                    filteredArray.push(processedItem);
                }
            }
        }

        // Return undefined if array is empty after filtering
        return filteredArray.length === 0 ? undefined : filteredArray;
    }

    // Avoid unnecessary work on empty objects
    if (Object.keys(attribute).length === 0) return undefined;

    const filtered = {};
    let hasAddedProperties = false;

    // Iterate over object fields to filter out empty values
    for (const [key, value] of Object.entries(attribute)) {
        if (value !== undefined && value !== null && value !== "") {
            const processedValue = filterEmptyAttributes(value);
            if (processedValue !== undefined) {
                filtered[key] = processedValue;
                hasAddedProperties = true;
            }
        }
    }

    if (!hasAddedProperties) return undefined;

    // Remove unused responsive values of unit object according to responsive values in the top level.
    if (filtered.unit && typeof filtered.unit === "object") {
        if (Object.entries(filtered.unit).length === 0) {
            delete filtered.unit;
        } else {
            const unitEntries = Object.entries(filtered.unit).filter(
                ([key]) => filtered[key] !== undefined,
            );

            if (unitEntries.length === 0) {
                delete filtered.unit;
            } else {
                filtered.unit = Object.fromEntries(unitEntries);
            }
        }
    }

    // return undefined if object is empty
    const keys = Object.keys(filtered);
    if (keys.length === 0) return undefined;

    // return undefined if object with only special keys
    const hasOnlySpecialKeys = keys.every(
        (key) => key === "unit" || key === "link",
    );
    if (hasOnlySpecialKeys && keys.length <= 2) return undefined;

    return filtered;
};

// New Typography Function
export const getTypoCss = (value, deviceType, isInline = false) => {
    if (isInline) {
        return {
            fontSize: `${handleResponsiveSingleValue(
                deviceType,
                value?.["fontSize"],
            )}`,
            fontStyle: value?.fontStyle,
            fontFamily:
                value?.fontFamily !== "Default" &&
                    value?.fontFamily !== undefined
                    ? getFontFamily(value?.fontFamily)
                    : "",
            fontWeight:
                value?.fontWeight !== "Default" ? value?.fontWeight : "",
            letterSpacing: `${handleResponsiveSingleValue(
                deviceType,
                value?.letterSpacing,
            )}`,
            lineHeight: `${handleResponsiveSingleValue(
                deviceType,
                value?.lineHeight,
            )}`,
            textDecoration: value?.textDecoration,
            textTransform: value?.textTransform,
        };
    }

    return {
        "font-size": `${handleResponsiveSingleValue(
            deviceType,
            value?.["fontSize"],
        )}`,
        "font-style": value?.fontStyle,
        "font-family":
            value?.fontFamily !== "Default" && value?.fontFamily !== undefined
                ? getFontFamily(value?.fontFamily)
                : "",
        "font-weight": value?.fontWeight !== "Default" ? value?.fontWeight : "",

        "letter-spacing": `${handleResponsiveSingleValue(
            deviceType,
            value?.letterSpacing,
        )}`,
        "line-height": `${handleResponsiveSingleValue(
            deviceType,
            value?.lineHeight,
        )}`,
        "text-decoration": value?.textDecoration,
        "text-transform": value?.textTransform,
    };
};

export const getShadowCss = (shadow, shadowType = "", isInline = false) => {
    if (!shadow || shadow?.color === "transparent" || shadow?.color === "") {
        return;
    }

    if (isInline) {
        if (shadowType === "box-shadow") {
            return {
                boxShadow: `${shadow.horizontal}px ${shadow.vertical}px ${shadow.blur
                    }px ${shadow.color} ${shadow.position ?? ""}`,
            };
        } else if (shadowType === "text-shadow") {
            return {
                textShadow: `${shadow.horizontal}px ${shadow.vertical}px ${shadow.blur}px ${shadow.color}`,
            };
        } else {
            return `${shadow.horizontal}px ${shadow.vertical}px ${shadow.blur
                }px ${shadow.color} ${shadow.position ?? ""}`;
        }
    }

    if (shadowType === "box-shadow") {
        return {
            "box-shadow": `${shadow.horizontal}px ${shadow.vertical}px ${shadow.blur
                }px ${shadow.color} ${shadow.position ?? ""}`,
        };
    } else if (shadowType === "text-shadow") {
        return {
            "text-shadow": `${shadow.horizontal}px ${shadow.vertical}px ${shadow.blur}px ${shadow.color}`,
        };
    } else {
        return `${shadow.horizontal}px ${shadow.vertical}px ${shadow.blur}px ${shadow.color
            } ${shadow.position ?? ""}`;
    }
};

export const getFiltersCss = (filters) => {
    if (!filters) {
        return;
    }

    if (
        isEqual(filters, {
            contrast: "100",
            blur: "0",
            bright: "100",
            saturation: "100",
            hue: "0",
        })
    ) {
        return;
    }

    return {
        filter: `brightness( ${filters?.bright}% ) contrast( ${filters?.contrast}% ) saturate( ${filters?.saturation}% ) blur( ${filters?.blur}px ) hue-rotate( ${filters?.hue}deg)`,
    };
};

export const getAlignCss = (align, deviceType) => {
    return handleResponsiveSingleValue(deviceType, align) === "left"
        ? "flex-start"
        : handleResponsiveSingleValue(deviceType, align) === "right"
            ? "flex-end"
            : handleResponsiveSingleValue(deviceType, align) === "center"
                ? "center"
                : "";
};

export const renderSVGIcon = (svg, size) => {
    // Icons provided by third-parties are generally strings.
    if (typeof svg === "string") {
        svg = parseIcon(svg);
    }

    return <Icon icon={svg} size={size} />;
};

export function addCustomIconClass(svgString, customClass) {
    if (svgString.match(/(<svg[^>]*class=["'])/)) {
        return svgString.replace(
            /(<svg[^>]*class=["'])/,
            `$1${customClass} `,
        );
    } else if (svgString.match(/(<svg)/)) {
        return svgString.replace(/(<svg)/, `$1 class="${customClass}"`);
    }
    return svgString;
}

export function cleanSvgString(svgString) {
    let newSvg = svgString
        .replace(/(^[\s\S]*?)(<svg)/gm, "$2")
        .replace(/(<\/svg>)([\s\S]*)/g, "$1");

    for (let i = 0; i < 2; i++) {
        newSvg = newSvg.replace(/\s*<g\s*>([\s\S]*?)<\/g>\s*/gm, "$1");
    }

    return newSvg;
}
