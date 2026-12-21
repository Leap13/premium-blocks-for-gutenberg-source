/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * Wordpress dependencies
 */
import { useBlockProps } from "@wordpress/block-editor";
import { RawHTML } from "@wordpress/element";
/**
 * Internal dependencies
 */
import { filterJsCss } from "@pbg/helpers";

const highlightedSVGs = {
    circle: '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M325,18C228.7-8.3,118.5,8.3,78,21C22.4,38.4,4.6,54.6,5.6,77.6c1.4,32.4,52.2,54,142.6,63.7 c66.2,7.1,212.2,7.5,273.5-8.3c64.4-16.6,104.3-57.6,33.8-98.2C386.7-4.9,179.4-1.4,126.3,20.7"></path></svg>',
    wavy: '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M3,146.1c17.1-8.8,33.5-17.8,51.4-17.8c15.6,0,17.1,18.1,30.2,18.1c22.9,0,36-18.6,53.9-18.6 c17.1,0,21.3,18.5,37.5,18.5c21.3,0,31.8-18.6,49-18.6c22.1,0,18.8,18.8,36.8,18.8c18.8,0,37.5-18.6,49-18.6c20.4,0,17.1,19,36.8,19 c22.9,0,36.8-20.6,54.7-18.6c17.7,1.4,7.1,19.5,33.5,18.8c17.1,0,47.2-6.5,61.1-15.6"></path></svg>',
    underline:
        '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M7.7,145.6C109,125,299.9,116.2,401,121.3c42.1,2.2,87.6,11.8,87.3,25.7"></path></svg>',
    double: '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M5,125.4c30.5-3.8,137.9-7.6,177.3-7.6c117.2,0,252.2,4.7,312.7,7.6"></path><path d="M26.9,143.8c55.1-6.1,126-6.3,162.2-6.1c46.5,0.2,203.9,3.2,268.9,6.4"></path></svg>',
    zigzag: '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M9.3,127.3c49.3-3,150.7-7.6,199.7-7.4c121.9,0.4,189.9,0.4,282.3,7.2C380.1,129.6,181.2,130.6,70,139 c82.6-2.9,254.2-1,335.9,1.3c-56,1.4-137.2-0.3-197.1,9"></path></svg>',
    strike: '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M3,75h493.5"></path></svg>',
    cross: '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M497.4,23.9C301.6,40,155.9,80.6,4,144.4"></path><path d="M14.1,27.6c204.5,20.3,393.8,74,467.3,111.7"></path></svg>',
    diagonal:
        '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M7,2.1C157.5,31.2,300.2,77,432.7,125.2c20.3,7.4,40.4,15,60.3,22.7"></path></svg>',
    doubleLine:
        '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M495,8.7C330.7,2.1,165.9,7.7,2.8,25.5"></path><path d="M3,145c163.2-14.8,327.7-19.5,491.8-13.9"></path></svg>',
};

export default function save(props) {
    const { attributes, className } = props;

    const {
        blockId,
        prefix,
        suffix,
        repeaterFancyText,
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
        highlightedEffect,
        animationStyles,
        highlightedText,
    } = attributes;

    // The words as text, read back by the editor (block.json: repeaterFancyText) and typed by
    // fancy-text.js. Translation tools translate each <li>, like the sliding list.
    // Hidden by the attribute and style.scss, not by an inline style: before WordPress 7.0, kses removes
    // "display" when a user without unfiltered_html saves, and the block would then open as invalid.
    const words = (
        <ul className="premium-fancy-text-words" hidden>
            {(repeaterFancyText || []).map((item, index) => (
                <li key={`fancy-text-word-${index}`}>{item.title}</li>
            ))}
        </ul>
    );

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
                                  {(prefix ?? "").trimEnd()}{" "}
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
                                  {" "}
                                  {(suffix ?? "").trimStart()}
                              </span>
                          </>
                      )
                    : React.createElement(
                          fancyTag,
                          {
                              id: `premium-fancy-text-${blockId}`,
                              className: `premium-fancy-text premium-fancy-slide`,
                              "data-effect": `${effect}`,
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
                                  {(prefix ?? "").trimEnd()}{" "}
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
                                      {repeaterFancyText.map((item, index) => {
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
                                  {" "}
                                  {(suffix ?? "").trimStart()}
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
                              {(prefix ?? "").trimEnd()}{" "}
                          </span>
                          <span
                              className={`premium-fancy-text-title premium-fancy-text-title-highlighted`}
                              style={filterJsCss({
                                  color: fancyStyles[0].fancyTextColor,
                                  backgroundColor:
                                      fancyStyles[0].fancyTextBGColor,
                                  textShadow: `${fancyTextShadow.horizontal}px ${fancyTextShadow.vertical}px ${fancyTextShadow.blur}px ${fancyTextShadow.color}`,
                              })}
                          >
                              <span className="premium-fancy-text-highlighted-value">
                                  {highlightedText ||
                                      repeaterFancyText?.[0]?.title ||
                                      ""}
                              </span>
                              <RawHTML>
                                  {Object.prototype.hasOwnProperty.call(
                                      highlightedSVGs,
                                      highlightedEffect
                                  )
                                      ? highlightedSVGs[highlightedEffect]
                                      : ""}
                              </RawHTML>
                          </span>
                          <span
                              className={`premium-fancy-text-suffix-prefix premium-fancy-text-suffix-text`}
                          >
                              {" "}
                              {(suffix ?? "").trimStart()}
                          </span>
                      </>
                  )}
            {/* Beside the tag, not inside it: a <p> cannot hold a <ul>, so the browser would close
                the paragraph before the list and the front end would not find the words. */}
            {(animationStyles !== "text" || effect === "typing") && words}
        </div>
    );
}
