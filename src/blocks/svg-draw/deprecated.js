/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { useBlockProps } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import { filterJsCss, renderSVGIcon } from "@pbg/helpers";
import { GenIcon, FaIco, Ico } from "@pbg/components";

const newAttributes_2_1_54 = {
    blockId: {
        type: "string",
    },
    classMigrate: {
        type: "boolean",
        default: false,
    },
    iconType: {
        type: "string",
        default: "dash",
    },
    iconTypeFile: {
        type: "string",
        default: "icon",
    },
    icons: {
        type: "array",
        default: [
            {
                size: "50",
                width: "2",
                title: "",
                style: "default",
            },
        ],
    },
    selectedIcon: {
        type: "string",
        default: "dashicons star-filled",
    },
    iconAlign: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    hoverEffect: {
        type: "string",
        default: "none",
        isStyle: true,
    },
    hoversEffect: {
        type: "string",
        isStyle: true,
    },
    iconStyles: {
        type: "array",
        default: [
            {
                iconColor: "",
                iconBack: "",
                iconHoverColor: "",
                iconHoverBack: "",
            },
        ],
        isStyle: true,
    },
    urlCheck: {
        type: "boolean",
    },
    link: {
        type: "string",
    },
    target: {
        type: "boolean",
    },
    iconSize: {
        type: "object",
        default: {
            Desktop: 250,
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
    iconMargin: {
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
        },
        isStyle: true,
    },
    iconPadding: {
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
        },
        isStyle: true,
    },
    wrapMargin: {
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
        },
        isStyle: true,
    },
    wrapPadding: {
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
        },
        isStyle: true,
    },
    iconBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "",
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
            },
        },
        isStyle: true,
    },
    containerBorder: {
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
            },
        },
        isStyle: true,
    },
    containerBackground: {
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
            gradientColorTwo: "",
            gradientLocationTwo: "100",
            gradientAngle: "180",
            gradientPosition: "center center",
            gradientType: "linear",
        },
        isStyle: true,
    },
    containerShadow: {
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
    borderHoverColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    svgUrl: {
        type: "string",
        default: "",
    },
    classes: {
        type: "string",
        default: "",
    },
    iconTypeSelect: {
        type: "string",
        default: "icon",
    },
    iconBG: {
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
            backgroundRepeat: "",
            backgroundSize: "",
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
    iconColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    iconHoverBG: {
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
            backgroundRepeat: "",
            backgroundSize: "",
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
    iconHoverColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    svgDraw: {
        type: "object",
        default: {
            enabled: true,
            reverse: false,
            action: "viewport",
            startPoint: 0,
            endPoint: 0,
            speed: 5,
            loop: false,
            yoyoEffect: false,
            drawAllTogether: false,
            fillAfterDraw: false,
            restart: false,
            restartDelay: 0.1,
            startPosition: "center",
            strokeWidth: {
                Desktop: 0.1,
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            strokeColor: "var(--pbg-global-color1, #0085BA)",
            afterDrawStrokeColor: "",
            afterDrawFillColor: "",
            offset: 50,
        },
    },
    follow: {
        type: "boolean",
        default: false,
    },
};
const deprecatedContent = [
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
            const { className } = props;

            const {
                blockId,
                selectedIcon,
                urlCheck,
                link,
                target,
                containerBorder,
                containerShadow,
                iconTypeSelect,
                svgUrl,
                icons,
            } = props.attributes;

            const renderContent = () => (
                <div className={`premium-icon-content`}>
                    {"icon" === iconTypeSelect && (
                        <GenIcon
                            className={`premium-icon premium-icon-type ${selectedIcon}`}
                            name={selectedIcon}
                            icon={
                                "fa" === selectedIcon.substring(0, 2)
                                    ? FaIco[selectedIcon]
                                    : Ico[selectedIcon]
                            }
                            strokeWidth={
                                "fe" === selectedIcon.substring(0, 2)
                                    ? icons[0].width
                                    : undefined
                            }
                            style={filterJsCss({
                                cursor: urlCheck ? "pointer" : "default",
                            })}
                        />
                    )}
                    {"svg" === iconTypeSelect && (
                        <div
                            id={`premium-icon-svg-${blockId}`}
                            className="premium-icon-svg-class"
                            data-src={svgUrl}
                        >
                            {renderSVGIcon(svgUrl)}
                        </div>
                    )}
                </div>
            );

            return (
                <div
                    {...useBlockProps.save({
                        className: clsx(
                            className,
                            `premium-svg-draw premium-icon__container ${blockId}`,
                        ),
                    })}
                    data-icontype={iconTypeSelect}
                    id={blockId}
                >
                    <div
                        className={`premium-icon-container premium-icon-class-css`}
                        style={filterJsCss({
                            borderStyle: containerBorder.borderType,
                            borderColor: containerBorder.borderColor,
                            boxShadow: `${containerShadow.horizontal}px ${containerShadow.vertical}px ${containerShadow.blur}px ${containerShadow.color} ${containerShadow.position}`,
                        })}
                    >
                        {urlCheck && link ? (
                            <a
                                className={`premium-icon__link`}
                                href={urlCheck ? link : ""}
                                rel="noopener noreferrer"
                                target={target ? "_blank" : "_self"}
                            >
                                {renderContent()}
                            </a>
                        ) : (
                            renderContent()
                        )}
                    </div>
                </div>
            );
        },
    },
];

export default deprecatedContent;
