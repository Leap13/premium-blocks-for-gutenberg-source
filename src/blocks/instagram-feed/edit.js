/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose, useDebounce } from "@wordpress/compose";
import { useSelect } from "@wordpress/data";
import { Placeholder } from "@wordpress/components";
import {
    useEffect,
    useState,
    Fragment,
    useCallback,
    useRef,
} from "@wordpress/element";
import {
    useBlockProps,
    store as blockEditorStore,
    InnerBlocks,
    BlockContextProvider,
} from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import { BlockContent, addPreviewType, useBlockId } from "@pbg/components";
import Inspector from "./inspector";
import PBG_Block_Icons from "../../../assets/icons/block-icons";

const HEADER_INNER_BLOCK = ["premium/instagram-feed-header"];
const INNER_BLOCKS_TEMPLATE = [["premium/instagram-feed-posts"]];
const ALLOWED_BLOCKS = [
    "premium/instagram-feed-header",
    "premium/instagram-feed-posts",
];

// API action names
const API_ACTIONS = {
    GET_TOKEN: "pbg-get-instagram-token",
    GET_FEED: "pbg-get-instagram-feed",
};

// OAuth popup configuration
const POPUP_CONFIG = {
    url: "https://appfb.premiumaddons.com/auth/pbg-instagram",
    width: window.innerWidth / 2,
    height: window.innerHeight / 1.5,
};

function Edit(props) {
    const { clientId, attributes, setAttributes, className } = props;
    const { blockId, accessToken, enableHeader, headerBlockData } = attributes;
    const { socialNonce } = PremiumBlocksSettings;

    const [isAuthenticating, setIsAuthenticating] = useState(false);
    const [isFetchingPosts, setIsFetchingPosts] = useState(false);
    const [error, setError] = useState(null);
    const [postsData, setPostsData] = useState({});
    const [innerTemplate, setInnerTemplate] = useState(INNER_BLOCKS_TEMPLATE);

    const popupIntervalRef = useRef(null);

    const innerBlocks = useSelect(
        (select) => select(blockEditorStore).getBlocks(clientId),
        [clientId],
    );

    const blockProps = useBlockProps({
        className: clsx(blockId, className),
    });

    /**
     * Opens OAuth popup window for Instagram authentication
     */
    const openAuthPopup = useCallback((onClose) => {
        const { url, width, height } = POPUP_CONFIG;
        const left = window.screenX + (window.outerWidth - width) / 2;
        const top = window.screenY + (window.outerHeight - height) / 1.5;

        const windowFeatures = `location=1,status=1,resizable=yes,width=${width},height=${height},top=${top},left=${left}`;
        const popup = window.open(url, "InstagramAuth", windowFeatures);

        if (!popup) {
            setError(
                __(
                    "Could not open the Instagram sign-in window. Please allow popups for this site and try again.",
                    "premium-blocks-for-gutenberg",
                ),
            );
            return false;
        }

        // Clear any existing interval
        if (popupIntervalRef.current) {
            clearInterval(popupIntervalRef.current);
        }

        popupIntervalRef.current = setInterval(() => {
            if (popup.closed) {
                clearInterval(popupIntervalRef.current);
                popupIntervalRef.current = null;
                onClose();
            }
        }, 500);

        return true;
    }, []);

    /**
     * Fetches access token from server after OAuth completion
     */
    const fetchAccessToken = useCallback(async () => {
        const formData = new FormData();
        formData.append("action", API_ACTIONS.GET_TOKEN);
        formData.append("nonce", socialNonce);

        try {
            const response = await fetch(ajaxurl, {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                throw new Error(
                    __(
                        "We couldn't retrieve your Instagram access token. Please try again.",
                        "premium-blocks-for-gutenberg",
                    ),
                );
            }

            const { success, data } = await response.json();

            if (success && data) {
                setAttributes({ accessToken: data });
                setError(null);
            } else {
                setError(
                    data?.message ||
                        __(
                            "Instagram returned an invalid token. Please reconnect.",
                            "premium-blocks-for-gutenberg",
                        ),
                );
            }
        } catch (error) {
            setError(
                error.message ||
                    __(
                        "A network error occurred while connecting to Instagram. Check your connection and try again.",
                        "premium-blocks-for-gutenberg",
                    ),
            );
        } finally {
            setIsAuthenticating(false);
        }
    }, [socialNonce]);

    /**
     * Initiates Instagram OAuth flow
     */
    const connectInstagram = useCallback(() => {
        setIsAuthenticating(true);
        setError(null);

        const handlePopupClose = () => {
            setTimeout(fetchAccessToken, 1000);
        };

        const isOpened = openAuthPopup(handlePopupClose);

        if (!isOpened) {
            setIsAuthenticating(false);
        }
    }, [openAuthPopup, fetchAccessToken]);

    /**
     * Fetches Instagram posts from the API
     */
    const fetchInstagramPosts = useCallback(async () => {
        if (!accessToken || isFetchingPosts) return;

        setIsFetchingPosts(true);
        setError(null);

        const formData = new FormData();
        formData.append("action", API_ACTIONS.GET_FEED);
        formData.append("nonce", socialNonce);
        formData.append("accessToken", accessToken);

        try {
            const response = await fetch(ajaxurl, {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                throw new Error(
                    __(
                        "We couldn't load your Instagram posts. Please try again.",
                        "premium-blocks-for-gutenberg",
                    ),
                );
            }

            const { success, data } = await response.json();

            if (success && data) {
                setPostsData(data);
                setError(null);
            } else {
                setError(
                    data?.message ||
                        __(
                            "Instagram did not return any posts. Try refreshing or reconnecting.",
                            "premium-blocks-for-gutenberg",
                        ),
                );
            }
        } catch (error) {
            setError(
                error.message ||
                    __(
                        "A network error prevented loading posts. Please retry.",
                        "premium-blocks-for-gutenberg",
                    ),
            );
        } finally {
            setIsFetchingPosts(false);
        }
    }, [socialNonce, accessToken]);

    // Debounce posts fetching to avoid excessive API calls
    const debouncedFetchPosts = useDebounce(fetchInstagramPosts, 500);

    useBlockId(props, "premium-instagram-feed");

    // Cleanup intervals on unmount
    useEffect(() => {
        return () => {
            if (popupIntervalRef.current) {
                clearInterval(popupIntervalRef.current);
            }
        };
    }, []);

    const isLoading = isAuthenticating || isFetchingPosts;

    // Fetch posts when access token changes
    useEffect(() => {
        debouncedFetchPosts();
    }, [accessToken, debouncedFetchPosts]);

    // Update template based on current inner blocks
    useEffect(() => {
        const currentTemplate =
            innerBlocks.length < 1
                ? INNER_BLOCKS_TEMPLATE
                : innerBlocks.map((block) => [block.name, block.attributes]);
        setInnerTemplate(currentTemplate);
    }, [innerBlocks]);

    // Handle header block visibility
    useEffect(() => {
        const hasHeaderBlock = innerBlocks.length === 2;

        if (enableHeader && !hasHeaderBlock) {
            const headerBlock =
                headerBlockData?.length > 0
                    ? headerBlockData
                    : HEADER_INNER_BLOCK;
            setInnerTemplate((prev) => [headerBlock, ...prev]);
        } else if (!enableHeader && hasHeaderBlock) {
            // Remove and save header block
            const headerBlock = innerBlocks[0];
            if (headerBlock) {
                setAttributes({
                    headerBlockData: [headerBlock.name, headerBlock.attributes],
                });
            }
            setInnerTemplate((prev) => prev.slice(1));
        }
    }, [enableHeader, innerBlocks]);

    return (
        <Fragment>
            <Inspector
                attributes={attributes}
                setAttributes={setAttributes}
                connectInstagram={connectInstagram}
            />
            <div {...blockProps} style={props.style}>
                {error && (
                    <Placeholder
                        icon={PBG_Block_Icons?.instagram_feed_icon}
                        label={__(
                            "Instagram Feed",
                            "premium-blocks-for-gutenberg",
                        )}
                        instructions={error}
                        className="pbg-placeholder pbg-placeholder-error"
                    />
                )}
                {!accessToken && !isLoading && !error && (
                    <Placeholder
                        icon={PBG_Block_Icons?.instagram_feed_icon}
                        label={__(
                            "Instagram Feed",
                            "premium-blocks-for-gutenberg",
                        )}
                        instructions={__(
                            "Go to the 'Access Credentials' tab in the block settings to connect your Instagram account.",
                            "premium-blocks-for-gutenberg",
                        )}
                        className="pbg-placeholder"
                    />
                )}
                {isLoading && (
                    <div className="pbg-spinner-wrapper">
                        <div className="pbg-spinner"></div>
                    </div>
                )}
                {accessToken && !isLoading && !error && postsData?.data && (
                    <BlockContent blockProps={props}>
                        <BlockContextProvider value={{ posts: postsData }}>
                            <InnerBlocks
                                template={innerTemplate}
                                templateLock="all"
                                allowedBlocks={ALLOWED_BLOCKS}
                            />
                        </BlockContextProvider>
                    </BlockContent>
                )}
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
