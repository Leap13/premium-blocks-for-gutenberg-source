/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { RichText, useBlockProps, InnerBlocks } from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import { filterJsCss } from "@pbg/helpers";

const deprecatedAttributes_2_2_21 = {
    blockId: {
        type: "string",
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
    showLabel: {
        type: "boolean",
        default: true,
    },
    firstLabel: {
        type: "string",
        default: "Content #1",
    },
    secondLabel: {
        type: "string",
        default: "Content #2",
    },
    display: {
        type: "string",
        default: "inline",
        isStyle: true,
    },
    labelTag: {
        type: "string",
        default: "h3",
    },
    backgroundTypeState2: {
        type: "string",
        default: "",
    },
    labelStyles: {
        type: "object",
        default: {
            firstLabelColor: "",
            secondLabelColor: "",
            firstLabelBGColor: "",
            secondLabelBGColor: "",
        },
        isStyle: true,
    },
    firstStateColor: {
        type: "string",
        isStyle: true,
    },
    secondStateColor: {
        type: "string",
        isStyle: true,
    },
    switcherBGColor: {
        type: "string",
        default: "rgb(242, 242, 242)",
        isStyle: true,
    },
    firstLabelPadding: {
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
    secondLabelPadding: {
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
    containerPadding: {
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
    containerMargin: {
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
    switchSize: {
        type: "object",
        default: {
            Desktop: 15,
            Tablet: "",
            Mobile: "",
        },
        isStyle: true,
    },
    containerRadius: {
        type: "number",
        default: 50,
        isStyle: true,
    },
    containerRadiusUnit: {
        type: "string",
        default: "%",
        isStyle: true,
    },
    switchRadius: {
        type: "number",
        default: 50,
        isStyle: true,
    },
    switchRadiusUnit: {
        type: "string",
        default: "px",
        isStyle: true,
    },
    labelSpacing: {
        type: "object",
        default: {
            Desktop: "15",
            Tablet: "",
            Mobile: "",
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
    switchShadow: {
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
    firstLabelShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
        },
        isStyle: true,
    },
    firstLabelBoxShadow: {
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
    firstLabelTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            textTransform: "",
            textDecoration: "",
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
    firstLabelborder: {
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
    secondLabelTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            textTransform: "",
            textDecoration: "",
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
    secondLabelShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
        },
        isStyle: true,
    },
    secondLabelBoxShadow: {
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
    secondLabelborder: {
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
    containerBoxShadow: {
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
    containerborder: {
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
    controllerOneBackground: {
        type: "object",
        default: {
            backgroundType: "solid",
            backgroundColor: "var(--pbg-global-color1,#0085BA)",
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
    switcherBackground: {
        type: "object",
        default: {
            backgroundType: "solid",
            backgroundColor: "rgb(242, 242, 242)",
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
                Desktop: "",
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
};

const deprecated_2_3_3 = {
    blockId: {
        type: "string",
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
    showLabel: {
        type: "boolean",
        default: true,
    },
    firstLabel: {
        type: "string",
        default: "Content #1",
    },
    secondLabel: {
        type: "string",
        default: "Content #2",
    },
    display: {
        type: "string",
        default: "inline",
        isStyle: true,
    },
    labelTag: {
        type: "string",
        default: "h3",
    },
    labelStyles: {
        type: "object",
        default: {
            firstLabelColor: "",
            secondLabelColor: "",
            firstLabelBGColor: "",
            secondLabelBGColor: "",
        },
        isStyle: true,
    },
    firstLabelPadding: {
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
    secondLabelPadding: {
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
    containerPadding: {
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
    containerMargin: {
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
    switchSize: {
        type: "object",
        default: {
            Desktop: 15,
            Tablet: "",
            Mobile: "",
            unit: "px",
        },
        isStyle: true,
    },
    containerRadius: {
        type: "number",
        default: 50,
        isStyle: true,
    },
    containerRadiusUnit: {
        type: "string",
        default: "%",
        isStyle: true,
    },
    switchRadius: {
        type: "number",
        default: 50,
        isStyle: true,
    },
    switchRadiusUnit: {
        type: "string",
        default: "px",
        isStyle: true,
    },
    labelSpacing: {
        type: "object",
        default: {
            Desktop: 15,
            Tablet: "",
            Mobile: "",
            unit: "px",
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
    switchShadow: {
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
    firstLabelShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
        },
        isStyle: true,
    },
    firstLabelBoxShadow: {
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
    firstLabelTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            textTransform: "",
            textDecoration: "",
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
    firstLabelborder: {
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
    secondLabelTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            textTransform: "",
            textDecoration: "",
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
    secondLabelShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
        },
        isStyle: true,
    },
    secondLabelBoxShadow: {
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
    secondLabelborder: {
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
    containerBoxShadow: {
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
    containerborder: {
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
    controllerOneBackground: {
        type: "object",
        default: {
            backgroundType: "solid",
            backgroundColor: "var(--pbg-global-color1,#0085BA)",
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
            gradientColorTwo: "#777",
            gradientLocationTwo: "100",
            gradientAngle: "180",
            gradientPosition: "center center",
            gradientType: "linear",
        },
        isStyle: true,
    },
    switcherBackground: {
        type: "object",
        default: {
            backgroundType: "solid",
            backgroundColor: "rgb(242, 242, 242)",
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
                Desktop: "",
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
    containerBackground: {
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
};

const deprecated = [
    {
        attributes: deprecated_2_3_3,
        migrate: (oldAttributes) => {
            const newAttributes = {
                ...oldAttributes,
                containerRadius: oldAttributes.containerRadius || 50,
                switcherBackground: {
                    backgroundType:
                        oldAttributes.switcherBackground?.backgroundType ||
                        "solid",
                    backgroundColor:
                        oldAttributes.switcherBackground?.backgroundColor ||
                        "rgb(242, 242, 242)",
                    backgroundImageID:
                        oldAttributes.switcherBackground?.backgroundImageID ||
                        "",
                    backgroundImageURL:
                        oldAttributes.switcherBackground?.backgroundImageURL ||
                        "",
                    backgroundPosition: {
                        Desktop:
                            oldAttributes.switcherBackground?.backgroundPosition
                                ?.Desktop || "",
                        Tablet:
                            oldAttributes.switcherBackground?.backgroundPosition
                                ?.Tablet || "",
                        Mobile:
                            oldAttributes.switcherBackground?.backgroundPosition
                                ?.Mobile || "",
                    },
                    backgroundRepeat: {
                        Desktop:
                            oldAttributes.switcherBackground?.backgroundRepeat
                                ?.Desktop || "no-repeat",
                        Tablet:
                            oldAttributes.switcherBackground?.backgroundRepeat
                                ?.Tablet || "no-repeat",
                        Mobile:
                            oldAttributes.switcherBackground?.backgroundRepeat
                                ?.Mobile || "no-repeat",
                    },
                    backgroundSize: {
                        Desktop:
                            oldAttributes.switcherBackground?.backgroundSize
                                ?.Desktop || "cover",
                        Tablet:
                            oldAttributes.switcherBackground?.backgroundSize
                                ?.Tablet || "cover",
                        Mobile:
                            oldAttributes.switcherBackground?.backgroundSize
                                ?.Mobile || "cover",
                    },
                    fixed: oldAttributes.switcherBackground?.fixed || false,
                    gradientLocationOne:
                        oldAttributes.switcherBackground?.gradientLocationOne ||
                        "0",
                    gradientColorTwo:
                        oldAttributes.switcherBackground?.gradientColorTwo ||
                        "#777",
                    gradientLocationTwo:
                        oldAttributes.switcherBackground?.gradientLocationTwo ||
                        "100",
                    gradientAngle:
                        oldAttributes.switcherBackground?.gradientAngle ||
                        "180",
                    gradientPosition:
                        oldAttributes.switcherBackground?.gradientPosition ||
                        "center center",
                    gradientType:
                        oldAttributes.switcherBackground?.gradientType ||
                        "linear",
                },
            };

            return newAttributes;
        },
        save: (props) => {
            const { attributes, className } = props;

            const {
                blockId,
                showLabel,
                firstLabel,
                secondLabel,
                display,
                labelTag,
            } = attributes;

            return (
                <div
                    {...useBlockProps.save({
                        className: clsx(
                            className,
                            `premium-content-switcher ${blockId}`
                        ),
                    })}
                >
                    <div className={`premium-content-switcher`}>
                        <div
                            className={`premium-content-switcher-toggle-${display}`}
                        >
                            {showLabel && (
                                <div className="premium-content-switcher-first-label">
                                    <RichText.Content
                                        tagName={labelTag.toLowerCase()}
                                        className={`premium-content-switcher-${display}-editing`}
                                        value={firstLabel}
                                    />
                                </div>
                            )}
                            <div className="premium-content-switcher-toggle-switch">
                                <label
                                    className={`premium-content-switcher-toggle-switch-label`}
                                >
                                    <input
                                        type="checkbox"
                                        className={`premium-content-switcher-toggle-switch-input ${blockId}`}
                                    />
                                    <span className="premium-content-switcher-toggle-switch-slider round"></span>
                                </label>
                            </div>
                            {showLabel && (
                                <div className="premium-content-switcher-second-label">
                                    <RichText.Content
                                        tagName={labelTag.toLowerCase()}
                                        className={`premium-content-switcher-${display}-editing`}
                                        value={secondLabel}
                                    />
                                </div>
                            )}
                        </div>
                        <div className={`premium-content-switcher-list`}>
                            <div
                                className="premium-content-switcher-two-content"
                                style={{ display: "none" }}
                            >
                                <InnerBlocks.Content
                                    template={[
                                        ["premium/switcher-child"],
                                        ["premium/switcher-child"],
                                    ]}
                                    templateLock="all"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            );
        },
    },
    {
        attributes: deprecatedAttributes_2_2_21,
        migrate: (oldAttributes) => {
            const newAttributes = {
                ...oldAttributes,
                switchSize: {
                    Desktop: oldAttributes.switchSize?.Desktop || 15,
                    Tablet: oldAttributes.switchSize?.Tablet || "",
                    Mobile: oldAttributes.switchSize?.Mobile || "",
                    unit: "px",
                },
                labelSpacing: {
                    Desktop: oldAttributes.labelSpacing?.Desktop || 15,
                    Tablet: oldAttributes.labelSpacing?.Tablet || "",
                    Mobile: oldAttributes.labelSpacing?.Mobile || "",
                    unit: "px",
                },
            };

            return newAttributes;
        },
        save: (props) => {
            const { attributes, className } = props;

            const {
                blockId,
                showLabel,
                firstLabel,
                secondLabel,
                display,
                labelTag,
                labelStyles,
                firstLabelborder,
                firstLabelShadow,
                firstLabelBoxShadow,
                secondLabelShadow,
                secondLabelBoxShadow,
                secondLabelborder,
                containerBoxShadow,
                containerborder,
            } = attributes;

            return (
                <div
                    {...useBlockProps.save({
                        className: clsx(
                            className,
                            `premium-content-switcher ${blockId} `
                        ),
                    })}
                >
                    <div
                        className={`premium-content-switcher`}
                        style={filterJsCss({
                            borderStyle: containerborder?.borderType,
                            borderColor: containerborder?.borderColor,
                            boxShadow: `${
                                containerBoxShadow?.horizontal || 0
                            }px ${containerBoxShadow?.vertical || 0}px ${
                                containerBoxShadow?.blur || 0
                            }px ${containerBoxShadow?.color} ${
                                containerBoxShadow?.position
                            }`,
                        })}
                    >
                        <div
                            className={`premium-content-switcher-toggle-${display}`}
                        >
                            {showLabel && (
                                <div className="premium-content-switcher-first-label">
                                    <RichText.Content
                                        tagName={labelTag.toLowerCase()}
                                        className={`premium-content-switcher-${display}-editing`}
                                        value={firstLabel}
                                        style={filterJsCss({
                                            margin: 0,
                                            color: labelStyles?.firstLabelColor,
                                            background:
                                                labelStyles?.firstLabelBGColor,
                                            borderStyle:
                                                firstLabelborder?.borderType,
                                            borderColor:
                                                firstLabelborder?.borderColor,
                                            boxShadow: `${
                                                firstLabelBoxShadow?.horizontal ||
                                                0
                                            }px ${
                                                firstLabelBoxShadow?.vertical ||
                                                0
                                            }px ${
                                                firstLabelBoxShadow?.blur || 0
                                            }px ${firstLabelBoxShadow?.color} ${
                                                firstLabelBoxShadow?.position
                                            }`,
                                            textShadow: `${
                                                firstLabelShadow?.horizontal ||
                                                0
                                            }px ${
                                                firstLabelShadow?.vertical || 0
                                            }px ${
                                                firstLabelShadow?.blur || 0
                                            }px ${firstLabelShadow?.color}`,
                                        })}
                                    />
                                </div>
                            )}
                            <div className="premium-content-switcher-toggle-switch">
                                <label
                                    className={`premium-content-switcher-toggle-switch-label`}
                                >
                                    <input
                                        type="checkbox"
                                        className={`premium-content-switcher-toggle-switch-input ${blockId}`}
                                    />
                                    <span className="premium-content-switcher-toggle-switch-slider round"></span>
                                </label>
                            </div>
                            {showLabel && (
                                <div className="premium-content-switcher-second-label">
                                    <RichText.Content
                                        tagName={labelTag.toLowerCase()}
                                        className={`premium-content-switcher-${display}-editing`}
                                        value={secondLabel}
                                        style={filterJsCss({
                                            margin: 0,
                                            color: labelStyles?.secondLabelColor,
                                            background:
                                                labelStyles?.secondLabelBGColor,
                                            borderStyle:
                                                secondLabelborder?.borderType,
                                            borderColor:
                                                secondLabelborder?.borderColor,
                                            boxShadow: `${
                                                secondLabelBoxShadow?.horizontal ||
                                                0
                                            }px ${
                                                secondLabelBoxShadow?.vertical ||
                                                0
                                            }px ${
                                                secondLabelBoxShadow?.blur || 0
                                            }px ${
                                                secondLabelBoxShadow?.color
                                            } ${
                                                secondLabelBoxShadow?.position
                                            }`,
                                            textShadow: `${
                                                secondLabelShadow?.horizontal ||
                                                0
                                            }px ${
                                                secondLabelShadow?.vertical || 0
                                            }px ${
                                                secondLabelShadow?.blur || 0
                                            }px ${secondLabelShadow?.color}`,
                                        })}
                                    />
                                </div>
                            )}
                        </div>
                        <div className={`premium-content-switcher-list`}>
                            <div
                                className="premium-content-switcher-two-content"
                                style={{ display: "none" }}
                            >
                                <InnerBlocks.Content
                                    template={[
                                        ["premium/switcher-child"],
                                        ["premium/switcher-child"],
                                    ]}
                                    templateLock="all"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            );
        },
    },
];

export default deprecated;
