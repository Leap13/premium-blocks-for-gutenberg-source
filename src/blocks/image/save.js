/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { RichText, useBlockProps } from "@wordpress/block-editor";

export default function save({ attributes, className }) {
    const {
        blockId,
        url,
        alt,
        caption,
        href,
        rel,
        linkClass,
        id,
        linkTarget,
        title,
        enableCaption,
        hoverEffect,
        enableOverlay,
        disableLazy,
        naturalWidth,
        naturalHeight,
        disableOptimole,
    } = attributes;

    const newRel = !rel ? undefined : rel;

    const classes = clsx("premium-image ", blockId, className);

    const imageClasses = clsx("", {
        [`pbg-image-${id} wp-image-${id}`]: !!id,
        "no-lazyload": disableLazy,
        "no-optimole": disableOptimole,
    });

    const optimoleAttributes = disableOptimole
        ? {
              "data-no-lazy": "1",
              "data-opt-lazy-loaded": "true",
              "data-opt-optimize": "0",
              "data-opt-src": "",
          }
        : {};

    const image = (
        <div className={`premium-image-container`}>
            <div
                className={`premium-image-wrap premium-image-wrap-${hoverEffect} `}
            >
                {enableOverlay && <div className="premium-image-overlay"></div>}

                <img
                    src={url}
                    alt={alt}
                    className={imageClasses || undefined}
                    title={title}
                    width={naturalWidth}
                    height={naturalHeight}
                    {...optimoleAttributes}
                />
            </div>
        </div>
    );

    const figure = (
        <>
            {href ? (
                <a
                    className={linkClass}
                    href={href}
                    target={linkTarget}
                    rel={newRel}
                >
                    {image}
                </a>
            ) : (
                image
            )}
            {!RichText.isEmpty(caption) && enableCaption && (
                <RichText.Content
                    className={`premium-image-caption`}
                    tagName="figcaption"
                    value={caption}
                />
            )}
        </>
    );

    return (
        <figure {...useBlockProps.save({ className: classes })}>
            {figure}
        </figure>
    );
}
