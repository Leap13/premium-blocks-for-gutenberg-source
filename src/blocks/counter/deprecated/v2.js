/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { RichText, useBlockProps } from "@wordpress/block-editor";

const attributes_2_3_4 = {
    blockId: {
        type: "string"
    },
    increment: {
        type: "string",
        default: 500
    },
    time: {
        type: "string",
        default: 1000
    },
    delay: {
        type: "string",
        default: 10
    },
    prefix: {
        type: "boolean",
        default: false
    },
    suffix: {
        type: "boolean",
        default: false
    },
    numberStyles: {
        type: "array",
        default: [
            {
                numberColor: ""
            }
        ]
    },
    suffixStyles: {
        type: "array",
        default: [
            {
                suffixTxt: "Suffix",
                suffixColor: ""
            }
        ]
    },
    prefixStyles: {
        type: "array",
        default: [
            {
                prefixTxt: "Prefix",
                prefixColor: ""
            }
        ]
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
                Desktop: 55,
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px"
                }
            },
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px"
            },
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px"
            }
        }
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
                    Mobile: "px"
                }
            },
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px"
            },
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px"
            }
        }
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
                    Mobile: "px"
                }
            },
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px"
            },
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px"
            }
        }
    },
    prefixPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: ""
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: ""
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: ""
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px"
            },
            link: true
        }
    },
    prefixMargin: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: 2,
                bottom: "",
                left: ""
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: ""
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: ""
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px"
            },
            link: false
        }
    },
    numberPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: ""
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: ""
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: ""
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px"
            },
            link: true
        }
    },
    numberMargin: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: 2,
                bottom: "",
                left: 2
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: ""
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: ""
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px"
            },
            link: false
        }
    },
    suffixPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: ""
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: ""
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: ""
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px"
            },
            link: true
        }
    },
    suffixMargin: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: 2
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: ""
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: ""
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px"
            },
            link: false
        }
    },
    align: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: ""
        }
    }
};

const v2 = {
    attributes: attributes_2_3_4,
    save: (props) => {
        const { className } = props;
        const {
            blockId,
            increment,
            time,
            delay,
            prefix,
            suffix,
            suffixStyles,
            prefixStyles,
        } = props.attributes;

        const blockProps = useBlockProps.save({
            className: clsx("premium-counter", blockId, className),
        });

        return (
            <div {...blockProps}>
                <div className="premium-countup__desc">
                    {prefix && (
                        <RichText.Content
                            className="premium-countup__prefix"
                            tagName="p"
                            value={prefixStyles[0].prefixTxt}
                        />
                    )}
                    <RichText.Content
                        className="premium-countup__increment"
                        value={`${increment}`}
                        tagName="p"
                        data-interval={time}
                        data-delay={delay}
                    />
                    {suffix && (
                        <RichText.Content
                            className="premium-countup__suffix"
                            value={suffixStyles[0].suffixTxt}
                            tagName="p"
                        />
                    )}
                </div>
            </div>
        );
    }
};

export default v2;
