/**
 * Writes the text of an uploaded SVG icon into the page.
 *
 * The text comes from the post content ( a data attribute of the saved block ), so it is never trusted: it is
 * cleaned with DOMPurify right before it is inserted, and only the <svg> element that is left is inserted.
 * Nothing is inserted when DOMPurify is missing or no <svg> is left.
 *
 * Needs assets/js/lib/purify.min.js ( script handle "pbg-dompurify" ).
 */
(function (window) {
    "use strict";

    var SVG_NAMESPACE = "http://www.w3.org/2000/svg";

    var CONFIG = {
        // SVG elements and attributes only: no HTML, no MathML.
        USE_PROFILES: { svg: true, svgFilters: true },
        // DOMPurify does not clean CSS, so a style element is not kept. Links have no place in an icon.
        FORBID_TAGS: ["style", "a"],
        ALLOW_DATA_ATTR: false,
        // Nodes, not a string: what DOMPurify returns is inserted as it is, without being parsed again.
        RETURN_DOM_FRAGMENT: true,
    };

    // The only declarations kept in a style attribute: how a shape is painted. Nothing that positions,
    // sizes or loads.
    var STYLE_PROPERTIES = [
        "clip-rule",
        "color",
        "display",
        "enable-background",
        "fill",
        "fill-opacity",
        "fill-rule",
        "isolation",
        "mix-blend-mode",
        "opacity",
        "paint-order",
        "shape-rendering",
        "stop-color",
        "stop-opacity",
        "stroke",
        "stroke-dasharray",
        "stroke-dashoffset",
        "stroke-linecap",
        "stroke-linejoin",
        "stroke-miterlimit",
        "stroke-opacity",
        "stroke-width",
        "vector-effect",
        "visibility",
    ];
    // Colours, numbers, keywords and rgb()/hsl(): no quotes, slashes, colons, backslashes or at-signs.
    var STYLE_VALUE = /^[a-z0-9#%.,()\s+-]+$/i;
    // A paint server of the same icon, such as fill:url(#gradient).
    var STYLE_REFERENCE = /^url\(#[a-z0-9_.-]+\)$/i;
    var STYLE_FUNCTION = /(?:url|var|expression|image|element|attr)\s*\(/i;

    function safeStyle(value) {
        return String(value)
            .split(";")
            .map(function (declaration) {
                var colon = declaration.indexOf(":");
                if (colon < 1) {
                    return "";
                }
                var property = declaration.slice(0, colon).trim().toLowerCase();
                var setting = declaration.slice(colon + 1).trim();
                if (STYLE_PROPERTIES.indexOf(property) === -1) {
                    return "";
                }
                if (STYLE_REFERENCE.test(setting)) {
                    return property + ":" + setting;
                }
                if (!STYLE_VALUE.test(setting) || STYLE_FUNCTION.test(setting)) {
                    return "";
                }
                return property + ":" + setting;
            })
            .filter(Boolean)
            .join(";");
    }

    // An instance of our own: the hook below must not change what DOMPurify does for other scripts on the
    // page, and a script that replaces window.DOMPurify later must not change what it does for us.
    var purify = null;
    try {
        var instance =
            typeof window.DOMPurify === "function"
                ? window.DOMPurify(window)
                : null;
        if (
            instance &&
            instance.isSupported &&
            typeof instance.sanitize === "function"
        ) {
            // Runs while DOMPurify checks each attribute, before it decides to keep it.
            instance.addHook("uponSanitizeAttribute", function (node, data) {
                if (data.attrName !== "style") {
                    return;
                }
                var kept = safeStyle(data.attrValue);
                if (kept) {
                    data.attrValue = kept;
                } else {
                    data.keepAttr = false;
                }
            });
            purify = instance;
        }
    } catch (error) {
        purify = null;
    }

    /**
     * Clean the text and return the <svg> element that is left, or null.
     */
    function sanitize(markup) {
        if (!purify || typeof markup !== "string" || markup.trim() === "") {
            return null;
        }
        var fragment;
        try {
            fragment = purify.sanitize(markup, CONFIG);
        } catch (error) {
            return null;
        }
        if (!fragment || !fragment.childNodes) {
            return null;
        }
        for (var i = 0; i < fragment.childNodes.length; i++) {
            var node = fragment.childNodes[i];
            if (
                node.nodeType === 1 &&
                node.namespaceURI === SVG_NAMESPACE &&
                node.localName === "svg"
            ) {
                return node;
            }
        }
        return null;
    }

    /**
     * Put the icon into `target`, in place of what is there.
     *
     * @param {Element} target Element that shows the icon.
     * @param {string}  markup Text of the SVG, as saved.
     * @return {boolean} Whether an icon was inserted.
     */
    function render(target, markup) {
        if (!target || target.nodeType !== 1) {
            return false;
        }
        var svg = sanitize(markup);
        if (!svg) {
            return false;
        }
        target.textContent = "";
        target.appendChild(svg);
        return true;
    }

    window.PBG_Svg = { render: render };
})(window);
