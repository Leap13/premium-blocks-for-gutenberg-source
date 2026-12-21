function Pagination({ attributes }) {
    const { showPrevNext, prevString, nextString } = attributes;

    const createPaginationItem = (content, Tag = "a", extraClass = "") => (
        <Tag className={`page-numbers ${extraClass}`}>{content}</Tag>
    );

    return (
        <div className="premium-blog-pagination-container">
            {showPrevNext &&
                createPaginationItem(prevString, "a", "Prevstring")}
            {createPaginationItem(1)}
            {createPaginationItem(2)}
            {createPaginationItem(3, "span", "current")}
            {createPaginationItem(4)}
            {createPaginationItem(5)}
            {createPaginationItem("...", "a", "dots")}
            {createPaginationItem(8)}
            {showPrevNext &&
                createPaginationItem(nextString, "a", "Nextstring")}
        </div>
    );
}

export default Pagination;
