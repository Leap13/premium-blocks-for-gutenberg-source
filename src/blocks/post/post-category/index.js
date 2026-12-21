const Category = ({ post, attributes }) => {
    const { query, metaTaxonomies } = attributes;

    if (!metaTaxonomies?.length) {
        return null;
    }

    const allTaxonomies = PremiumBlocksSettings.all_taxonomy?.[query.postType];

    const { terms } = allTaxonomies || {};

    const metaTaxonomiesNames = (metaTaxonomies ?? [])
        .map((taxSlug) => {
            let postTaxSlug = taxSlug;

            if (postTaxSlug === "category") {
                postTaxSlug = "categories";
            } else if (postTaxSlug === "post_tag") {
                postTaxSlug = "tags";
            }

            if (!post?.[postTaxSlug]?.length) return;

            const postTaxTermsIds = post?.[postTaxSlug];
            const taxTerms = terms?.[taxSlug] ?? [];

            const termsNames = taxTerms
                .filter((term) => postTaxTermsIds.includes(term.id))
                .map((term) => term.name);

            return termsNames;
        })
        .flat()
        .filter(Boolean);

    if (!metaTaxonomiesNames.length) {
        return null;
    }

    return (
        <>
            {metaTaxonomiesNames.map((taxonomy, index) => (
                <li key={`${taxonomy}-${index}`}>
                    <a>{taxonomy}</a>
                </li>
            ))}
        </>
    );
};

export default Category;
