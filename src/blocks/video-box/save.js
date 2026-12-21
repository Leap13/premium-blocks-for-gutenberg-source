/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * Internal dependencies
 */
import onChangeVideoURL from "./index";
import { DefaultImage } from "@pbg/components";

/**
 * WordPress dependencies
 */
import { useBlockProps, RichText } from "@wordpress/block-editor";

const save = (props) => {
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
        ratioValue,
        overlayStyles,
        caption,
        uploadCaption,
        description,
        privacyMode,
        hoverEffect,
        thumbnailSrc,
    } = props.attributes;

    const loopVideo = () => {
        if (!loop) {
            return "0";
        }

        if ("youtube" === videoType) {
            try {
                if (videoURL.startsWith("http")) {
                    const urlObj = new window.URL(videoURL.trim());
                    const videoId =
                        urlObj.searchParams.get("v") ||
                        urlObj.pathname.split("/").pop();
                    return videoId ? `1&playlist=${videoId}` : "1";
                } else {
                    return `1&playlist=${videoURL}`;
                }
            } catch (error) {
                console.error("Error processing YouTube loop:", error);
                return "1";
            }
        }

        return "1";
    };

    const videoSrc = onChangeVideoURL(videoType, videoURL, privacyMode);

    const separator = videoSrc.includes("?") ? "&" : "?";

    const muteParam = "vimeo" === videoType ? "muted" : "mute";

    const youtubeParams = [
        `autoplay=${autoPlay ? 1 : 0}`,
        `loop=${loopVideo()}`,
        `mute=${mute ? 1 : 0}`,
        `rel=0`,
        `controls=${controls ? 1 : 0}`,
        `playsinline=${playInline ? 1 : 0}`,
    ].join("&");

    const vimeoDailyParams = [
        `autoplay=${autoPlay}`,
        `loop=${loop}`,
        `${muteParam}=${mute}`,
        `controls=${controls}`,
        `playsinline=${playInline}`,
    ].join("&");

    const dataSrc =
        videoURL &&
        `${videoSrc}${separator}${
            videoType === "youtube" ? youtubeParams : vimeoDailyParams
        }`;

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
            >
                <div className={`premium-video-box__container`}>
                    <div className={`premium-video-box-inner-wrap`}>
                        <div
                            className={`premium-video-box-video-container`}
                            data-src={"self" !== videoType ? dataSrc : videoURL}
                        >
                            {"self" === videoType && (
                                <video
                                    src={videoURL}
                                    loop={loop}
                                    muted={mute}
                                    autoPlay={autoPlay}
                                    controls={controls}
                                    playsInline={playInline}
                                />
                            )}
                        </div>
                        {overlay && overlayStyles?.[0]?.overlayImgURL ? (
                            <div
                                className={`premium-video-box__overlay ${hoverEffect}`}
                            />
                        ) : (
                            thumbnailSrc && (
                                <div
                                    className={`premium-video-box__overlay-image premium-video-box__overlay ${hoverEffect}`}
                                />
                            )
                        )}
                        {overlay &&
                            !overlayStyles?.[0]?.overlayImgURL &&
                            !thumbnailSrc && (
                                <DefaultImage
                                    className={`premium-video-box-image-container-block ${hoverEffect}`}
                                />
                            )}
                        {playIcon && (
                            <div className={`premium-video-box__play`}>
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
                        )}
                        {description && (
                            <div className={`premium-video-box__desc`}>
                                <RichText.Content
                                    tagName="span"
                                    className={`premium-video-box__desc_text`}
                                    value={description}
                                />
                            </div>
                        )}
                    </div>
                </div>
                {(caption || (videoType === "self" && uploadCaption)) && (
                    <div className={`premium-video-box__caption`}>
                        {"self" === videoType ? (
                            <RichText.Content
                                tagName="span"
                                className={`premium-video-box__caption_text`}
                                value={uploadCaption}
                            />
                        ) : (
                            <RichText.Content
                                tagName="span"
                                className={`premium-video-box__caption_text`}
                                value={caption}
                            />
                        )}
                    </div>
                )}
            </div>
        )
    );
};

export default save;
