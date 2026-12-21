import { __ } from "@wordpress/i18n";
import BlockPage from "./block-page";
import Masonry from "react-masonry-css";
import emptyFavorite from "../../../admin/images/empty-favorites-image.png";
import { memo, useMemo } from "@wordpress/element";

const BlockFavorite = (props) => {
    const {
        selectedSubTab,
        templates,
        favoriteTemplates,
        rootScroll,
        onSelectBlockPattern,
        onSelectPage,
        getFavorite,
        onBack,
    } = props;

    const filteredFavoriteTemplate = useMemo(
        () =>
            (templates || []).filter((item) =>
                favoriteTemplates.includes(item.template_id),
            ),
        [templates, favoriteTemplates],
    );

    const breakpointColumnsObj = {
        default: 3,
        1900: 3,
        1600: 3,
        1200: 2,
        500: 1,
    };

    const showAllPatterns = useMemo(() => {
        return (patterns) => {
            const items = [];

            (patterns || []).map((pattern) =>
                items.push(
                    <BlockPage
                        key={pattern.template_id}
                        page={pattern}
                        rootScroll={rootScroll}
                        onClickPattern={onSelectBlockPattern}
                        selectedSubTab={selectedSubTab}
                        onClickPreview={onSelectPage}
                        getFavorite={getFavorite}
                        favoriteTemplates={favoriteTemplates}
                    />,
                ),
            );
            return items;
        };
    }, [
        rootScroll,
        onSelectBlockPattern,
        selectedSubTab,
        onSelectPage,
        getFavorite,
        favoriteTemplates,
    ]);

    return (
        <>
            {favoriteTemplates.length == 0 ? (
                <div className="pbg-template-no-favorite-wrap">
                    <button className="pbg-btn-favorite-wrap">
                        <img src={emptyFavorite} />
                    </button>
                    <div>
                        <div className="pbg-template-no-favorite">
                            {__(
                                "No Favorites Found",
                                "premium-blocks-for-gutenberg",
                            )}
                        </div>
                        <button
                            type="button"
                            className="pbg-page-modal-back"
                            onClick={onBack}
                        >
                            <svg
                                id="Premium_Blocks"
                                xmlns="http://www.w3.org/2000/svg"
                                width="24.5"
                                height="24"
                                viewBox="0 0 24.5 24"
                            >
                                <g id="Back">
                                    <path
                                        className="cls-1"
                                        d="M15.74,22.27h-.13c-4.44,0-6.58-1.75-6.95-5.67-.04-.41.26-.78.68-.82.42-.04.78.27.82.68.29,3.14,1.77,4.31,5.45,4.31h.13c4.07,0,5.51-1.44,5.51-5.51v-6.52c0-4.07-1.44-5.51-5.51-5.51h-.13c-3.71,0-5.19,1.19-5.46,4.38-.04.41-.39.73-.81.68-.41-.04-.72-.4-.68-.81.34-3.98,2.49-5.76,6.96-5.76h.13c4.91,0,7.01,2.1,7.01,7.01v6.52c0,4.91-2.1,7.01-7.01,7.01Z"
                                    />
                                    <path
                                        className="cls-1"
                                        d="M16.25,11.99c0,.41-.34.75-.75.75H4.81l2.07,2.07c.29.29.29.77,0,1.06-.15.15-.34.22-.53.22s-.38-.07-.53-.22l-3.35-3.35c-.14-.14-.22-.33-.22-.53s.08-.39.22-.53l3.35-3.35c.29-.29.77-.29,1.06,0s.29.77,0,1.06l-2.07,2.07h10.69c.41,0,.75.34.75.75Z"
                                    />
                                </g>
                            </svg>
                            <span>
                                {__("Go Back", "premium-blocks-for-gutenberg")}
                            </span>
                        </button>
                    </div>
                </div>
            ) : (
                <Masonry
                    breakpointCols={breakpointColumnsObj}
                    className={`pbg-template-css-masonry pbg-template-core-section-library`}
                    columnClassName="pbg-css-masonry_column"
                >
                    {showAllPatterns(filteredFavoriteTemplate)}
                </Masonry>
            )}
        </>
    );
};

export default memo(BlockFavorite);
