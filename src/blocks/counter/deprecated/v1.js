/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { useBlockProps, RichText } from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import { filterJsCss } from "@pbg/helpers";

const deprecatedAttributes_2_2_22 = {
    blockId: {
        type: "string",
    },
    increment: {
        type: "string",
        default: 500,
    },
    time: {
        type: "string",
        default: 1000,
    },
    delay: {
        type: "string",
        default: 10,
    },
    prefix: {
        type: "boolean",
        default: false,
    },
    suffix: {
        type: "boolean",
        default: false,
    },
    numberStyles: {
        type: "array",
        default: [
            {
                numberColor: "",
            },
        ],
    },
    suffixStyles: {
        type: "array",
        default: [
            {
                suffixTxt: "Suffix",
                suffixColor: "",
            },
        ],
    },
    prefixStyles: {
        type: "array",
        default: [
            {
                prefixTxt: "Prefix",
                prefixColor: "",
            },
        ],
    },
    numberTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            textTransform: "",
            fontFamily: "Default",
            textDecoration: "",
            fontSize: {
                Desktop: "55",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
        },
    },
    prefixTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            textTransform: "",
            fontFamily: "Default",
            textDecoration: "",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
        },
    },
    suffixTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            textTransform: "",
            fontFamily: "Default",
            textDecoration: "",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
        },
    },
    prefixPadding: {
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
    },
    prefixMargin: {
        type: "object",
        default: {
            Desktop: {
                top: "2",
                right: "2",
                bottom: "2",
                left: "2",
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
    },
    numberPadding: {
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
    },
    numberMargin: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "2",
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
    },
    suffixPadding: {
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
    },
    suffixMargin: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "2",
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
    },
    align: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
    },
};

const deprecated = {
    attributes: deprecatedAttributes_2_2_22,
    save: (props) => {
        const { className } = props;
        const {
            blockId,
            increment,
            time,
            delay,
            prefix,
            suffix,

            numberStyles,
            suffixStyles,
            prefixStyles,
        } = props.attributes;

        const blockProps = useBlockProps.save({
            className: clsx("premium-counter", blockId, className),
        });

        return (
            <div {...blockProps}>
                <div className={`premium-countup__desc`}>
                    {prefix && (
                        <RichText.Content
                            className={`premium-countup__prefix`}
                            tagName="p"
                            value={prefixStyles[0].prefixTxt}
                            style={filterJsCss({
                                color: prefixStyles[0].prefixColor,
                            })}
                        />
                    )}
                    <RichText.Content
                        className={`premium-countup__increment`}
                        value={`${increment}`}
                        tagName="p"
                        data-interval={time}
                        data-delay={delay}
                        style={filterJsCss({
                            color: numberStyles[0].numberColor,
                        })}
                    />
                    {suffix && (
                        <RichText.Content
                            className={`premium-countup__suffix`}
                            value={suffixStyles[0].suffixTxt}
                            tagName="p"
                            style={filterJsCss({
                                color: suffixStyles[0].suffixColor,
                            })}
                        />
                    )}
                </div>
            </div>
        );
    },
};

export default deprecated;
