/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { RichText, useBlockProps } from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import { DefaultImage } from "@pbg/components";
import { filterJsCss } from "@pbg/helpers";

const onChangeVideoURLOld = (type, URL, privacyMode) => {
    let videoUrl;
    if (URL) {
        switch (type) {
            case "youtube":
                if (URL.startsWith("http")) {
                    videoUrl = URL.replace("watch?v=", "embed/");
                    if (privacyMode) {
                        videoUrl = videoUrl.replace(".com", "-nocookie.com");
                    }
                } else {
                    videoUrl =
                        `https://www.youtube${
                            privacyMode ? "-nocookie" : ""
                        }.com/embed/` + URL;
                }
                break;
            case "vimeo":
                if (URL.startsWith("http")) {
                    videoUrl = URL.replace(
                        "vimeo.com/",
                        "player.vimeo.com/video/",
                    );
                } else {
                    videoUrl = "https://player.vimeo.com/video/" + URL;
                }
                break;
            case "daily":
                if (URL.startsWith("http")) {
                    videoUrl = URL.replace("video/", "embed/video/");
                } else {
                    videoUrl = "https://dailymotion.com/embed/video/" + URL;
                }
                break;
        }
        return videoUrl;
    }
};

let v10Attributes = {
    blockId: {
        type: "string",
    },
    borderBoxUpdated: {
        type: "boolean",
        default: false,
    },
    videoBoxId: {
        type: "string",
    },
    videoType: {
        type: "string",
        default: "youtube",
    },
    videoURL: {
        type: "string",
    },
    videoID: {
        type: "string",
    },
    autoPlay: {
        type: "boolean",
        default: false,
    },
    loop: {
        type: "boolean",
        default: false,
    },
    controls: {
        type: "boolean",
        default: true,
    },
    mute: {
        type: "boolean",
        default: false,
    },
    overlay: {
        type: "boolean",
        default: false,
    },
    videoDesc: {
        type: "boolean",
    },
    playIcon: {
        type: "boolean",
        default: true,
    },
    playLeft: {
        type: "number",
        isStyle: true,
    },
    classMigrate: {
        type: "boolean",
        default: false,
    },
    ratioValue: {
        type: "string",
        default: "169",
        isStyle: true,
    },
    overlayStyles: {
        type: "array",
        default: [
            {
                overlayImgID: "",
                overlayImgURL: "",
            },
        ],
        isStyle: true,
    },
    playStyles: {
        type: "array",
        default: [
            {
                playTop: "",
                playSize: "",
                playColor: "",
                playBack: "",
                playOpacity: 1,
                playHoverColor: "",
                playHoverBackColor: "",
            },
        ],
        isStyle: true,
    },
    descStyles: {
        type: "array",
        default: [
            {
                videoDescText: "",
                videoDescBorderRadius: "",
                descLeft: "",
                descTop: "",
                videoDescColor: "",
                videoDescBack: "",
                videoDescOpacity: 1,
            },
        ],
        isStyle: true,
    },
    videoDescTypography: {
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
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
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
    playBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
            borderRadius: {
                Desktop: {
                    top: "100",
                    right: "100",
                    bottom: "100",
                    left: "100",
                },
                Tablet: {
                    top: "100",
                    right: "100",
                    bottom: "100",
                    left: "100",
                },
                Mobile: {
                    top: "100",
                    right: "100",
                    bottom: "100",
                    left: "100",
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
    boxBorder: {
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
    playPadding: {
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
    descPadding: {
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
    descShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: 10,
            horizontal: "0",
            vertical: "0",
        },
        isStyle: true,
    },
    boxShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: 10,
            horizontal: "0",
            vertical: "0",
            position: " ",
        },
        isStyle: true,
    },
    overlayFilter: {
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
    verticalPos: {
        type: "object",
        default: {
            Desktop: "65",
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
    uploadCaption: {
        type: "string",
        default: "",
    },
    caption: {
        type: "string",
        default: "",
    },
    description: {
        type: "string",
        default: "",
    },
    captionPadding: {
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
    captionShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: 10,
            horizontal: "0",
            vertical: "0",
        },
        isStyle: true,
    },
    videoCaptionTypography: {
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
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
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
    captionBackColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    captionColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
};

const deprecatedAttributes_2_2_4 = {
    blockId: {
        type: "string",
    },
    borderBoxUpdated: {
        type: "boolean",
        default: false,
    },
    videoBoxId: {
        type: "string",
    },
    videoType: {
        type: "string",
        default: "youtube",
    },
    videoURL: {
        type: "string",
    },
    videoID: {
        type: "string",
    },
    autoPlay: {
        type: "boolean",
        default: false,
    },
    loop: {
        type: "boolean",
        default: false,
    },
    controls: {
        type: "boolean",
        default: true,
    },
    mute: {
        type: "boolean",
        default: false,
    },
    overlay: {
        type: "boolean",
        default: true,
    },
    videoDesc: {
        type: "boolean",
    },
    playIcon: {
        type: "boolean",
        default: true,
    },
    playLeft: {
        type: "number",
        isStyle: true,
    },
    classMigrate: {
        type: "boolean",
        default: false,
    },
    ratioValue: {
        type: "string",
        default: "169",
        isStyle: true,
    },
    overlayStyles: {
        type: "array",
        default: [
            {
                overlayImgID: "",
                overlayImgURL: "",
            },
        ],
        isStyle: true,
    },
    playStyles: {
        type: "array",
        default: [
            {
                playTop: "",
                playSize: "",
                playColor: "",
                playBack: "",
                playOpacity: 1,
                playHoverColor: "",
                playHoverBackColor: "",
            },
        ],
        isStyle: true,
    },
    descStyles: {
        type: "array",
        default: [
            {
                videoDescText: "",
                videoDescBorderRadius: "",
                descLeft: "",
                descTop: "",
                videoDescColor: "",
                videoDescBack: "",
                videoDescOpacity: 1,
            },
        ],
        isStyle: true,
    },
    videoDescTypography: {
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
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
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
    playBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
            borderRadius: {
                Desktop: {
                    top: "100",
                    right: "100",
                    bottom: "100",
                    left: "100",
                },
                Tablet: {
                    top: "100",
                    right: "100",
                    bottom: "100",
                    left: "100",
                },
                Mobile: {
                    top: "100",
                    right: "100",
                    bottom: "100",
                    left: "100",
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
    boxBorder: {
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
    playPadding: {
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
    descPadding: {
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
    descShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: 10,
            horizontal: "0",
            vertical: "0",
        },
        isStyle: true,
    },
    boxShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: 10,
            horizontal: "0",
            vertical: "0",
            position: " ",
        },
        isStyle: true,
    },
    overlayFilter: {
        type: "object",
        default: {
            contrast: "",
            blur: "0",
            bright: "100",
            saturation: "100",
            hue: "0",
        },
        isStyle: true,
    },
    verticalPos: {
        type: "object",
        default: {
            Desktop: "65",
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
    uploadCaption: {
        type: "string",
        default: "",
    },
    caption: {
        type: "string",
        default: "",
    },
    description: {
        type: "string",
        default: "",
    },
    captionPadding: {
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
    captionShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: 10,
            horizontal: "0",
            vertical: "0",
        },
        isStyle: true,
    },
    videoCaptionTypography: {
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
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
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
    captionBackColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    captionColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
};

const deprecatedAttributes_2_2_20 = {
    blockId: {
        type: "string",
    },
    borderBoxUpdated: {
        type: "boolean",
        default: false,
    },
    videoBoxId: {
        type: "string",
    },
    videoType: {
        type: "string",
        default: "youtube",
    },
    videoURL: {
        type: "string",
    },
    videoID: {
        type: "string",
    },
    autoPlay: {
        type: "boolean",
        default: false,
    },
    loop: {
        type: "boolean",
        default: false,
    },
    controls: {
        type: "boolean",
        default: true,
    },
    mute: {
        type: "boolean",
        default: false,
    },
    playInline: {
        type: "boolean",
        default: false,
    },
    overlay: {
        type: "boolean",
        default: false,
    },
    videoDesc: {
        type: "boolean",
    },
    playIcon: {
        type: "boolean",
        default: true,
    },
    playLeft: {
        type: "number",
        isStyle: true,
    },
    classMigrate: {
        type: "boolean",
        default: false,
    },
    ratioValue: {
        type: "string",
        default: "169",
        isStyle: true,
    },
    overlayStyles: {
        type: "array",
        default: [
            {
                overlayImgID: "",
                overlayImgURL: "",
            },
        ],
        isStyle: true,
    },
    playStyles: {
        type: "array",
        default: [
            {
                playTop: "",
                playSize: "",
                playColor: "",
                playBack: "",
                playOpacity: 1,
                playHoverColor: "",
                playHoverBackColor: "",
            },
        ],
        isStyle: true,
    },
    descStyles: {
        type: "array",
        default: [
            {
                videoDescText: "",
                videoDescBorderRadius: "",
                descLeft: "",
                descTop: "",
                videoDescColor: "",
                videoDescBack: "",
                videoDescOpacity: 1,
            },
        ],
        isStyle: true,
    },
    videoDescTypography: {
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
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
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
    playBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
            borderRadius: {
                Desktop: {
                    top: "100",
                    right: "100",
                    bottom: "100",
                    left: "100",
                },
                Tablet: {
                    top: "100",
                    right: "100",
                    bottom: "100",
                    left: "100",
                },
                Mobile: {
                    top: "100",
                    right: "100",
                    bottom: "100",
                    left: "100",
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
    boxBorder: {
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
    playPadding: {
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
    descPadding: {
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
    descShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: 10,
            horizontal: "0",
            vertical: "0",
        },
        isStyle: true,
    },
    boxShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: 10,
            horizontal: "0",
            vertical: "0",
            position: " ",
        },
        isStyle: true,
    },
    overlayFilter: {
        type: "object",
        default: {
            contrast: "",
            blur: "0",
            bright: "100",
            saturation: "100",
            hue: "0",
        },
        isStyle: true,
    },
    verticalPos: {
        type: "object",
        default: {
            Desktop: "65",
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
    uploadCaption: {
        type: "string",
        default: "",
    },
    caption: {
        type: "string",
        default: "",
    },
    description: {
        type: "string",
        default: "",
    },
    captionPadding: {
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
    captionShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: 10,
            horizontal: "0",
            vertical: "0",
        },
        isStyle: true,
    },
    videoCaptionTypography: {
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
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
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
    captionBackColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    captionColor: {
        type: "string",
        default: "",
        isStyle: true,
    },
    privacyMode: {
        type: "boolean",
        default: false,
    },
    hoverEffect: {
        type: "string",
        default: "none",
        isStyle: true,
    },
    thumbnailSize: {
        type: "string",
        default: "maxresdefault",
    },
    thumbnailSrc: {
        type: "string",
        default: "",
    },
};

const deprecatedContent = [
    {
        attributes: deprecatedAttributes_2_2_20,
        save: (props) => {
            const { className } = props;

            const {
                blockId,
                videoType,
                videoURL,
                autoPlay,
                loop,
                controls,
                mute,
                playInline,
                overlay,
                playIcon,
                playLeft,
                ratioValue,
                overlayStyles,
                playStyles,
                descStyles,
                playBorder,
                boxBorder,
                descShadow,
                boxShadow,
                overlayFilter,
                caption,
                uploadCaption,
                captionBackColor,
                captionColor,
                captionShadow,
                description,
                privacyMode,
                hoverEffect,
                thumbnailSrc,
            } = props.attributes;

            const loopVideo = () => {
                if (videoURL && "youtube" === videoType) {
                    if (
                        videoURL.startsWith("http") ||
                        videoURL.startsWith("https")
                    ) {
                        return loop
                            ? `1&playlist=${videoURL.replace(
                                  `https://www.youtube${
                                      privacyMode ? "-nocookie.com" : ".com"
                                  }/watch?v=`,
                                  "",
                              )}`
                            : "0";
                    } else {
                        return loop ? `1&playlist=${videoURL}` : "0";
                    }
                } else {
                    return loop ? "1" : "0";
                }
            };

            return (
                videoURL && (
                    <div
                        {...useBlockProps.save({
                            className: clsx(
                                className,
                                "premium-video-box",
                                `${blockId} video-overlay-${overlay} premium-aspect-ratio-${ratioValue}`,
                            ),
                        })}
                        data-type={videoType}
                        data-overlay={overlay}
                        style={filterJsCss({
                            borderStyle: boxBorder.borderType,
                            borderColor: boxBorder.borderColor,
                            boxShadow: `${boxShadow.horizontal || 0}px ${
                                boxShadow.vertical || 0
                            }px ${boxShadow.blur || 10}px ${boxShadow.color} ${
                                boxShadow.position
                            }`,
                        })}
                    >
                        <div className={`premium-video-box__container`}>
                            <div className={`premium-video-box-inner-wrap`}>
                                <div
                                    className={`premium-video-box-video-container`}
                                    data-src={
                                        "self" !== videoType
                                            ? `${onChangeVideoURLOld(
                                                  videoType,
                                                  videoURL,
                                                  privacyMode,
                                              )}?autoplay=${
                                                  overlay ? 0 : autoPlay
                                              }&loop=${loopVideo()}&mute${
                                                  "vimeo" == videoType
                                                      ? "d"
                                                      : ""
                                              }=${mute}&rel="0"&controls=${
                                                  controls ? "1" : "0"
                                              }`
                                            : videoURL
                                    }
                                >
                                    {"self" === videoType && (
                                        <video
                                            src={videoURL}
                                            loop={loop ? true : false}
                                            muted={mute ? true : false}
                                            autoPlay={
                                                overlay ? false : autoPlay
                                            }
                                            controls={controls ? true : false}
                                            playsInline={playInline}
                                        />
                                    )}
                                </div>
                                {overlay && overlayStyles[0].overlayImgURL ? (
                                    <div
                                        className={`premium-video-box__overlay ${hoverEffect}`}
                                        style={filterJsCss({
                                            backgroundImage: `url('${overlayStyles[0].overlayImgURL}')`,
                                            filter: `brightness( ${overlayFilter.bright}% ) contrast( ${overlayFilter.contrast}% ) saturate( ${overlayFilter.saturation}% ) blur( ${overlayFilter.blur}px ) hue-rotate( ${overlayFilter.hue}deg )`,
                                        })}
                                    />
                                ) : (
                                    <div
                                        className={`premium-video-box__overlay-image premium-video-box__overlay ${hoverEffect}`}
                                        style={{
                                            backgroundImage: `url('${thumbnailSrc}')`,
                                            filter: `brightness( ${overlayFilter.bright}% ) contrast( ${overlayFilter.contrast}% ) saturate( ${overlayFilter.saturation}% ) blur( ${overlayFilter.blur}px ) hue-rotate( ${overlayFilter.hue}deg )`,
                                        }}
                                    />
                                )}
                                {overlay &&
                                    playIcon &&
                                    !overlayStyles[0].overlayImgURL && (
                                        <DefaultImage
                                            className={`premium-video-box-image-container-block ${hoverEffect}`}
                                        />
                                    )}
                                {/* {overlay && playIcon && ( */}
                                <div
                                    className={`premium-video-box__play`}
                                    style={filterJsCss({
                                        top: playStyles[0].playTop + "%",
                                        left: playLeft + "%",
                                        color: playStyles[0].playColor,
                                        backgroundColor: playStyles[0].playBack,
                                        borderStyle: playBorder.borderType,
                                        borderColor: playBorder.borderColor,
                                    })}
                                >
                                    <svg
                                        className="premium-video-box__play_icon"
                                        fill="#000000"
                                        height="800px"
                                        width="800px"
                                        version="1.1"
                                        id="Layer_1"
                                        xmlns="http://www.w3.org/2000/svg"
                                        xlink="http://www.w3.org/1999/xlink"
                                        viewBox="0 0 330 330"
                                        space="preserve"
                                    >
                                        <path
                                            id="XMLID_308_"
                                            d="M37.728,328.12c2.266,1.256,4.77,1.88,7.272,1.88c2.763,0,5.522-0.763,7.95-2.28l240-149.999 c4.386-2.741,7.05-7.548,7.05-12.72c0-5.172-2.664-9.979-7.05-12.72L52.95,2.28c-4.625-2.891-10.453-3.043-15.222-0.4 C32.959,4.524,30,9.547,30,15v300C30,320.453,32.959,325.476,37.728,328.12z"
                                        />
                                    </svg>
                                </div>
                                {/* )} */}
                                {description && (
                                    <div
                                        className={`premium-video-box__desc`}
                                        style={filterJsCss({
                                            backgroundColor:
                                                descStyles[0].videoDescBack,
                                            borderRadius:
                                                descStyles[0]
                                                    .videoDescBorderRadius,
                                            top: descStyles[0].descTop + "%",
                                            left: descStyles[0].descLeft + "%",
                                        })}
                                    >
                                        <RichText.Content
                                            tagName="span"
                                            className={`premium-video-box__desc_text`}
                                            value={description}
                                            style={filterJsCss({
                                                color: descStyles[0]
                                                    .videoDescColor,
                                                textShadow: `${descShadow.horizontal}px ${descShadow.vertical}px ${descShadow.blur}px ${descShadow.color}`,
                                            })}
                                        />
                                    </div>
                                )}
                            </div>
                        </div>

                        <div
                            className={`premium-video-box__caption`}
                            style={filterJsCss({
                                backgroundColor: captionBackColor,
                            })}
                        >
                            {"self" === videoType ? (
                                <RichText.Content
                                    tagName="span"
                                    className={`premium-video-box__caption_text`}
                                    value={uploadCaption}
                                    style={filterJsCss({
                                        color: captionColor,
                                        textShadow: `${captionShadow.horizontal}px ${captionShadow.vertical}px ${captionShadow.blur}px ${captionShadow.color}`,
                                    })}
                                />
                            ) : (
                                <RichText.Content
                                    tagName="span"
                                    className={`premium-video-box__caption_text`}
                                    value={caption}
                                    style={filterJsCss({
                                        color: captionColor,
                                        textShadow: `${captionShadow.horizontal}px ${captionShadow.vertical}px ${captionShadow.blur}px ${captionShadow.color}`,
                                    })}
                                />
                            )}
                        </div>
                    </div>
                )
            );
        },
    },
    {
        attributes: deprecatedAttributes_2_2_4,
        isEligible: (attributes) => {
            const attributeChecks = [
                attributes.privacyMode,
                attributes.hoverEffect,
                attributes.thumbnailSize,
                attributes.thumbnailSrc,
            ];

            return attributeChecks.every((attr) => typeof attr === "undefined");
        },
        migrate: (attributes) => {
            let newAttributes = {
                privacyMode: false,
                hoverEffect: "none",
                thumbnailSize: "maxresdefault",
                thumbnailSrc: "",
            };
            return Object.assign(attributes, newAttributes);
        },
        save: (props) => {
            const { className } = props;

            const {
                blockId,
                videoType,
                videoURL,
                autoPlay,
                loop,
                controls,
                mute,
                overlay,
                playIcon,
                playLeft,
                ratioValue,
                overlayStyles,
                playStyles,
                descStyles,
                playBorder,
                boxBorder,
                descShadow,
                boxShadow,
                overlayFilter,
                caption,
                uploadCaption,
                captionBackColor,
                captionColor,
                captionShadow,
                description,
            } = props.attributes;

            const loopVideo = () => {
                if (videoURL && "youtube" === videoType) {
                    if (
                        videoURL.startsWith("http") ||
                        videoURL.startsWith("https")
                    ) {
                        return loop
                            ? `1&playlist=${videoURL.replace(
                                  "https://www.youtube.com/watch?v=",
                                  "",
                              )}`
                            : "0";
                    } else {
                        return loop ? `1&playlist=${videoURL}` : "0";
                    }
                } else {
                    return loop ? "1" : "0";
                }
            };

            return (
                videoURL && (
                    <div
                        {...useBlockProps.save({
                            className: clsx(
                                className,
                                "premium-video-box",
                                `${blockId} video-overlay-${overlay} premium-aspect-ratio-${ratioValue}`,
                            ),
                        })}
                        data-type={videoType}
                        style={filterJsCss({
                            borderStyle: boxBorder.borderType,
                            borderColor: boxBorder.borderColor,
                            boxShadow: `${boxShadow.horizontal || 0}px ${
                                boxShadow.vertical || 0
                            }px ${boxShadow.blur || 10}px ${boxShadow.color} ${
                                boxShadow.position
                            }`,
                        })}
                    >
                        <div className={`premium-video-box__container`}>
                            <div>
                                <div className={`premium-video-box-inner-wrap`}>
                                    <div
                                        className={`premium-video-box-video-container`}
                                    >
                                        {"self" !== videoType && (
                                            <iframe
                                                src={`${onChangeVideoURLOld(
                                                    videoType,
                                                    videoURL,
                                                )}?autoplay=${
                                                    overlay ? 0 : autoPlay
                                                }&loop=${loopVideo()}&mute${
                                                    "vimeo" == videoType
                                                        ? "d"
                                                        : ""
                                                }=${mute}&rel="0"&controls=${
                                                    controls ? "1" : "0"
                                                }`}
                                                frameborder="0"
                                                gesture="media"
                                                allow="encrypted-media;  autoplay;"
                                                allowfullscreen
                                            />
                                        )}
                                        {"self" === videoType && (
                                            <video
                                                src={videoURL}
                                                loop={loop ? true : false}
                                                muted={mute ? true : false}
                                                autoPlay={
                                                    overlay ? false : autoPlay
                                                }
                                                controls={
                                                    controls ? true : false
                                                }
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                        {overlay && overlayStyles[0].overlayImgURL && (
                            <div
                                className={`premium-video-box__overlay`}
                                style={filterJsCss({
                                    backgroundImage: `url('${overlayStyles[0].overlayImgURL}')`,
                                    filter: `brightness( ${overlayFilter.bright}% ) contrast( ${overlayFilter.contrast}% ) saturate( ${overlayFilter.saturation}% ) blur( ${overlayFilter.blur}px ) hue-rotate( ${overlayFilter.hue}deg )`,
                                })}
                            />
                        )}
                        {overlay &&
                            playIcon &&
                            !overlayStyles[0].overlayImgURL && (
                                <DefaultImage className="premium-video-box-image-container-block" />
                            )}
                        {overlay && playIcon && (
                            <div
                                className={`premium-video-box__play`}
                                style={filterJsCss({
                                    top: playStyles[0].playTop + "%",
                                    left: playLeft + "%",
                                    color: playStyles[0].playColor,
                                    backgroundColor: playStyles[0].playBack,
                                    borderStyle: playBorder.borderType,
                                    borderColor: playBorder.borderColor,
                                })}
                            >
                                <i
                                    className={`premium-video-box__play_icon dashicons dashicons-controls-play`}
                                    style={filterJsCss({
                                        fontSize: playStyles[0].playSize + "px",
                                    })}
                                />
                            </div>
                        )}
                        {description && (
                            <div
                                className={`premium-video-box__desc`}
                                style={filterJsCss({
                                    backgroundColor:
                                        descStyles[0].videoDescBack,
                                    borderRadius:
                                        descStyles[0].videoDescBorderRadius,
                                    top: descStyles[0].descTop + "%",
                                    left: descStyles[0].descLeft + "%",
                                })}
                            >
                                <RichText.Content
                                    tagName="span"
                                    className={`premium-video-box__desc_text`}
                                    value={description}
                                    style={filterJsCss({
                                        color: descStyles[0].videoDescColor,
                                        textShadow: `${descShadow.horizontal}px ${descShadow.vertical}px ${descShadow.blur}px ${descShadow.color}`,
                                    })}
                                />
                            </div>
                        )}
                        <div
                            className={`premium-video-box__caption`}
                            style={filterJsCss({
                                backgroundColor: captionBackColor,
                            })}
                        >
                            {"self" === videoType ? (
                                <RichText.Content
                                    tagName="span"
                                    className={`premium-video-box__caption_text`}
                                    value={uploadCaption}
                                    style={filterJsCss({
                                        color: captionColor,
                                        textShadow: `${captionShadow.horizontal}px ${captionShadow.vertical}px ${captionShadow.blur}px ${captionShadow.color}`,
                                    })}
                                />
                            ) : (
                                <RichText.Content
                                    tagName="span"
                                    className={`premium-video-box__caption_text`}
                                    value={caption}
                                    style={filterJsCss({
                                        color: captionColor,
                                        textShadow: `${captionShadow.horizontal}px ${captionShadow.vertical}px ${captionShadow.blur}px ${captionShadow.color}`,
                                    })}
                                />
                            )}
                        </div>
                    </div>
                )
            );
        },
    },
    {
        attributes: v10Attributes,
        save: (props) => {
            const { className } = props;

            const {
                blockId,
                videoType,
                videoURL,
                autoPlay,
                loop,
                controls,
                mute,
                overlay,
                playIcon,
                playLeft,

                ratioValue,
                overlayStyles,
                playStyles,
                descStyles,
                playBorder,
                boxBorder,
                descShadow,
                boxShadow,
                overlayFilter,
                caption,
                uploadCaption,
                captionBackColor,
                captionColor,
                captionShadow,
                description,
            } = props.attributes;

            const loopVideo = () => {
                if (videoURL && "youtube" === videoType) {
                    if (
                        videoURL.startsWith("http") ||
                        videoURL.startsWith("https")
                    ) {
                        return loop
                            ? `1&playlist=${videoURL.replace(
                                  "https://www.youtube.com/watch?v=",
                                  "",
                              )}`
                            : "0";
                    } else {
                        return loop ? `1&playlist=${videoURL}` : "0";
                    }
                } else {
                    return loop ? "1" : "0";
                }
            };

            return (
                videoURL && (
                    <div
                        className={clsx(
                            className,
                            "premium-video-box",
                            `${blockId} video-overlay-${overlay} premium-aspect-ratio-${ratioValue}`,
                        )}
                        data-type={videoType}
                        style={filterJsCss({
                            borderStyle: boxBorder.borderType,
                            borderColor: boxBorder.borderColor,
                            boxShadow: `${boxShadow.horizontal || 0}px ${
                                boxShadow.vertical || 0
                            }px ${boxShadow.blur || 10}px ${boxShadow.color} ${
                                boxShadow.position
                            }`,
                        })}
                    >
                        <div className={`premium-video-box__container`}>
                            <div>
                                <div className={`premium-video-box-inner-wrap`}>
                                    <div
                                        className={`premium-video-box-video-container`}
                                    >
                                        {"self" !== videoType && (
                                            <iframe
                                                src={`${onChangeVideoURLOld(
                                                    videoType,
                                                    videoURL,
                                                )}?autoplay=${
                                                    overlay ? 0 : autoPlay
                                                }&loop=${loopVideo()}&mute${
                                                    "vimeo" == videoType
                                                        ? "d"
                                                        : ""
                                                }=${mute}&rel="0"&controls=${
                                                    controls ? "1" : "0"
                                                }`}
                                                frameborder="0"
                                                gesture="media"
                                                allow="encrypted-media;  autoplay;"
                                                allowfullscreen
                                            />
                                        )}
                                        {"self" === videoType && (
                                            <video
                                                src={videoURL}
                                                loop={loop ? true : false}
                                                muted={mute ? true : false}
                                                autoPlay={
                                                    overlay ? false : autoPlay
                                                }
                                                controls={
                                                    controls ? true : false
                                                }
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                        {overlay && overlayStyles[0].overlayImgURL && (
                            <div
                                className={`premium-video-box__overlay`}
                                style={filterJsCss({
                                    backgroundImage: `url('${overlayStyles[0].overlayImgURL}')`,
                                    filter: `brightness( ${overlayFilter.bright}% ) contrast( ${overlayFilter.contrast}% ) saturate( ${overlayFilter.saturation}% ) blur( ${overlayFilter.blur}px ) hue-rotate( ${overlayFilter.hue}deg )`,
                                })}
                            />
                        )}
                        {overlay &&
                            playIcon &&
                            !overlayStyles[0].overlayImgURL && (
                                <DefaultImage className="premium-video-box-image-container-block" />
                            )}
                        {overlay && playIcon && (
                            <div
                                className={`premium-video-box__play`}
                                style={filterJsCss({
                                    top: playStyles[0].playTop + "%",
                                    left: playLeft + "%",
                                    color: playStyles[0].playColor,
                                    backgroundColor: playStyles[0].playBack,
                                    borderStyle: playBorder.borderType,
                                    borderColor: playBorder.borderColor,
                                })}
                            >
                                <i
                                    className={`premium-video-box__play_icon dashicons dashicons-controls-play`}
                                    style={filterJsCss({
                                        fontSize: playStyles[0].playSize + "px",
                                    })}
                                />
                            </div>
                        )}
                        {description && (
                            <div
                                className={`premium-video-box__desc`}
                                style={filterJsCss({
                                    backgroundColor:
                                        descStyles[0].videoDescBack,
                                    borderRadius:
                                        descStyles[0].videoDescBorderRadius,
                                    top: descStyles[0].descTop + "%",
                                    left: descStyles[0].descLeft + "%",
                                })}
                            >
                                <RichText.Content
                                    tagName="span"
                                    className={`premium-video-box__desc_text`}
                                    value={description}
                                    style={filterJsCss({
                                        color: descStyles[0].videoDescColor,
                                        textShadow: `${descShadow.horizontal}px ${descShadow.vertical}px ${descShadow.blur}px ${descShadow.color}`,
                                    })}
                                />
                            </div>
                        )}
                        <div
                            className={`premium-video-box__caption`}
                            style={filterJsCss({
                                backgroundColor: captionBackColor,
                            })}
                        >
                            {"self" === videoType ? (
                                <RichText.Content
                                    tagName="span"
                                    className={`premium-video-box__caption_text`}
                                    value={uploadCaption}
                                    style={filterJsCss({
                                        color: captionColor,
                                        textShadow: `${captionShadow.horizontal}px ${captionShadow.vertical}px ${captionShadow.blur}px ${captionShadow.color}`,
                                    })}
                                />
                            ) : (
                                <RichText.Content
                                    tagName="span"
                                    className={`premium-video-box__caption_text`}
                                    value={caption}
                                    style={filterJsCss({
                                        color: captionColor,
                                        textShadow: `${captionShadow.horizontal}px ${captionShadow.vertical}px ${captionShadow.blur}px ${captionShadow.color}`,
                                    })}
                                />
                            )}
                        </div>
                    </div>
                )
            );
        },
    },
];

export default deprecatedContent;
