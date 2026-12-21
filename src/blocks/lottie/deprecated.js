/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { Fragment } from "@wordpress/element";
import { useBlockProps } from "@wordpress/block-editor";

const newAttributes_2_1_54 = {
    lottieId: {
        type: "string",
    },
    blockId: {
        type: "string",
    },
    lottieURl: {
        type: "string",
        default: "",
    },
    lottieJson: {
        type: "object",
    },
    loop: {
        type: "boolean",
        default: true,
    },
    reverse: {
        type: "boolean",
        default: false,
        isStyle: true,
    },
    speed: {
        type: "number",
        default: "1",
        isStyle: true,
    },
    trigger: {
        type: "string",
        default: "none",
    },
    bottom: {
        type: "number",
        default: "0",
        isStyle: true,
    },
    top: {
        type: "number",
        default: "100",
        isStyle: true,
    },
    scrollSpeed: {
        type: "number",
        default: "4",
        isStyle: true,
    },
    rotate: {
        type: "number",
        default: 0,
        isStyle: true,
    },
    lottieAlign: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    link: {
        type: "boolean",
        default: false,
    },
    url: {
        type: "string",
    },
    target: {
        type: "boolean",
        default: false,
    },
    render: {
        type: "string",
        default: "svg",
    },
    lottieStyles: {
        type: "array",
        default: [
            {
                backColor: "",
                backOpacity: 1,
                backHColor: "",
                backHOpacity: 1,
            },
        ],
        isStyle: true,
    },
    padding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
        isStyle: true,
    },
    margin: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
        isStyle: true,
    },
    border: {
        type: "object",
        default: {
            borderType: "none",
            borderColor: "",
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
        },
        isStyle: true,
    },
    filter: {
        type: "object",
        default: {
            contrast: "100",
            blur: "0",
            bright: "100",
            saturation: "100",
            hue: "0",
        },
        isStyle: true,
    },
    filterHover: {
        type: "object",
        default: {
            contrast: "100",
            blur: "0",
            bright: "100",
            saturation: "100",
            hue: "0",
        },
        isStyle: true,
    },
    size: {
        type: "object",
        default: {
            Desktop: "200",
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
        isStyle: true,
    },
    follow: {
        type: "boolean",
        default: false,
    },
};
const deprecated = [
    {
        attributes: newAttributes_2_1_54,
        isEligible: (attributes) => {
            return typeof attributes.follow === "boolean";
        },
        migrate: (attributes) => {
            let newAttributes = {
                follow: false,
            };
            return Object.assign(attributes, newAttributes);
        },

        save: (props) => {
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
                rotate,
                link,
                url,
                target,
                render,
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
                                    rel="noopener noreferrer"
                                    target={target ? "_blank" : "_self"}
                                    href={url}
                                ></a>
                            )}
                        </div>
                    </div>
                </Fragment>
            );
        },
    },
];
export default deprecated;
