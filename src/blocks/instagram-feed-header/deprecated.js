/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { useBlockProps, InnerBlocks } from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import { filterJsCss, gradientBackground } from "@pbg/helpers";

const deprecatedAttributes_2_2_23 = {
    blockId: {
        type: "string",
    },
    background: {
        type: "object",
        default: {
            backgroundType: "",
            backgroundColor: "",
            backgroundImageID: "",
            backgroundImageURL: "",
            backgroundPosition: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
            },
            backgroundRepeat: {
                Desktop: "repeat",
                Tablet: "",
                Mobile: "",
            },
            backgroundSize: {
                Desktop: "auto",
                Tablet: "",
                Mobile: "",
            },
            fixed: false,
            gradientLocationOne: "0",
            gradientColorTwo: "",
            gradientLocationTwo: "100",
            gradientAngle: "180",
            gradientPosition: "center center",
            gradientType: "linear",
        },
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
            borderColor: "",
            borderType: "none",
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
        },
        isStyle: true,
    },
    boxShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
        isStyle: true,
    },
    username: {
        type: "string",
    },
};

const deprecatedContent = [
    {
        attributes: deprecatedAttributes_2_2_23,
        save: ({ attributes, className }) => {
            const { blockId, boxShadow, background } = attributes;

            const blockProps = useBlockProps.save({
                className: clsx(blockId, " pbg-insta-feed-header", className),
                style: filterJsCss({
                    boxShadow: `${boxShadow?.horizontal}px ${boxShadow?.vertical}px ${boxShadow?.blur}px ${boxShadow?.color} ${boxShadow?.position}`,
                    ...gradientBackground(background),
                }),
            });

            return (
                <div {...blockProps}>
                    <InnerBlocks.Content />
                </div>
            );
        },
    },
];
export default deprecatedContent;
