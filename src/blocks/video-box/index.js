/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { registerBlockType } from "@wordpress/blocks";

/**
 * Internal dependencies
 */
import { videoBox } from "../../../assets/js/minified/settings.min.js";
import edit from "./edit";
import save from "./save";
import deprecatedContent from "./deprecated";
import PBG_Block_Icons from "../../../assets/icons/block-icons";

registerBlockType("premium/video-box", {
    icon: PBG_Block_Icons.video_box,
    supports: {
        inserter: videoBox,
        PBGMetadata: true,
    },

    example: {
        attributes: {
            videoURL: "https://www.youtube.com/watch?v=FcTLMTyD2DU",
        },
    },
    edit: edit,
    save: save,
    deprecated: deprecatedContent,
});

/**
 * Function to generate embed URLs for YouTube, Vimeo, and Dailymotion videos.
 * @param {string} type - The video platform type (youtube, vimeo, daily).
 * @param {string} url - The input video URL or ID.
 * @param {boolean} privacyMode - Whether to use privacy-enhanced mode (where supported).
 * @returns {string} The generated embed URL or an empty string if invalid.
 */
const onChangeVideoURL = (type, url, privacyMode = false) => {
    if (typeof url !== "string" || !url.trim() || typeof type !== "string") {
        return "";
    }
    const trimmedURL = url.trim();
    const platform = type.toLowerCase();
    try {
        switch (platform) {
            case "youtube": {
                const domain = privacyMode
                    ? "www.youtube-nocookie.com"
                    : "www.youtube.com";
                let videoId = "";
                if (trimmedURL.startsWith("http")) {
                    const urlObj = new window.URL(trimmedURL);
                    videoId =
                        urlObj.searchParams.get("v") ||
                        urlObj.pathname.split("/").filter(Boolean).pop();
                } else {
                    videoId = trimmedURL;
                }
                return videoId ? `https://${domain}/embed/${videoId}` : "";
            }
            case "vimeo": {
                let videoId = "";
                if (trimmedURL.startsWith("http")) {
                    const urlObj = new window.URL(trimmedURL);
                    videoId = urlObj.pathname.split("/").filter(Boolean).pop();
                } else {
                    videoId = trimmedURL;
                }
                if (!videoId) return "";
                let videoUrl = `https://player.vimeo.com/video/${videoId}`;
                if (privacyMode) videoUrl += "?dnt=1";
                return videoUrl;
            }
            case "daily": {
                const customPlayerID = "player"; // This can be extended to be dynamic value as per global settings if needed
                const playerPath =
                    customPlayerID === "player"
                        ? `player.html?`
                        : `player/${customPlayerID}.html?`;
                let videoId = "";
                if (trimmedURL.startsWith("http")) {
                    const urlObj = new window.URL(trimmedURL);
                    videoId = urlObj.pathname
                        .replace("/video/", "")
                        .split("/")[0];
                } else {
                    videoId = trimmedURL;
                }
                return videoId
                    ? `https://geo.dailymotion.com/${playerPath}video=${videoId}`
                    : "";
            }
            default:
                return "";
        }
    } catch (error) {
        console.error("Error parsing video URL:", error);
        return "";
    }
};

export default onChangeVideoURL;
