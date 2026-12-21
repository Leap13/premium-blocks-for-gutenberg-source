/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import { filterJsCss } from "@pbg/helpers";

const save = (props) => {
    const { className } = props;

    const { blockId, containerBorder, variation, showVariation, iconPosition } =
        props.attributes;

    return (
        <div
            {...useBlockProps.save({
                className: clsx(className, blockId),
            })}
        >
            <div
                className={`premium-icon-box-content ${
                    Object.keys(variation).length !== 0
                        ? variation.attributes.className
                        : ""
                } ${iconPosition}`}
                style={filterJsCss({
                    borderStyle: containerBorder.borderType,
                    borderColor: containerBorder.borderColor,
                })}
            >
                {props.attributes.pbgLinkSettings &&
                    props.attributes.pbgLinkSettings.enable && (
                        <a
                            href={
                                typeof props.attributes.pbgLinkSettings.url ==
                                "string"
                                    ? props.attributes.pbgLinkSettings.url
                                    : props.attributes.pbgLinkSettings.url.url
                            }
                            className="premium__link__all"
                            rel={`noopener noreferrer ${
                                props.attributes.pbgLinkSettings.addNoFollow &&
                                "nofollow"
                            }`}
                            target={props.attributes.pbgLinkSettings.target}
                            aria-label={"Container Link"}
                        ></a>
                    )}
                {variation != {} && !showVariation && <InnerBlocks.Content />}
            </div>
        </div>
    );
};

export default save;
