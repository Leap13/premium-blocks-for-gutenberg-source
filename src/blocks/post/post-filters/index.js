/**
 * External dependencies
 */
import clsx from "clsx";

function PostFilters({ attributes }) {
    const {
        query,
        enableFirstFilter,
        firstFilterLabel,
        filterTaxonomy,
        filterTaxonomyTerms,
        activeFilterTab,
    } = attributes;

    const { postType, taxQuery } = query;

    const allTaxonomies = PremiumBlocksSettings.all_taxonomy?.[postType];

    const filterTabs = (allTaxonomies.terms?.[filterTaxonomy] ?? [])
        .filter(
            (term) =>
                (
                    taxQuery?.[filterTaxonomy]?.terms ??
                    filterTaxonomyTerms ??
                    []
                ).includes(term.id) && term.count > 0,
        )
        .map((term) => {
            return {
                label: term.name,
                value: `${term.id}`,
            };
        });

    return (
        <div className="premium-post-grid-taxonomy-filter">
            <ul className="premium-post-grid-taxonomy-filter-list">
                {enableFirstFilter && firstFilterLabel && (
                    <li
                        className={
                            "premium-post-grid-taxonomy-filter-list-item active"
                        }
                        style={{ cursor: "auto" }}
                    >
                        {firstFilterLabel}
                    </li>
                )}
                {filterTabs.map((filter) => {
                    return (
                        <li
                            className={clsx(
                                "premium-post-grid-taxonomy-filter-list-item",
                                {
                                    active: activeFilterTab === filter.value,
                                },
                            )}
                            style={{ cursor: "auto" }}
                            key={filter.value}
                        >
                            {filter.label}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
export default PostFilters;
