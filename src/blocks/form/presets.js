/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";

/**
 * Internal dependencies
 */
import { attributes } from "../../../blocks-config/form/block.json";

export const buttonsPresets = [
    {
        attributes,
    },
    {
        defaultPresetAttributes: [
            { label: "buttonBackgroundPresets" },
            { label: "buttonBorder" },
            { label: "buttonBackgroundOptions" },
        ],
    },
    {
        value: "preset-1",
        label: __(" Fill Color"),
        attributes: [
            {
                label: "buttonBackgroundPresets",
                value: "",
            },
            {
                label: "buttonColors",
                value: {
                    text: "",
                    textHover: "",
                    backgroundHover: "",
                    borderHover: "",
                },
            },
            {
                label: "buttonBackgroundOptions",
                value: {
                    backgroundType: "solid",
                    backgroundColor: "var(--pbg-global-color1,#0085ba)",
                    backgroundImageID: "",
                    backgroundImageURL: "",
                    backgroundPosition: "center center",
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "cover",
                    fixed: false,
                    gradientLocationOne: "0",
                    gradientColorTwo: "",
                    gradientLocationTwo: "100",
                    gradientType: "linear",
                    gradientAngle: "180",
                    gradientPosition: "center center",
                },
            },
            {
                label: "buttonBorder",
                value: {
                    borderType: "none",
                    borderColor: ``,
                    borderWidth: {
                        Desktop: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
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
                    borderRadius: {
                        Desktop: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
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
            },
        ],
        icon: `<svg id="Layer_1" class="presets__btn_fill" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" width="103" height="37" viewBox="0 0 103 37"><defs></defs><title>fill-color</title><path id="Fill_Color" data-name="Fill Color" class="cls-1" d="M0,0V37H103V0ZM75,20H27.93V17H75Z"/></svg>`,
    },
    {
        value: "preset-2",
        label: __("Outline", ""),
        attributes: [
            {
                label: "buttonBackgroundPresets",
                value: "transparent",
            },
            {
                label: "buttonColors",
                value: {
                    text: `var(--pbg-global-color3,#333333)`,
                    textHover: "#fff",
                    backgroundHover: "var(--pbg-global-color1,#0085ba)",
                    borderHover: "",
                },
            },
            {
                label: "buttonBackgroundOptions",
                value: {
                    backgroundType: "transparent",
                    backgroundColor: "var(--pbg-global-color1,#0085ba)",
                    backgroundImageID: "",
                    backgroundImageURL: "",
                    backgroundPosition: "center center",
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "cover",
                    fixed: false,
                    gradientLocationOne: "0",
                    gradientColorTwo: "",
                    gradientLocationTwo: "100",
                    gradientType: "linear",
                    gradientAngle: "180",
                    gradientPosition: "center center",
                },
            },
            {
                label: "buttonBorder",
                value: {
                    borderType: "solid",
                    borderColor: `var(--pbg-global-color3,#333333)`,
                    borderWidth: {
                        Desktop: {
                            top: 1,
                            right: 1,
                            bottom: 1,
                            left: 1,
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
                    borderRadius: {
                        Desktop: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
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
            },
        ],
        icon: '<svg id="Layer_1" class="presets__btn_outline" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" width="103" height="37" viewBox="0 0 103 37"><defs></defs><title>outline</title><path id="Outline" class="cls-1" d="M102,1V36H1V1H102m1-1H0V37H103V0ZM75,20V17H28.06v3Z"/></svg>',
    },
    {
        value: "preset-5",
        label: __("Rounded Fill"),
        attributes: [
            {
                label: "buttonBackgroundPresets",
                value: "",
            },
            {
                label: "buttonColors",
                value: {
                    text: "",
                    textHover: "",
                    backgroundHover: "",
                    borderHover: "",
                },
            },
            {
                label: "buttonBackgroundOptions",
                value: {
                    backgroundType: "solid",
                    backgroundColor: "var(--pbg-global-color1,#0085ba)",
                    backgroundImageID: "",
                    backgroundImageURL: "",
                    backgroundPosition: "center center",
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "cover",
                    fixed: false,
                    gradientLocationOne: "0",
                    gradientColorTwo: "",
                    gradientLocationTwo: "100",
                    gradientType: "linear",
                    gradientAngle: "180",
                    gradientPosition: "center center",
                },
            },
            {
                label: "buttonBorder",
                value: {
                    borderType: "none",
                    borderColor: ``,
                    borderWidth: {
                        Desktop: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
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
                    borderRadius: {
                        Desktop: {
                            top: 15,
                            right: 15,
                            bottom: 15,
                            left: 15,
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
            },
        ],
        icon: '<svg id="Layer_1" class="presets__btn_fill" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" width="103" height="37" viewBox="0 0 103 37"><defs></defs><title>rounded-fill</title><path id="Rounded_Fill" data-name="Rounded Fill" class="cls-1" d="M96,0H7A7,7,0,0,0,0,7V30a7,7,0,0,0,7,7H96a7,7,0,0,0,7-7V7A7,7,0,0,0,96,0ZM75,20H28V17H75Z"/></svg>',
    },
    {
        value: "preset-6",
        label: __("Rounded Outline", ""),
        attributes: [
            {
                label: "buttonBackgroundPresets",
                value: "transparent",
            },
            {
                label: "buttonColors",
                value: {
                    text: `var(--pbg-global-color3,#333333)`,
                    textHover: "#fff",
                    backgroundHover: "var(--pbg-global-color1,#0085ba)",
                    borderHover: "",
                },
            },
            {
                label: "buttonBackgroundOptions",
                value: {
                    backgroundType: "transparent",
                    backgroundColor: "var(--pbg-global-color1,#0085ba)",
                    backgroundImageID: "",
                    backgroundImageURL: "",
                    backgroundPosition: "center center",
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "cover",
                    fixed: false,
                    gradientLocationOne: "0",
                    gradientColorTwo: "",
                    gradientLocationTwo: "100",
                    gradientType: "linear",
                    gradientAngle: "180",
                    gradientPosition: "center center",
                },
            },
            {
                label: "buttonBorder",
                value: {
                    borderType: "solid",
                    borderColor: `var(--pbg-global-color3,#333333)`,
                    borderWidth: {
                        Desktop: {
                            top: 1,
                            right: 1,
                            bottom: 1,
                            left: 1,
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
                    borderRadius: {
                        Desktop: {
                            top: 15,
                            right: 15,
                            bottom: 15,
                            left: 15,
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
            },
        ],
        icon: '<svg id="Layer_1" class="presets__btn_outline" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" width="103" height="37" viewBox="0 0 103 37"><defs></defs><title>rounded-outline</title><g id="Rounded_Outline" data-name="Rounded Outline"><path class="cls-1" d="M96,1a6,6,0,0,1,6,6V30a6,6,0,0,1-6,6H7a6,6,0,0,1-6-6V7A6,6,0,0,1,7,1H96m0-1H7A7,7,0,0,0,0,7V30a7,7,0,0,0,7,7H96a7,7,0,0,0,7-7V7a7,7,0,0,0-7-7Z"/><rect class="cls-1" x="50" y="-5" width="3" height="47" transform="translate(70 -33) rotate(90)"/></g></svg>',
    },
    {
        value: "preset-7",
        label: __("Circled Fill"),
        attributes: [
            {
                label: "buttonBackgroundPresets",
                value: "",
            },
            {
                label: "buttonColors",
                value: {
                    text: "",
                    textHover: "",
                    backgroundHover: "",
                    borderHover: "",
                },
            },
            {
                label: "buttonBackgroundOptions",
                value: {
                    backgroundType: "solid",
                    backgroundColor: "var(--pbg-global-color1,#0085ba)",
                    backgroundImageID: "",
                    backgroundImageURL: "",
                    backgroundPosition: "center center",
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "cover",
                    fixed: false,
                    gradientLocationOne: "0",
                    gradientColorTwo: "",
                    gradientLocationTwo: "100",
                    gradientType: "linear",
                    gradientAngle: "180",
                    gradientPosition: "center center",
                },
            },
            {
                label: "buttonBorder",
                value: {
                    borderType: "none",
                    borderColor: ``,
                    borderWidth: {
                        Desktop: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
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
                    borderRadius: {
                        Desktop: {
                            top: 30,
                            right: 30,
                            bottom: 30,
                            left: 30,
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
            },
        ],
        icon: '<svg id="Layer_1" class="presets__btn_fill" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" width="103" height="37" viewBox="0 0 103 37"><defs></defs><title>circled-fill</title><g id="Circled_Fill" data-name="Circled Fill"><path class="cls-1" d="M84.5,0h-66a18.5,18.5,0,0,0,0,37h66a18.5,18.5,0,0,0,0-37ZM75,20H28V17H75Z"/></g></svg>',
    },
    {
        value: "preset-8",
        label: __("Circled Outline", ""),
        attributes: [
            {
                label: "buttonBackgroundPresets",
                value: "transparent",
            },
            {
                label: "buttonColors",
                value: {
                    text: `var(--pbg-global-color3,#333333)`,
                    textHover: "#fff",
                    backgroundHover: "var(--pbg-global-color1,#0085ba)",
                    borderHover: "",
                },
            },
            {
                label: "buttonBackgroundOptions",
                value: {
                    backgroundType: "transparent",
                    backgroundColor: "var(--pbg-global-color1,#0085ba)",
                    backgroundImageID: "",
                    backgroundImageURL: "",
                    backgroundPosition: "center center",
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "cover",
                    fixed: false,
                    gradientLocationOne: "0",
                    gradientColorTwo: "",
                    gradientLocationTwo: "100",
                    gradientType: "linear",
                    gradientAngle: "180",
                    gradientPosition: "center center",
                },
            },
            {
                label: "buttonBorder",
                value: {
                    borderType: "solid",
                    borderColor: `var(--pbg-global-color3,#333333)`,
                    borderWidth: {
                        Desktop: {
                            top: 1,
                            right: 1,
                            bottom: 1,
                            left: 1,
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
                    borderRadius: {
                        Desktop: {
                            top: 30,
                            right: 30,
                            bottom: 30,
                            left: 30,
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
            },
        ],
        icon: '<svg id="Layer_1" class="presets__btn_outline" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" width="103" height="37" viewBox="0 0 103 37"><defs></defs><title>circled-outline</title><g id="Circled_Outline" data-name="Circled Outline"><path class="cls-1" d="M84.5,1a17.5,17.5,0,0,1,0,35h-66a17.5,17.5,0,0,1,0-35h66m0-1h-66A18.5,18.5,0,0,0,0,18.5H0A18.5,18.5,0,0,0,18.5,37h66A18.5,18.5,0,0,0,103,18.5h0A18.5,18.5,0,0,0,84.5,0Z"/><rect class="cls-1" x="50" y="-5" width="3" height="47" transform="translate(70 -33) rotate(90)"/></g></svg>',
    },
];

export const formPresets = [
    {
        attributes,
    },
    {
        defaultPresetAttributes: [
            { label: "inputsColors" },
            { label: "inputsBorder" },
        ],
    },
    {
        value: "preset-1",
        label: __(" Fill Color"),
        attributes: [
            {
                label: "inputsColors",
                value: {
                    text: "",
                    textHover: "",
                    textFocus: "",
                    background: "var(--pbg-global-color4, #e1e1e1)",
                    hoverBackground: "",
                    focusBackground: "",
                    borderHover: "",
                    borderFocus: "",
                    placeholder: "",
                    placeholderHover: "",
                    placeholderFocus: "",
                },
            },
            {
                label: "inputsBorder",
                value: {
                    borderType: "none",
                    borderColor: "",
                    borderWidth: {
                        Desktop: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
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
                },
            },
        ],
        icon: `<svg id="Layer_1" xmlns="http://www.w3.org/2000/svg" width="103" height="84" viewBox="0 0 103 84"><defs><style>.f-cls-1{fill:#ccc;}.f-cls-1,.f-cls-2{stroke-width:0px;}.f-cls-2{fill:#b7b7b7;}</style></defs><path class="f-cls-1" d="M102,1v82H1V1h101M103,0H0v84h103V0h0Z"/><g id="Fill_Color"><rect class="f-cls-2" x="9" y="9" width="85" height="10"/><rect class="f-cls-2" x="9" y="65" width="40" height="10"/><rect class="f-cls-2" x="9" y="27" width="85" height="30"/></g></svg>`,
    },
    {
        value: "preset-2",
        label: __("Outline"),
        attributes: [
            {
                label: "inputsColors",
                value: {
                    text: "",
                    textHover: "",
                    textFocus: "",
                    background: "",
                    hoverBackground: "",
                    focusBackground: "",
                    borderHover: "",
                    borderFocus: "",
                    placeholder: "",
                    placeholderHover: "",
                    placeholderFocus: "",
                },
            },
            {
                label: "inputsBorder",
                value: {
                    borderType: "solid",
                    borderColor: "var(--pbg-global-color4, #e1e1e1)",
                    borderWidth: {
                        Desktop: {
                            top: 1,
                            right: 1,
                            bottom: 1,
                            left: 1,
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
                },
            },
        ],
        icon: `<svg id="Layer_1" xmlns="http://www.w3.org/2000/svg" width="103" height="84" viewBox="0 0 103 84"><defs><style>.f-cls-1{fill:#ccc;}.f-cls-1,.f-cls-2{stroke-width:0px;}.f-cls-2{fill:#b7b7b7;}</style></defs><path class="f-cls-1" d="M102,1v82H1V1h101M103,0H0v84h103V0h0Z"/><g id="Outline"><path class="f-cls-2" d="M93,10v8H10v-8h83M94,9H9v10h85v-10h0Z"/><path class="f-cls-2" d="M48,66v8H10v-8h38M49,65H9v10h40v-10h0Z"/><path class="f-cls-2" d="M93,28v28H10v-28h83M94,27H9v30h85v-30h0Z"/></g></svg>`,
    },
    {
        value: "preset-3",
        label: __(" Fill Rounded"),
        attributes: [
            {
                label: "inputsColors",
                value: {
                    text: "",
                    textHover: "",
                    textFocus: "",
                    background: "var(--pbg-global-color4, #e1e1e1)",
                    hoverBackground: "",
                    focusBackground: "",
                    borderHover: "",
                    borderFocus: "",
                    placeholder: "",
                    placeholderHover: "",
                    placeholderFocus: "",
                },
            },
            {
                label: "inputsBorder",
                value: {
                    borderType: "none",
                    borderColor: "",
                    borderWidth: {
                        Desktop: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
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
                    borderRadius: {
                        Desktop: {
                            top: 30,
                            right: 30,
                            bottom: 30,
                            left: 30,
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
            },
        ],
        icon: `<svg id="Layer_1" xmlns="http://www.w3.org/2000/svg" width="103" height="84" viewBox="0 0 103 84"><defs><style>.f-cls-1{fill:#ccc;}.f-cls-1,.f-cls-2{stroke-width:0px;}.f-cls-2{fill:#b7b7b7;}</style></defs><path class="f-cls-1" d="M102,1v82H1V1h101M103,0H0v84h103V0h0Z"/><g id="Rounded_Fill"><rect class="f-cls-2" x="9" y="9" width="85" height="10" rx="5" ry="5"/><rect class="f-cls-2" x="9" y="65" width="40" height="10"/><rect class="f-cls-2" x="9" y="27" width="85" height="30" rx="5" ry="5"/></g></svg>`,
    },
    {
        value: "preset-4",
        label: __("Outline Rounded"),
        attributes: [
            {
                label: "inputsColors",
                value: {
                    text: "",
                    textHover: "",
                    textFocus: "",
                    background: "",
                    hoverBackground: "",
                    focusBackground: "",
                    borderHover: "",
                    borderFocus: "",
                    placeholder: "",
                    placeholderHover: "",
                    placeholderFocus: "",
                },
            },
            {
                label: "inputsBorder",
                value: {
                    borderType: "solid",
                    borderColor: "var(--pbg-global-color4, #e1e1e1)",
                    borderWidth: {
                        Desktop: {
                            top: 1,
                            right: 1,
                            bottom: 1,
                            left: 1,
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
                    borderRadius: {
                        Desktop: {
                            top: 30,
                            right: 30,
                            bottom: 30,
                            left: 30,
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
            },
        ],
        icon: `<svg id="Layer_1" xmlns="http://www.w3.org/2000/svg" width="103" height="84" viewBox="0 0 103 84"><defs><style>.f-cls-1{fill:#ccc;}.f-cls-1,.f-cls-2{stroke-width:0px;}.f-cls-2{fill:#b7b7b7;}</style></defs><path class="f-cls-1" d="M102,1v82H1V1h101M103,0H0v84h103V0h0Z"/><g id="Rounded_Outline"><path class="f-cls-2" d="M90,10c1.65,0,3,1.35,3,3v1c0,2.21-1.79,4-4,4H14c-2.21,0-4-1.79-4-4h0c0-2.21,1.79-4,4-4h76M90,9H14c-2.76,0-5,2.24-5,5h0c0,2.76,2.24,5,5,5h75c2.76,0,5-2.24,5-5v-1c0-2.21-1.79-4-4-4h0Z"/><path class="f-cls-2" d="M48,66v8H10v-8h38M49,65H9v10h40v-10h0Z"/><path class="f-cls-2" d="M90,28c1.65,0,3,1.35,3,3v21c0,2.21-1.79,4-4,4H14c-2.21,0-4-1.79-4-4v-20c0-2.21,1.79-4,4-4h76M90,27H14c-2.76,0-5,2.24-5,5v20c0,2.76,2.24,5,5,5h75c2.76,0,5-2.24,5-5v-21c0-2.21-1.79-4-4-4h0Z"/></g></svg>`,
    },
    {
        value: "preset-5",
        label: __("Underline"),
        attributes: [
            {
                label: "inputsColors",
                value: {
                    text: "",
                    textHover: "",
                    textFocus: "",
                    background: "",
                    hoverBackground: "",
                    focusBackground: "",
                    borderHover: "",
                    borderFocus: "",
                    placeholder: "",
                    placeholderHover: "",
                    placeholderFocus: "",
                },
            },
            {
                label: "inputsBorder",
                value: {
                    borderType: "solid",
                    borderColor: "var(--pbg-global-color4, #e1e1e1)",
                    borderWidth: {
                        Desktop: {
                            top: 0,
                            right: 0,
                            bottom: 1,
                            left: 0,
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
                    borderRadius: {
                        Desktop: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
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
            },
        ],
        icon: `<svg id="Layer_1" xmlns="http://www.w3.org/2000/svg" width="103" height="84" viewBox="0 0 103 84"><defs><style>.f-cls-1{fill:#ccc;}.f-cls-1,.f-cls-2,.f-cls-3{stroke-width:0px;}.f-cls-2{fill:#b7b7b7;}.f-cls-3{fill:#e6e6e6;}</style></defs><path class="f-cls-1" d="M102,1v82H1V1h101M103,0H0v84h103V0h0Z"/><g id="Underline"><rect class="f-cls-3" x="9" y="9" width="85" height="10"/><rect class="f-cls-2" x="9" y="18" width="85" height="1"/><rect class="f-cls-3" x="9" y="27" width="85" height="30"/><rect class="f-cls-2" x="9" y="65" width="40" height="10"/><rect class="f-cls-2" x="9" y="56" width="85" height="1"/></g></svg>`,
    },
];
