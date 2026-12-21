/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { useState, memo } from "@wordpress/element";

const Post = memo((props) => {
    const { post, attributes } = props;
    const { thumbnail_url, media_type, media_url, caption } = post;

    const { displayVideoOnClick, maxWords, captionStyle, clickAction } =
        attributes;

    const [{ loadedNaturalWidth, loadedNaturalHeight }, setLoadedNaturalSize] =
        useState({});
    const [displayVideo, setDisplayVideo] = useState(false);

    const captionText =
        maxWords && caption
            ? `${caption.split(/\s+/).slice(0, maxWords).join(" ")}...`
            : caption;

    const renderContent = () => {
        if (media_type === "VIDEO") {
            return (
                <>
                    <img
                        src={thumbnail_url}
                        onClick={() => setDisplayVideo(true)}
                        alt={caption || ""}
                        width={loadedNaturalWidth || undefined}
                        height={loadedNaturalHeight || undefined}
                        className="no-optimole"
                        data-no-lazy="1"
                        data-opt-src=""
                        data-opt-lazy-loaded="true"
                        data-opt-optimize="0"
                        referrerPolicy="no-referrer"
                        onLoad={(event) => {
                            setLoadedNaturalSize({
                                loadedNaturalWidth: event.target?.naturalWidth,
                                loadedNaturalHeight:
                                    event.target?.naturalHeight,
                            });
                        }}
                    />
                    {clickAction !== "redirection" && displayVideoOnClick && (
                        <video
                            src={media_url}
                            controls
                            style={{
                                visibility: displayVideo && "visible",
                            }}
                        />
                    )}
                </>
            );
        } else {
            return (
                <img
                    src={media_url}
                    alt={caption || ""}
                    width={loadedNaturalWidth || undefined}
                    height={loadedNaturalHeight || undefined}
                    className="no-optimole"
                    data-no-lazy="1"
                    data-opt-src=""
                    data-opt-lazy-loaded="true"
                    data-opt-optimize="0"
                    referrerPolicy="no-referrer"
                    onLoad={(event) => {
                        setLoadedNaturalSize({
                            loadedNaturalWidth: event.target?.naturalWidth,
                            loadedNaturalHeight: event.target?.naturalHeight,
                        });
                    }}
                />
            );
        }
    };

    return (
        <div
            className={clsx("pbg-insta-feed-wrap", {
                "overlay-caption": captionStyle === "overlay",
            })}
        >
            {caption && captionStyle === "top" && (
                <p className="pbg-insta-feed-caption">{captionText}</p>
            )}
            <div
                className={`pbg-insta-feed-media pbg-insta-${media_type.toLowerCase()}-wrap`}
            >
                {renderContent()}
                {caption && captionStyle === "overlay" && (
                    <p className="pbg-insta-feed-caption">{captionText}</p>
                )}
            </div>
            {caption && captionStyle === "bottom" && (
                <p className="pbg-insta-feed-caption">{captionText}</p>
            )}
        </div>
    );
});

export default Post;
