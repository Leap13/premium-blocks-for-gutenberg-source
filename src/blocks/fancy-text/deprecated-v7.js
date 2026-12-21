/**
 * Fancy Text as saved up to 2.3.22 (and by the unreleased first 2.3.23 build, which only dropped
 * data-strings). Translation tools translated that markup and its block comment separately, and differently:
 * the prefix and suffix spans and the sliding
 * <li> were always translated, data-strings only by the Classic Translation Editor, the comment only when
 * it stored a value.
 *
 * This deprecation is a frozen copy of that save() whose texts are read back from the saved HTML (legacy*),
 * so every old block validates, translated or not. migrate() keeps the translated texts: the spans, the
 * <li>, the highlighted text, and for typing the words legacy-words.js picks. The next save writes them
 * into the current markup. Do not edit this copy when save.js changes.
 */
/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * Wordpress dependencies
 */
import { useBlockProps } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import { filterJsCss } from "@pbg/helpers";
import metadata from "../../../blocks-config/fancy-text/block.json";
import { DEFAULT_WORDS, resolveLegacyWords } from "./legacy-words";

function save(props) {
    const { attributes, className } = props;

    const {
        blockId,
        effect,
        loop,
        cursorShow,
        cursorMark,
        typeSpeed,
        backdelay,
        startdelay,
        backSpeed,
        animationSpeed,
        pauseTime,
        hoverPause,
        fancyStyles,
        PreStyles,
        fancyTextShadow,
        fancyTag,
        animationStyles,
    } = attributes;

    return (
        <div
            {...useBlockProps.save({
                className: clsx(className, `${blockId}`),
            })}
        >
            {animationStyles === "text"
                ? effect === "typing"
                    ? React.createElement(
                          fancyTag,
                          {
                              id: `premium-fancy-text-${blockId}`,
                              className: `premium-fancy-text`,
                              "data-effect": `${effect}`,
                              "data-strings": attributes.legacyStrings,
                              "data-typespeed": `${typeSpeed}`,
                              "data-backspeed": `${backSpeed}`,
                              "data-startdelay": `${startdelay}`,
                              "data-backdelay": `${backdelay}`,
                              "data-loop": `${loop}`,
                              "data-cursorshow": `${cursorShow}`,
                              "data-cursormark": `${cursorMark}`,
                          },
                          <>
                              <span
                                  className={`premium-fancy-text-suffix-prefix premium-fancy-text-prefix-text`}
                                  style={filterJsCss({
                                      color: PreStyles[0].textColor,
                                      backgroundColor: PreStyles[0].textBGColor,
                                  })}
                              >
                                  {attributes.legacyPrefix}
                              </span>
                              <span
                                  className={`premium-fancy-text-title premium-fancy-text-title-type`}
                                  style={filterJsCss({
                                      color: fancyStyles[0].fancyTextColor,
                                      backgroundColor:
                                          fancyStyles[0].fancyTextBGColor,
                                      textShadow: `${fancyTextShadow.horizontal}px ${fancyTextShadow.vertical}px ${fancyTextShadow.blur}px ${fancyTextShadow.color}`,
                                  })}
                                  ref={(el) => {
                                      this.el = el;
                                  }}
                              ></span>
                              <span
                                  className={`premium-fancy-text-suffix-prefix premium-fancy-text-suffix-text`}
                                  style={filterJsCss({
                                      color: PreStyles[0].textColor,
                                      backgroundColor: PreStyles[0].textBGColor,
                                  })}
                              >
                                  {attributes.legacySuffix}
                              </span>
                          </>
                      )
                    : React.createElement(
                          fancyTag,
                          {
                              id: `premium-fancy-text-${blockId}`,
                              className: `premium-fancy-text premium-fancy-slide`,
                              "data-effect": `${effect}`,
                              "data-strings": attributes.legacyStrings,
                              "data-animationspeed": `${animationSpeed}`,
                              "data-pausetime": `${pauseTime}`,
                              "data-hoverpause": `${hoverPause}`,
                          },
                          <>
                              <span
                                  className={`premium-fancy-text-suffix-prefix premium-fancy-text-prefix-text`}
                                  style={filterJsCss({
                                      color: PreStyles[0].textColor,
                                      backgroundColor: PreStyles[0].textBGColor,
                                  })}
                              >
                                  {attributes.legacyPrefix}
                              </span>
                              <div
                                  className={`premium-fancy-text-title premium-fancy-text-title-slide`}
                                  style={{
                                      color: fancyStyles[0].fancyTextColor,
                                      backgroundColor: `${fancyStyles[0].fancyTextBGColor}`,
                                      textShadow: `${fancyTextShadow.horizontal}px ${fancyTextShadow.vertical}px ${fancyTextShadow.blur}px ${fancyTextShadow.color}`,
                                  }}
                              >
                                  <ul
                                      className={`premium-fancy-text-title-slide-list ${effect}`}
                                  >
                                      {(attributes.legacyItems || []).map((item, index) => {
                                          return (
                                              <li key={`fancy-text-${index}`}>
                                                  {item.title}
                                              </li>
                                          );
                                      })}
                                  </ul>
                              </div>
                              <span
                                  className={`premium-fancy-text-suffix-prefix premium-fancy-text-suffix-text`}
                                  style={filterJsCss({
                                      color: PreStyles[0].textColor,
                                      backgroundColor: PreStyles[0].textBGColor,
                                  })}
                              >
                                  {attributes.legacySuffix}
                              </span>
                          </>
                      )
                : React.createElement(
                      fancyTag,
                      {
                          id: `${blockId}`,
                          className: `premium-fancy-text premium-fancy-text-highlighted`,
                          style: {
                              "--pbg-animation-duration": `${
                                  attributes.highlightedAnimationSpeed || 3
                              }s`,
                              "--pbg-animation-delay": `${
                                  attributes.highlightedAnimationDelay || 4
                              }s`,
                          },
                      },
                      <>
                          <span
                              className={`premium-fancy-text-suffix-prefix premium-fancy-text-prefix-text`}
                          >
                              {attributes.legacyPrefix}
                          </span>
                          <span
                              className={`premium-fancy-text-title premium-fancy-text-title-highlighted`}
                              dangerouslySetInnerHTML={{
                                  __html: attributes.legacyHighlighted || "",
                              }}
                              style={filterJsCss({
                                  color: fancyStyles[0].fancyTextColor,
                                  backgroundColor:
                                      fancyStyles[0].fancyTextBGColor,
                                  textShadow: `${fancyTextShadow.horizontal}px ${fancyTextShadow.vertical}px ${fancyTextShadow.blur}px ${fancyTextShadow.color}`,
                              })}
                          />
                          <span
                              className={`premium-fancy-text-suffix-prefix premium-fancy-text-suffix-text`}
                          >
                              {attributes.legacySuffix}
                          </span>
                      </>
                  )}
        </div>
    );
}

const text = (selector) => ({ type: "string", source: "text", selector });

const v7Deprecation = {
    attributes: {
        ...metadata.attributes,
        // The values stored in the block comment, without defaults, so migrate() can tell a stored value
        // from a default one.
        prefix: { type: "string" },
        suffix: { type: "string" },
        highlightedText: { type: "string" },
        repeaterFancyText: { type: "array" },
        legacyPrefix: text(".premium-fancy-text-prefix-text"),
        legacySuffix: text(".premium-fancy-text-suffix-text"),
        legacyHighlightedText: text(".premium-fancy-text-title-highlighted"),
        legacyHighlighted: {
            type: "string",
            source: "html",
            selector: ".premium-fancy-text-title-highlighted",
        },
        legacyItems: {
            type: "array",
            source: "query",
            selector: "li",
            query: { title: { type: "string", source: "text" } },
        },
        legacyStrings: {
            type: "string",
            source: "attribute",
            selector: ".premium-fancy-text",
            attribute: "data-strings",
        },
    },
    save,
    migrate: ({
        legacyPrefix,
        legacySuffix,
        legacyHighlightedText,
        legacyHighlighted,
        legacyItems,
        legacyStrings,
        ...attributes
    }) => {
        const spanPrefix = (legacyPrefix ?? attributes.prefix ?? "This is").trim();
        const spanSuffix = (legacySuffix ?? attributes.suffix ?? "Text").trim();
        const stored = (attributes.repeaterFancyText || []).map((item) => ({
            title: String(item?.title ?? "").trim(),
        }));
        const textMode = "text" === (attributes.animationStyles ?? "text");
        let words;
        if (textMode && "typing" !== (attributes.effect ?? "typing")) {
            words = (legacyItems || []).map((item) => (item.title ?? "").trim());
        } else if (textMode) {
            words = resolveLegacyWords(
                legacyStrings ?? null,
                attributes,
                spanPrefix,
                spanSuffix
            );
        } else {
            words = attributes.repeaterFancyText
                ? stored.map((item) => item.title)
                : DEFAULT_WORDS;
        }
        return {
            ...attributes,
            prefix: spanPrefix,
            suffix: spanSuffix,
            repeaterFancyText: words.map((title) => ({ title, edit: false })),
            highlightedText: textMode
                ? attributes.highlightedText ?? "Animated"
                : (legacyHighlightedText ?? attributes.highlightedText ?? "Animated").trim(),
        };
    },
};

export default v7Deprecation;
