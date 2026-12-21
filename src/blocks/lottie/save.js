/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { useBlockProps } from "@wordpress/block-editor";
import { Fragment } from "@wordpress/element";

export default function save(props) {
    const { attributes, className } = props;

    const {
        blockId,
        lottieURl,
        loop,
        reverse,
        speed,
        trigger,
        bottom,
        top,
        scrollSpeed,
        link,
        url,
        target,
        render,
        follow,
    } = attributes;

    return (
        <Fragment>
            <div
                id={`${blockId}`}
                {...useBlockProps.save({
                    className: clsx(
                        className,
                        `premium-lottie-wrap ${blockId} `,
                    ),
                })}
            >
                <div
                    className={`premium-lottie-animation premium-lottie-${render}`}
                    data-lottieURl={lottieURl}
                    data-trigger={trigger}
                    data-start={bottom}
                    data-end={top}
                    data-speed={speed}
                    data-loop={loop}
                    data-render={render}
                    data-reverse={reverse}
                    data-scrollSpeed={scrollSpeed}
                >
                    {link && url !== " " && (
                        <a
                            rel={`noopener noreferrer ${
                                follow ? "nofollow" : ""
                            }`}
                            target={target ? "_blank" : "_self"}
                            href={url}
                        ></a>
                    )}
                </div>
            </div>
        </Fragment>
    );
}
