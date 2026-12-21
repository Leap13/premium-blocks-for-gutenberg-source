/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Fragment, useEffect, useMemo } from '@wordpress/element';
import { useInstanceId, compose } from '@wordpress/compose';
import { useSelect } from '@wordpress/data';
/**
 * Internal dependencies
 */
import { addPreviewType, PBGVariationPicker, useBlockId } from '@pbg/components';
import usePostQuery from '../hooks/usePostQuery';
import Blog from './blog';
import Variations from '../variations';
import Inspector from './inspector';

function edit( props ) {
    const { clientId, setAttributes, attributes, deviceType, className } = props;

    const { showVariation, variation, cover, queryId, query, queryType } = attributes;

    const instanceId = useInstanceId( edit );

    // Read the current template slug and derive post types from the Site Editor store.
    const { templateSlug, templateTaxonomyTypes } = useSelect( ( select ) => {
        const siteEditor = select( 'core/edit-site' );
        const templateId = typeof siteEditor?.getEditedPostId === 'function' ? siteEditor.getEditedPostId() : null;
        const slug = typeof templateId === 'string' ? templateId.split( '//' ).pop() : null;

        let taxonomyTypes = null;
        if ( slug && slug.startsWith( 'taxonomy-' ) ) {
            // WP uses the real taxonomy name (with underscores) in the slug.
            const taxName = slug.replace( /^taxonomy-/, '' );
            const taxonomy = select( 'core' ).getTaxonomy( taxName );
            taxonomyTypes = taxonomy?.types ?? null;
        }

        return { templateSlug: slug, templateTaxonomyTypes: taxonomyTypes };
    }, [] );

    // Build an editor-preview query when Inherit mode is active.
    const previewQuery = useMemo( () => {
        // if ( queryType !== 'inherit' ) return query;

        // // No Site Editor context (e.g. post editor) — show a neutral default preview.
        // if ( ! templateSlug ) {
        //     return { ...query, postType: 'post', taxQuery: {} };
        // }
        if ( queryType !== 'inherit' || ! templateSlug ) return query;
        const derived = { ...query, taxQuery: {} };

        // archive-{postType}  e.g. "archive-product"
        const archiveMatch = templateSlug.match( /^archive-(.+)$/ );
        if ( archiveMatch ) {
            derived.postType = archiveMatch[ 1 ];
            return derived;
        }

        // taxonomy-{taxonomy}  e.g. "taxonomy-product_cat"
        if ( templateSlug.startsWith( 'taxonomy-' ) ) {
            if ( templateTaxonomyTypes && templateTaxonomyTypes.length > 0 ) {
                derived.postType = templateTaxonomyTypes[ 0 ];
            }
            return derived;
        }

        // single-{postType}  e.g. "single-product", "single-post"
        const singleMatch = templateSlug.match( /^single-(.+)$/ );
        if ( singleMatch ) {
            derived.postType = singleMatch[ 1 ] === 'post' ? 'post' : singleMatch[ 1 ];
            return derived;
        }

        // Built-in archive slugs
        if ( [ 'category', 'tag', 'archive', 'single' ].includes( templateSlug ) ) {
            derived.postType = 'post';
            return derived;
        }

        return query;
    }, [ queryType, templateSlug, templateTaxonomyTypes, JSON.stringify( query ) ] );

    const { postsList, postTypeSupports } = usePostQuery( {
        query: previewQuery,
        dataToFetch: 'postsList,postTypeSupports',
    } );

    useBlockId( props, 'premium-post-grid' );

    // We need this for handling pagination in multi-query blocks.
    useEffect( () => {
        if ( ! Number.isFinite( queryId ) ) {
            setAttributes( { queryId: instanceId } );
        }
    }, [ queryId, instanceId ] );

    return cover && cover.length ? (
        <img src={ cover } alt="Post Grid" style={ { width: '100%' } } />
    ) : (
        <Fragment>
            <Inspector
                attributes={ attributes }
                setAttributes={ setAttributes }
                postsList={ postsList }
                postTypeSupports={ postTypeSupports }
            />
            { showVariation && (
                <PBGVariationPicker
                    Variations={ Variations }
                    variation={ variation }
                    clientId={ clientId }
                    setAttributes={ setAttributes }
                    allowSkip={ true }
                />
            ) }
            { ! showVariation && Object.keys( variation || {} ).length > 0 && (
                <Blog
                    attributes={ queryType === 'inherit' ? { ...attributes, query: previewQuery } : attributes }
                    deviceType={ deviceType }
                    className={ className }
                    propsStyle={ props.style }
                />
            ) }
        </Fragment>
    );
}

export default compose( addPreviewType )( edit );
