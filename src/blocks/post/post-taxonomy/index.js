/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { decodeEntities } from "@wordpress/html-entities";
import { Fragment } from "@wordpress/element";
/**
 * Internal dependencies
 */
import { PBGRadioControl, PBGAdvancedSelectControl } from "@pbg/components";
import { filterEmptyAttributes } from "@pbg/helpers";

function PostTaxonomy({ setAttributes, query }) {
    const { taxQuery } = query;

    const allTaxonomies = PremiumBlocksSettings.all_taxonomy?.[query.postType];

    const { taxonomies, terms } = allTaxonomies ?? {};

    const taxonomyTermOptions = (taxonomies ?? [])
        ?.map((tax) => {
            const taxTerms = terms?.[tax.name] || [];

            if (!taxTerms.length) {
                return;
            }

            return {
                label: tax.label,
                slug: tax.name,
                options: taxTerms?.map((term) => ({
                    label: term.name,
                    value: term.id,
                })),
            };
        })
        .filter(Boolean);

    const updateTaxQuery = (newQuery, taxonomySlug, operator) => {
        const updatedQuery = {
            ...query,
            taxQuery: {
                ...taxQuery,
                [taxonomySlug]: {
                    terms: newQuery.taxQuery,
                    operator: operator,
                },
            },
        };

        setAttributes({ query: filterEmptyAttributes(updatedQuery) });
    };

    const updateTaxOperator = (operator, taxonomySlug) => {
        const updatedQuery = {
            ...query,
            taxQuery: {
                ...taxQuery,
                [taxonomySlug]: {
                    ...taxQuery?.[taxonomySlug],
                    operator: operator,
                },
            },
        };

        setAttributes({ query: filterEmptyAttributes(updatedQuery) });
    };

    if (!taxonomies || taxonomies.length === 0) {
        return null;
    }

    return taxonomyTermOptions.map((taxonomy) => {
        return (
            <Fragment key={taxonomy.slug}>
                <PBGRadioControl
                    label={__(
                        `${decodeEntities(taxonomy.label)} - Filter Rule`,
                        "premium-blocks-for-gutenberg",
                    )}
                    value={taxQuery?.[taxonomy.slug]?.operator || "IN"}
                    choices={[
                        {
                            label: __(
                                "Include",
                                "premium-blocks-for-gutenberg",
                            ),
                            value: "IN",
                        },
                        {
                            label: __(
                                "Exclude",
                                "premium-blocks-for-gutenberg",
                            ),
                            value: "NOT IN",
                        },
                    ]}
                    onChange={(operator) =>
                        updateTaxOperator(operator, taxonomy.slug)
                    }
                    isDeselectable={false}
                    isMedium={true}
                />
                <PBGAdvancedSelectControl
                    label={__(
                        `${decodeEntities(taxonomy.label)}`,
                        "premium-blocks-for-gutenberg",
                    )}
                    value={taxQuery?.[taxonomy.slug]?.terms || []}
                    options={taxonomy.options}
                    isMulti={true}
                    onChange={(taxTermsIds) =>
                        updateTaxQuery(
                            { taxQuery: taxTermsIds },
                            taxonomy.slug,
                            taxQuery?.[taxonomy.slug]?.operator,
                        )
                    }
                    isResponsive={false}
                />
            </Fragment>
        );
    });
}
export default PostTaxonomy;
