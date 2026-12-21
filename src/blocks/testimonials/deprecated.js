import clsx from "clsx";
import { useBlockProps, InnerBlocks } from "@wordpress/block-editor";
import { filterJsCss } from "@pbg/helpers";
import PremiumUpperQuote from "../../components/testimonials/upper-quote";
import PremiumLowerQuote from "../../components/testimonials/lower-quote";

const deprecatedAttributesV18 = {
    blockId: {
        type: "string",
    },
    classMigrate: {
        type: "boolean",
        default: false,
    },
    authorImgUrl: {
        type: "string",
    },
    author: {
        type: "string",
        default: "John Doe",
    },
    authorStyles: {
        type: "array",
        default: [
            {
                authorTag: "h4",
                authorColor: "",
                authorComTag: "h5",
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
    text: {
        type: "string",
        default:
            "Donec id elit non mi porta gravida at eget metus. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Cras mattis consectetur purus sit amet fermentum. Nullam id dolor id nibh ultricies vehicula ut id elit. Donec id elit non mi porta gravida at eget metus.",
    },
    authorCom: {
        type: "string",
        default: "Leap13",
    },
    companyStyles: {
        type: "array",
        default: [
            {
                authorComTag: "h4",
                authorComColor: "",
                dashColor: "",
                urlCheck: false,
                urlText: "",
                urlTarget: false,
            },
        ],
        isStyle: true,
    },
    quoteStyles: {
        type: "array",
        default: [
            {
                quotSize: 2,
                quotColor: "",
                quotOpacity: 50,
                quotSizeUnit: "EM",
            },
        ],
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
    background: {
        type: "object",
        default: {
            backgroundType: "",
            backgroundColor: "",
            backgroundImageID: "",
            backgroundImageURL: "",
            backgroundPosition: {
                Desktop: "center center",
                Tablet: "",
                Mobile: "",
            },
            backgroundRepeat: {
                Desktop: "no-repeat",
                Tablet: "",
                Mobile: "",
            },
            backgroundSize: {
                Desktop: "cover",
                Tablet: "",
                Mobile: "",
            },
            fixed: false,
            gradientLocationOne: "0",
            gradientColorTwo: "#777",
            gradientLocationTwo: "100",
            gradientAngle: "180",
            gradientPosition: "center center",
            gradientType: "linear",
        },
        isStyle: true,
    },
    bodyTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            textDecoration: "",
            textTransform: "",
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
        },
        isStyle: true,
    },
    align: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    quotSize: {
        type: "object",
        default: {
            Desktop: 2,
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "em",
                Tablet: "em",
                Mobile: "em",
            },
        },
        isStyle: true,
    },
    topPosition: {
        type: "object",
        default: {
            Desktop: {
                top: 40,
                right: "",
                bottom: "",
                left: 12,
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
            link: false,
        },
        isStyle: true,
    },
    bottomPosition: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: 12,
                bottom: 3,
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
            link: false,
        },
        isStyle: true,
    },
};

const deprecatedContent = [
    {
        attributes: deprecatedAttributesV18,
        save: ({ attributes, className }) => {
            const { blockId, quoteStyles, boxShadow } = attributes;

            return (
                <div
                    {...useBlockProps.save({
                        className: clsx(
                            className,
                            `premium-testimonial ${blockId} premium-testimonial__wrap`,
                        ),
                    })}
                    style={filterJsCss({
                        boxShadow: `${boxShadow?.horizontal}px ${boxShadow?.vertical}px ${boxShadow?.blur}px ${boxShadow?.color} ${boxShadow?.position}`,
                    })}
                >
                    <div className={"premium-testimonial__container"}>
                        <span className={"premium-testimonial__upper"}>
                            <PremiumUpperQuote
                                size={quoteStyles[0].quotSize}
                                color={quoteStyles[0].quotColor}
                                opacity={quoteStyles[0].quotOpacity}
                            />
                        </span>
                        <div className={"premium-testimonial__content"}>
                            <InnerBlocks.Content />
                        </div>
                        <span className={"premium-testimonial__lower"}>
                            <PremiumLowerQuote
                                size={quoteStyles[0].quotSize}
                                color={quoteStyles[0].quotColor}
                                opacity={quoteStyles[0].quotOpacity}
                            />
                        </span>
                    </div>
                </div>
            );
        },
    },
];

export default deprecatedContent;
