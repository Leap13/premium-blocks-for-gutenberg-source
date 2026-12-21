import { __ } from "@wordpress/i18n";
import Page from "./pages";
import {
    useEffect,
    useState,
    useRef,
    useMemo,
    useCallback,
} from "@wordpress/element";
import { SearchControl } from "@wordpress/components";
import { useDispatch } from "@wordpress/data";
import { store as blockEditorStore } from "@wordpress/block-editor";
import clsx from "clsx";
import { getAsyncData } from "./get-async-data";
import myImage from "../../admin/images/pb-logo-icon.png";

const TemplateModal = (props) => {
    const { className, onClose, templateClientId } = props;

    const settingsRef = useRef(null);
    const [subTab, setSubTab] = useState("");
    const [reload, setReload] = useState(false);
    const [favorite, setFavorite] = useState(false);

    const [patterns, setPatterns] = useState([]);

    const [isLoading, setIsLoading] = useState(false);

    const [savedFavorite, setSavedFavorite] = useState([]);

    const [templateSearch, setTemplateSearch] = useState("");

    const [isOnline, setIsOnline] = useState(navigator.onLine);
    const [errorMessage, setErrorMessage] = useState("");

    // Load favorites from localStorage immediately to avoid delay in header icon
    useEffect(() => {
        const cachedFavorites = localStorage.getItem("pbg_favorite_templates");
        if (cachedFavorites) {
            setSavedFavorite(JSON.parse(cachedFavorites));
        }
    }, []);

    // Set error message on mount if offline
    useEffect(() => {
        if (!navigator.onLine) {
            setErrorMessage(
                __(
                    "Error, Unable to access patterns, please reload this page in your browser.",
                    "premium-blocks-for-gutenberg",
                ),
            );
        }
    }, []);

    // Handle online/offline events
    useEffect(() => {
        const handleOnline = () => {
            setIsOnline(true);
            setErrorMessage("");
            // Clear localStorage and fetch fresh data when coming back online
            ["pbg_patterns"].forEach((key) => localStorage.removeItem(key));
            // Fetch fresh data
            const fetchData = async () => {
                try {
                    await Promise.all([getTemplates(), getSavedFavorite()]);
                } catch (error) {
                    console.error("Failed to fetch data:", error);
                }
            };
            fetchData();
        };

        const handleOffline = () => {
            setIsOnline(false);
            setErrorMessage(
                __(
                    "Error, Unable to access patterns, please reload this page in your browser.",
                    "premium-blocks-for-gutenberg",
                ),
            );
        };

        window.addEventListener("online", handleOnline);
        window.addEventListener("offline", handleOffline);

        return () => {
            window.removeEventListener("online", handleOnline);
            window.removeEventListener("offline", handleOffline);
        };
    }, []);

    const selectedSubTab = subTab ? subTab : "patterns";

    const { insertBlocks, replaceBlock } = useDispatch(blockEditorStore);

    const classes = clsx(
        "pbg-block-templates-lightbox bg-border-secondary open",
        className,
    );

    const CACHE_EXPIRY_MS = 1000 * 60 * 60; // 1 hour

    function isCacheValid(key) {
        const cache = localStorage.getItem(key);
        if (!cache) return false;
        try {
            const { timestamp } = JSON.parse(cache);
            return Date.now() - timestamp < CACHE_EXPIRY_MS;
        } catch {
            return false;
        }
    }

    const { getPatterns, getSavedFavorites } = getAsyncData();

    async function getSavedFavorite() {
        const response = await getSavedFavorites();
        if (response === "failed") {
            console.log("Permissions Error getting library Content");
        } else if (response === "error") {
            console.log("Error getting library Content.");
        } else {
            setSavedFavorite(response);
            // Update localStorage with fresh data
            localStorage.setItem(
                "pbg_favorite_templates",
                JSON.stringify(response),
            );
            return Promise.resolve();
        }
    }

    async function getTemplates() {
        if (isCacheValid("pbg_patterns")) {
            const { data } = JSON.parse(localStorage.getItem("pbg_patterns"));
            setPatterns(data);
            setIsLoading(true);
            return Promise.resolve();
        } else {
            const response = await getPatterns();
            if (response === "failed") {
                console.log("Permissions Error getting library Content");
            } else if (response === "error") {
                console.log("Error getting library Content.");
            } else {
                setPatterns(response);
                setIsLoading(true);
                localStorage.setItem(
                    "pbg_patterns",
                    JSON.stringify({
                        data: response,
                        timestamp: Date.now(),
                    }),
                );
                return Promise.resolve();
            }
        }
    }

    const filteredTemplates = useMemo(() => {
        if (!templateSearch || selectedSubTab !== "patterns") return patterns;
        return patterns.filter((pattern) => {
            return (
                pattern.categories.some((cat) =>
                    cat
                        .replace(/\s+/g, "-")
                        .includes(
                            templateSearch.toLowerCase().replace(/\s+/g, "-"),
                        ),
                ) ||
                pattern.keywords.some((tag) =>
                    tag
                        .replace(/\s+/g, "-")
                        .includes(
                            templateSearch.toLowerCase().replace(/\s+/g, "-"),
                        ),
                ) ||
                pattern.template_id == templateSearch
            );
        });
    }, [patterns, templateSearch, selectedSubTab]);

    const onReload = useCallback(() => {
        setReload(!reload);
        setIsLoading(false);
        ["pbg_patterns"].forEach((key) => localStorage.removeItem(key));
        if (selectedSubTab == "patterns") {
            getTemplates();
        }
    }, [selectedSubTab, reload]);

    useEffect(() => {
        setTemplateSearch("");
    }, [selectedSubTab]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (!isOnline) {
                    setErrorMessage(
                        __(
                            "Error, Unable to access patterns, please reload this page in your browser.",
                            "premium-blocks-for-gutenberg",
                        ),
                    );
                    // Check if any cache is available
                    const hasCache = isCacheValid("pbg_patterns");
                    if (!hasCache) {
                        return;
                    }
                }
                await Promise.all([getTemplates(), getSavedFavorite()]);
            } catch (error) {
                console.error("Failed to fetch data:", error);
                if (!isOnline) {
                    setErrorMessage(
                        __(
                            "Failed to load data. Please check your internet connection.",
                            "premium-blocks-for-gutenberg",
                        ),
                    );
                }
            }
        };
        fetchData();
    }, [isOnline]);

    return (
        <div
            className={classes}
            ref={settingsRef}
            id="pbg-block-templates-modal-wrap"
        >
            <div className="pbg-template-header">
                <div className="pbg-template-header-title">
                    <div className="pbg-logo">
                        <img src={myImage} />
                    </div>

                    <div className="pbg-template-header-type">
                        <div
                            className={`pbg-template-header-type-pattern ${
                                selectedSubTab == "patterns"
                                    ? "active"
                                    : "pbg-template-header-type-pattern-inactive"
                            }`}
                            onClick={() => {
                                setSubTab("patterns");
                                setFavorite(false);
                            }}
                        >
                            <span>
                                {__("Patterns", "premium-blocks-for-gutenberg")}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="pbg-template-header-search">
                    <SearchControl
                        __nextHasNoMarginBottom
                        className="pbg-template-search"
                        value={templateSearch}
                        placeholder={__(
                            "Search By Block Name...",
                            "premium-blocks-for-gutenberg",
                        )}
                        onChange={(value) => {
                            setTemplateSearch(value);
                        }}
                    />
                </div>
                <div className="pbg-template-header-right-side">
                    <button
                        className={`pbg-btn-reload ${
                            selectedSubTab == "favorite" &&
                            "pbg-btn-reload-dimmed"
                        }`}
                        aria-label="Sync with Cloud"
                        onClick={() => {
                            onReload();
                        }}
                    >
                        <svg
                            id="_x3C_Group_x3E_"
                            xmlns="http://www.w3.org/2000/svg"
                            width="21.5"
                            height="21.5"
                            viewBox="0 0 21.5 21.5"
                        >
                            <g id="Refresh">
                                <path
                                    className="cls-1"
                                    d="M20.75,10.75c0,5.52-4.48,10-10,10S1.86,15.19,1.86,15.19M1.86,15.19h4.52M1.86,15.19v5M.75,10.75C.75,5.23,5.19.75,10.75.75c6.67,0,10,5.56,10,5.56M20.75,6.31V1.31M20.75,6.31h-4.44"
                                />
                            </g>
                        </svg>
                    </button>
                    <div
                        className={`pbg-template-header-right-side-favorite ${
                            selectedSubTab == "favorite"
                                ? "pbg-btn-favorite-active"
                                : ""
                        }`}
                    >
                        <button
                            className={`pbg-btn-favorite ${
                                (selectedSubTab == "favorite" ||
                                    savedFavorite.length != 0) &&
                                "pbg-btn-favorite-filled"
                            }`}
                            onClick={() => {
                                setFavorite(true);
                                setSubTab("favorite");
                            }}
                        >
                            <svg
                                id="_x3C_Group_x3E_"
                                xmlns="http://www.w3.org/2000/svg"
                                width="21.5"
                                height="21.5"
                                viewBox="0 0 21.5 21.5"
                            >
                                <g id="Heart">
                                    <path
                                        className="cls-1"
                                        d="M11.37,19.56c-.34.12-.9.12-1.24,0C7.23,18.57.75,14.44.75,7.44.75,4.35,3.24,1.85,6.31,1.85c1.82,0,3.43.88,4.44,2.24,1.01-1.36,2.63-2.24,4.44-2.24,3.07,0,5.56,2.5,5.56,5.59,0,7-6.48,11.13-9.38,12.12Z"
                                    />
                                </g>
                            </svg>
                        </button>
                    </div>
                    <button
                        className="pbg-btn-close"
                        onClick={() => {
                            onClose();
                        }}
                    >
                        <svg
                            id="_x3C_Group_x3E_"
                            xmlns="http://www.w3.org/2000/svg"
                            width="21.5"
                            height="21.5"
                            viewBox="0 0 21.5 21.5"
                        >
                            <g id="Close">
                                <path
                                    className="cls-1"
                                    d="M16.7,4.8l-11.9,11.9"
                                />
                                <path
                                    className="cls-1"
                                    d="M16.7,16.7L4.8,4.8"
                                />
                            </g>
                        </svg>
                    </button>
                </div>
            </div>
            <Page
                reload={reload}
                selectedSubTab={selectedSubTab}
                favorite={favorite}
                templates={
                    templateSearch && selectedSubTab === "patterns"
                        ? filteredTemplates
                        : patterns
                }
                templateSearch={templateSearch}
                isLoading={isLoading}
                favoriteTemplates={savedFavorite}
                setSavedFavorite={setSavedFavorite}
                errorMessage={errorMessage}
                onBack={() => {
                    setSubTab("patterns");
                    setFavorite(false);
                }}
                insertBlocks={insertBlocks}
                replaceBlock={replaceBlock}
                onClose={onClose}
                templateClientId={templateClientId}
            />
        </div>
    );
};

export default TemplateModal;
