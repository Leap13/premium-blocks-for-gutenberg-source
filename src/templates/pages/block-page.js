import { __ } from "@wordpress/i18n";
import { useResizeObserver } from "@wordpress/compose";
import { memo, useMemo } from "@wordpress/element";

const BlockPage = (props) => {
    const {
        page,
        onClickPattern,
        onClickPreview,
        getFavorite,
        favoriteTemplates,
    } = props;

    const { content, viewportWidth = 1200, template_id } = page;

    const [{ width: containerWidth }] = useResizeObserver();

    if (!viewportWidth) {
        viewportWidth = containerWidth;
    }

    const MAX_HEIGHT = 1600;
    const minHeight = 50;
    const scale = useMemo(
        () => containerWidth / viewportWidth,
        [containerWidth, viewportWidth],
    );

    const filteredArray = (favoriteTemplates || []).filter(
        (item) => item == template_id,
    );

    return (
        <div className="pbg-template-block-patterns-list__list-item">
            <div
                role="option"
                className={`pbg-template-block-patterns-list__item `}
                onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    onClickPreview(page, content);
                }}
            >
                <img
                    src={
                        page.thumbnail
                            ? page.thumbnail
                            : PremiumBlocksSettings.defaultAuthImg
                    }
                    alt={page.template_id}
                    loading="lazy"
                    style={{
                        width: "100%",
                        height: "100%",
                        pointerEvents: "none",
                        maxHeight: MAX_HEIGHT,
                        minHeight:
                            scale !== 0 && scale < 1 && minHeight
                                ? minHeight / scale
                                : minHeight,
                    }}
                />
                <div className="pbg-template-block-patterns-list__item-title">
                    <button
                        className={`pbg-btn-favorite ${
                            filteredArray.length != 0 &&
                            "pbg-page-favorite__wrap"
                        }`}
                        onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            getFavorite(template_id);
                        }}
                    >
                        <svg
                            id="_x3C_Group_x3E_"
                            xmlns="http://www.w3.org/2000/svg"
                            width="21.5"
                            height="21.5"
                            viewBox="0 0 21.5 21.5"
                        >
                            <defs>
                                <style>{`.cls-1{fill:none;stroke:#292d32;strokeLinecap:round;strokeLinejoin:round;strokeWidth:1.5px;}`}</style>
                            </defs>
                            <g id="Heart">
                                <path
                                    className="cls-1"
                                    d="M11.37,19.56c-.34.12-.9.12-1.24,0C7.23,18.57.75,14.44.75,7.44.75,4.35,3.24,1.85,6.31,1.85c1.82,0,3.43.88,4.44,2.24,1.01-1.36,2.63-2.24,4.44-2.24,3.07,0,5.56,2.5,5.56,5.59,0,7-6.48,11.13-9.38,12.12Z"
                                />
                            </g>
                        </svg>
                    </button>

                    <div className="pbg-action-buttons-wrap">
                        <button
                            className="pbg-preview-btn"
                            onClick={(event) => {
                                event.preventDefault();
                                event.stopPropagation();
                                onClickPreview(page, content);
                            }}
                        >
                            {__("Preview", "premium-blocks-for-gutenberg")}
                        </button>
                        <button
                            className="pbg-insert-btn"
                            onClick={(event) => {
                                event.preventDefault();
                                event.stopPropagation();
                                onClickPattern(page);
                            }}
                        >
                            {__("Insert", "premium-blocks-for-gutenberg")}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default memo(BlockPage);
