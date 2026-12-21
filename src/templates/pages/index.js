import { __ } from "@wordpress/i18n";
import {
    useEffect,
    useState,
    useCallback,
    memo,
    useMemo,
} from "@wordpress/element";
import { Spinner } from "@wordpress/components";
import { parse } from "@wordpress/blocks";
import { useDispatch } from "react-redux";
import { getAsyncData } from "./../get-async-data";
import Masonry from "react-masonry-css";
import BlockPage from "./block-page";
import PagePreview from "./page-preview";
import PageFavorite from "./page-favorite";
import { addFavoriteTemplates } from "../store/favoriteStore";

const breakpointColumnsObj = {
    default: 4,
    1900: 4,
    1600: 4,
    1200: 3,
    500: 2,
};

const Page = (props) => {
    const {
        selectedSubTab,
        favorite,
        templates,
        templateSearch,
        isLoading,
        favoriteTemplates,
        errorMessage,
        onBack,
        setSavedFavorite,
        insertBlocks,
        replaceBlock,
        onClose,
        templateClientId,
    } = props;

    const [page, setpage] = useState([]);

    const [rootScroll, setRootScroll] = useState();
    const [importing, setImporting] = useState(false);

    const [currentFilter, setCurrentFilter] = useState("All");

    const [filteredTemplates, setFilteredTemplates] = useState([]);

    const [loadingImport, setLoadingImport] = useState(false);

    // Load favorites from localStorage to avoid delay on modal open
    const [localFavorites, setLocalFavorites] = useState([]);
    useEffect(() => {
        const savedFavorites = localStorage.getItem("pbg_favorite_templates");
        if (savedFavorites) {
            setLocalFavorites(JSON.parse(savedFavorites));
        }
    }, []);

    // Update local favorites when Redux favorites change
    useEffect(() => {
        if (favoriteTemplates && favoriteTemplates.length > 0) {
            setLocalFavorites(favoriteTemplates);
            localStorage.setItem(
                "pbg_favorite_templates",
                JSON.stringify(favoriteTemplates),
            );
        }
    }, [favoriteTemplates]);

    const dispatch = useDispatch();

    const selectedFilter = useMemo(
        () =>
            currentFilter
                ? currentFilter
                : __("All", "premium-blocks-for-gutenberg"),
        [currentFilter],
    );

    const { processPattern, getFavorites, getPatternContent } = getAsyncData();

    useEffect(() => {
        setImporting(false);
        setCurrentFilter("All");
    }, [selectedSubTab]);

    // Reset importing state when component mounts to ensure blocks appear on modal open
    useEffect(() => {
        setImporting(false);
    }, []);

    useEffect(() => {
        if (selectedFilter === "All") {
            setFilteredTemplates(templates);
        }
    }, [templates, selectedSubTab]);

    useEffect(() => {
        if (currentFilter && currentFilter !== "All") {
            setCurrentFilter("All");
        }
    }, [templateSearch]);

    async function processImportContent(blockCode, templateClientId) {
        try {
            const response = await processPattern(blockCode);
            if (response === "failed") {
                console.log(
                    "Import Process Failed when processing data through rest api... Trying ajax.",
                );
            } else {
                // Parse HTML string into blocks
                const blocks = parse(response);
                if (templateClientId) {
                    replaceBlock(templateClientId, blocks);
                } else {
                    insertBlocks(blocks);
                }
                setImporting(false); // Reset importing state after blocks inserted
                onClose();
            }
            return response; // Return the response for further chaining if needed
        } catch (error) {
            console.error("Error in processImportContent:", error);
            setImporting(false); // Reset importing state on error
            return "failed"; // Indicate failure
        }
    }

    async function onSelectBlockPattern(pattern) {
        const patternSend = {
            id: pattern.template_id,
            slug: pattern.title,
            type: "pattern",
        };

        let newInfo = ""; // info.content;

        newInfo = pattern.content;

        patternSend.content = newInfo;
        setLoadingImport(true);

        try {
            const processedContent = await getPatternContent(
                pattern.template_id,
            );
            if (
                processedContent &&
                processedContent[0] &&
                processedContent[0].content
            ) {
                await processImportContent(
                    processedContent[0].content,
                    templateClientId,
                );
            } else {
                console.error(
                    "Invalid content received from getPatternContent",
                );
                setImporting(false);
                setLoadingImport(false);
            }
        } catch (error) {
            console.error("Error in onSelectBlockPattern:", error);
            setImporting(false);
            setLoadingImport(false);
        }
    }

    async function getFavorite(template_id) {
        let status = false;

        let filteredFavoriteTemplate = favoriteTemplates.filter(
            (template) => template == template_id,
        );

        if (filteredFavoriteTemplate.length == 0) {
            status = true;
        }

        const response = await getFavorites(
            template_id,
            status,
            selectedSubTab,
        );

        if (response === "failed") {
            console.log(
                "Import Process Failed when processing data through rest api... Trying ajax.",
            );
        } else {
            dispatch(addFavoriteTemplates(response));
            setSavedFavorite(response);
        }
    }

    const onSelectPage = (page) => {
        setImporting(true);
        setpage(page);
    };

    const showAllPatterns = useCallback(
        (patterns) => {
            return (patterns || []).map((pattern) => (
                <BlockPage
                    key={pattern.template_id}
                    page={pattern}
                    rootScroll={rootScroll}
                    onClickPattern={onSelectBlockPattern}
                    selectedSubTab={selectedSubTab}
                    onClickPreview={onSelectPage}
                    getFavorite={getFavorite}
                    favoriteTemplates={favoriteTemplates}
                />
            ));
        },
        [
            rootScroll,
            onSelectBlockPattern,
            selectedSubTab,
            onSelectPage,
            getFavorite,
            favoriteTemplates,
        ],
    );

    return (
        <div
            className="pbg-template-content"
            style={{
                height: `calc(100vh - ${
                    document.querySelector(".pbg-template-header")
                        ?.offsetHeight * 1.5
                }px)`,
            }}
        >
            <div className="pbg-template-content-wrap">
                <div
                    ref={setRootScroll}
                    className={`pbg-template-content-templates pbg-page-content ${
                        importing && "pbg-page-content-preview-no-scroll"
                    }`}
                >
                    <div className="pbg-template-content-templates-wrap">
                        {!isLoading || loadingImport ? (
                            <div className="pbg-template-content-templates-wrap-spinner">
                                <Spinner />
                            </div>
                        ) : !importing ? (
                            !favorite ? (
                                <>
                                    {errorMessage ? (
                                        <div className="pbg-templates-error-message">
                                            <h2>{errorMessage}</h2>
                                        </div>
                                    ) : (
                                        <Masonry
                                            breakpointCols={
                                                breakpointColumnsObj
                                            }
                                            className={`pbg-template-css-masonry pbg-template-core-section-library`}
                                            columnClassName="pbg-css-masonry_column"
                                        >
                                            {showAllPatterns(
                                                selectedFilter != ""
                                                    ? filteredTemplates
                                                    : templates,
                                            )}
                                        </Masonry>
                                    )}
                                </>
                            ) : (
                                <PageFavorite
                                    selectedSubTab={selectedSubTab}
                                    templates={templates}
                                    favoriteTemplates={favoriteTemplates}
                                    rootScroll={rootScroll}
                                    onSelectBlockPattern={onSelectBlockPattern}
                                    onSelectPage={onSelectPage}
                                    getFavorite={getFavorite}
                                    onBack={() => {
                                        setImporting(false);
                                        onBack();
                                    }}
                                />
                            )
                        ) : (
                            <PagePreview
                                page={page}
                                onClickPattern={onSelectBlockPattern}
                                onBack={() => {
                                    setImporting(false);
                                }}
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default memo(Page);
