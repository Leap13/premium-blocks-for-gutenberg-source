/**
 * WordPress dependencies
 */
import { decodeEntities } from '@wordpress/html-entities';
import { __ } from '@wordpress/i18n';
import { Fragment, memo } from '@wordpress/element';
import { ToolbarGroup, ToolbarButton, Dashicon } from '@wordpress/components';
import { InspectorControls, BlockControls } from '@wordpress/block-editor';
/**
 * Internal dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    Icons,
    alignIcons as AlignIcons,
    OrderControl,
    InsideTabs,
    InsideTab,
    AdvancedPanel,
    PBGTypoControl,
    PBGRangeControl,
    PBGResponsiveRangeControl,
    PBGRadioControl,
    PBGResponsiveRadioControl,
    PBGToggleControl,
    PBGTextControl,
    PBGSelectControl,
    PBGAdvancedSelectControl,
    PBGColorControl,
    PBGBorderControl,
    PBGShadowControl,
    PBGSpacingControl,
    PBGFiltersControl,
    PBGShapeControl,
    PBGPresetsControl,
    PBGBackgroundControl,
} from '@pbg/components';
import { filterEmptyAttributes } from '@pbg/helpers';
import metadata from '../../../../blocks-config/post-grid/block.json';
import { paginationPresets } from './presets';
import PostTaxonomy from '../post-taxonomy';

const HOVER_EFFECTS = [
    { label: __( 'None', 'premium-blocks-for-gutenberg' ), value: 'None' },
    {
        label: __( 'Zoom in', 'premium-blocks-for-gutenberg' ),
        value: 'zoomin',
    },
    {
        label: __( 'Zoom out', 'premium-blocks-for-gutenberg' ),
        value: 'zoomout',
    },
    { label: __( 'Scale', 'premium-blocks-for-gutenberg' ), value: 'scale' },
    {
        label: __( 'GrayScale', 'premium-blocks-for-gutenberg' ),
        value: 'gray',
    },
    { label: __( 'Blur', 'premium-blocks-for-gutenberg' ), value: 'blur' },
    {
        label: __( 'Bright', 'premium-blocks-for-gutenberg' ),
        value: 'bright',
    },
    { label: __( 'Sepia', 'premium-blocks-for-gutenberg' ), value: 'sepia' },
    {
        label: __( 'Translate', 'premium-blocks-for-gutenberg' ),
        value: 'trans',
    },
];

const THUMBNAIL_OPTIONS = [
    {
        label: __( 'Cover', 'premium-blocks-for-gutenberg' ),
        value: 'cover',
    },
    {
        label: __( 'Fill', 'premium-blocks-for-gutenberg' ),
        value: 'fill',
    },
    {
        label: __( 'Contain', 'premium-blocks-for-gutenberg' ),
        value: 'contain',
    },
];

function Inspector( { attributes, setAttributes, postsList, postTypeSupports } ) {
    const {
        query,
        columns,
        level,
        newTab,
        currentPost,
        equalHeight,
        ContainerBackground,
        border,
        boxShadow,
        padding,
        margin,
        titleTypography,
        titleColor,
        titleHoverColor,
        titleBottomSpacing,
        postDisplaytext,
        showAuthor,
        showDate,
        showComments,
        showMetaIcons,
        metaTaxonomies,
        rowGap,
        columnGap,
        metaTypography,
        metaColor,
        metaHoverColor,
        sepColor,
        displayPostImage,
        hoverEffect,
        height,
        thumbnail,
        imageSize,
        filter,
        Hoverfilter,
        colorOverlay,
        shapeBottom,
        showContent,
        displayPostTitle,
        displayPostExcerpt,
        excerptTypeLink,
        excerptLen,
        fullWidth,
        readMoreText,
        contentTypography,
        contentMargin,
        contentPadding,
        contentBoxMargin,
        contentBoxShadow,
        contentBackground,
        contentColor,
        btnTypography,
        buttonSpacing,
        buttonColor,
        buttonBackground,
        buttonhover,
        hoverBackground,
        btnBorder,
        btnBorderHover,
        btnPadding,
        style,
        align,
        advancedBorder,
        advancedBorderValue,
        authorFilterRule,
        postFilterRule,
        queryType,
        showVariation,
        contentOffset,
        overlayEffect,
        plusColor,
        borderedColor,
        authorImg,
        authorImgPosition,
        verticalAlign,
        catTypography,
        catColor,
        hoverCatColor,
        backCat,
        backHoverCat,
        catBorder,
        showPrevNext,
        prevString,
        nextString,
        paginationTypography,
        paginationColor,
        paginationHoverColor,
        paginationActiveColor,
        paginationBackColor,
        paginationHoverback,
        paginationActiveBack,
        paginationBorder,
        paginationHoverBorder,
        paginationActiveBorder,
        paginationMargin,
        paginationPadding,
        pagination,
        paginationStyle,
        paginationPosition,
        pageLimit,
        metaSeparator,
        catPadding,
        colorOverlayHover,
        showFilterTabs,
        enableFirstFilter,
        firstFilterLabel,
        filterTaxonomy,
        filterTaxonomyTerms,
        activeFilterTab,
        urlFilterFlag,
        ajaxPagination,
        scrollToTop,
        filtersAlign,
        filtersGap,
        filtersSpacingBottom,
        filtersTypography,
        filtersColor,
        filtersHoverColor,
        filtersActiveColor,
        filtersShadow,
        filtersHoverShadow,
        filtersActiveShadow,
        filtersBack,
        filtersHoverBack,
        filtersActiveBack,
        filtersBorder,
        filtersHoverBorder,
        filtersActiveBorder,
        filtersBoxShadow,
        filtersHoverBoxShadow,
        filtersActiveBoxShadow,
        filtersPadding,
    } = attributes;

    const { order, orderBy, author: authorIds, postType, sticky, perPage, exclude, offset, taxQuery } = query;

    const allTaxonomies = PremiumBlocksSettings.all_taxonomy?.[ postType ];

    const setQuery = ( newQuery ) => {
        const updatedQuery = {
            ...query,
            ...newQuery,
        };

        setAttributes( { query: filterEmptyAttributes( updatedQuery ) } );
    };

    const authorListOptions = Object.entries( PremiumBlocksSettings.get_authors ?? {} ).map( ( [ key, value ] ) => ( {
        label: value,
        value: key,
    } ) );

    const postListOptions = ( postsList ?? [] ).map( ( post ) => ( {
        label: decodeEntities( post.title.rendered ),
        value: `${ post.id }`,
    } ) );

    const taxonomiesOptions = ( allTaxonomies.taxonomies ?? [] )
        .map( ( tax ) => {
            const taxTerms = allTaxonomies.terms?.[ tax.name ] || [];

            if ( ! taxTerms.length ) {
                return;
            }
            return {
                label: decodeEntities( tax.label ),
                value: tax.name,
            };
        } )
        .filter( Boolean );

    const taxonomyTermsOptions = ( allTaxonomies.terms?.[ filterTaxonomy ] ?? [] )
        ?.map( ( taxTerm ) => {
            return {
                label: decodeEntities( taxTerm.name ),
                value: taxTerm.id,
            };
        } )
        .filter( Boolean );

    const defaultFiltersOptions = ( taxQuery?.[ filterTaxonomy ]?.terms ?? filterTaxonomyTerms ?? [] )
        ?.map( ( taxTermId ) => {
            const taxTerm = taxonomyTermsOptions.find( ( term ) => term.value === taxTermId );
            return taxTerm
                ? {
                      label: decodeEntities( taxTerm.label ),
                      value: taxTerm.value.toString(),
                  }
                : null;
        } )
        .filter( Boolean );

    return (
        <Fragment>
            <BlockControls key="controls">
                <ToolbarGroup>
                    <ToolbarButton
                        label={ __( 'Edit variations', 'premium-blocks-for-gutenberg' ) }
                        icon={
                            <span className="premium-toolbar-button-pb-badge">
                                <Dashicon icon="edit" />
                                { Icons.pbBadge }
                            </span>
                        }
                        onClick={ () => setAttributes( { showVariation: true } ) }
                        disabled={ showVariation }
                    />
                </ToolbarGroup>
            </BlockControls>
            <InspectorControls key={ 'inspector' }>
                <InspectorTabs tabs={ [ 'layout', 'style', 'advance' ] }>
                    <InspectorTab key={ 'layout' }>
                        <AdvancedPanel
                            title={ __( 'General', 'premium-blocks-for-gutenberg' ) }
                            className="premium-panel-body"
                            panelName={ 'pbg-postgrid-general-settings' }
                        >
                            { style === 'banner' && (
                                <p className={ 'pbg-info-message' }>
                                    { __(
                                        'If content height is larger than image height, then you may need to increase image height from Featured Image tab',
                                        'premium-blocks-for-gutenberg'
                                    ) }
                                </p>
                            ) }
                            <PBGResponsiveRangeControl
                                label={ __( 'Columns', 'premium-blocks-for-gutenberg' ) }
                                onChange={ ( value ) => setAttributes( { columns: value } ) }
                                value={ columns }
                                min={ 1 }
                                max={ 6 }
                                unit={ '' } // keep it empty to avoid automatically inserting "px" that we don't want
                                defaultValue={ metadata.attributes.columns.default }
                            />
                            <PBGRangeControl
                                label={ __( 'Posts Per Page', 'premium-blocks-for-gutenberg' ) }
                                onChange={ ( value ) => setQuery( { perPage: value } ) }
                                value={ perPage }
                                min={ 1 }
                                defaultValue={ metadata.attributes.query.default.perPage }
                            />
                            { style === 'modern' && (
                                <PBGResponsiveRangeControl
                                    label={ __( 'Content Offset', 'premium-blocks-for-gutenberg' ) }
                                    onChange={ ( value ) => setAttributes( { contentOffset: value } ) }
                                    value={ contentOffset }
                                    min={ -100 }
                                    max={ 100 }
                                    defaultValue={ metadata.attributes.contentOffset.default }
                                />
                            ) }
                            <PBGToggleControl
                                label={ __( 'Equal Height', 'premium-blocks-for-gutenberg' ) }
                                checked={ equalHeight }
                                onChange={ ( value ) =>
                                    setAttributes( {
                                        equalHeight: value,
                                    } )
                                }
                            />
                        </AdvancedPanel>
                        <AdvancedPanel
                            title={ __( 'Query', 'premium-blocks-for-gutenberg' ) }
                            className="premium-panel-body"
                            panelName={ 'pbg-postgrid-query' }
                        >
                            <PBGRadioControl
                                label={ __( 'Query Type', 'premium-blocks-for-gutenberg' ) }
                                value={ queryType ?? 'custom' }
                                choices={ [
                                    {
                                        label: __( 'Inherit', 'premium-blocks-for-gutenberg' ),
                                        value: 'inherit',
                                    },
                                    {
                                        label: __( 'Custom', 'premium-blocks-for-gutenberg' ),
                                        value: 'custom',
                                    },
                                ] }
                                onChange={ ( value ) => setAttributes( { queryType: value } ) }
                                isDeselectable={ false }
                                isMedium={ true }
                            />
                            { queryType === 'inherit' ? (
                                <p className="premium-blocks-description-message">
                                    { __(
                                        "Cannot inherit the current template query when placed inside the singular content (e.g., post, page, 404, blank). This option works in the 'Live Preview'.",
                                        'premium-blocks-for-gutenberg'
                                    ) }
                                </p>
                            ) : (
                                <Fragment>
                                    <PBGSelectControl
                                        options={ PremiumBlocksSettings.post_type }
                                        value={ postType }
                                        label={ __( 'Post Type', 'premium-blocks-for-gutenberg' ) }
                                        onChange={ ( value ) => setQuery( { postType: value } ) }
                                    />
                                    <PostTaxonomy { ...{ setAttributes, query } } />
                                    { postTypeSupports?.author && (
                                        <Fragment>
                                            <PBGRadioControl
                                                label={ __( 'Authors - Filter Rule', 'premium-blocks-for-gutenberg' ) }
                                                value={ authorFilterRule }
                                                choices={ [
                                                    {
                                                        label: __( 'Include', 'premium-blocks-for-gutenberg' ),
                                                        value: 'author__in',
                                                    },
                                                    {
                                                        label: __( 'Exclude', 'premium-blocks-for-gutenberg' ),
                                                        value: 'author__not_in',
                                                    },
                                                ] }
                                                onChange={ ( value ) =>
                                                    setAttributes( {
                                                        authorFilterRule: value,
                                                    } )
                                                }
                                                isDeselectable={ false }
                                                isMedium={ true }
                                            />
                                            <PBGAdvancedSelectControl
                                                label={ __( 'Authors', 'premium-blocks-for-gutenberg' ) }
                                                value={ authorIds }
                                                options={ authorListOptions }
                                                isMulti={ true }
                                                onChange={ ( options ) =>
                                                    setQuery( {
                                                        author: options,
                                                    } )
                                                }
                                                isResponsive={ false }
                                            />
                                        </Fragment>
                                    ) }
                                    { !! postListOptions.length && (
                                        <Fragment>
                                            <PBGRadioControl
                                                label={ __( 'Posts - Filter Rule', 'premium-blocks-for-gutenberg' ) }
                                                value={ postFilterRule }
                                                choices={ [
                                                    {
                                                        label: __( 'Include', 'premium-blocks-for-gutenberg' ),
                                                        value: 'post__in',
                                                    },
                                                    {
                                                        label: __( 'Exclude', 'premium-blocks-for-gutenberg' ),
                                                        value: 'post__not_in',
                                                    },
                                                ] }
                                                onChange={ ( value ) =>
                                                    setAttributes( {
                                                        postFilterRule: value,
                                                    } )
                                                }
                                                isDeselectable={ false }
                                                isMedium={ true }
                                            />
                                            <PBGAdvancedSelectControl
                                                label={ __( 'Posts', 'premium-blocks-for-gutenberg' ) }
                                                value={ exclude }
                                                options={ postListOptions }
                                                isMulti={ true }
                                                onChange={ ( options ) =>
                                                    setQuery( {
                                                        exclude: options,
                                                    } )
                                                }
                                                isResponsive={ false }
                                            />
                                        </Fragment>
                                    ) }
                                    <OrderControl { ...{ order, orderBy } } onChange={ setQuery } />
                                    <PBGToggleControl
                                        label={ __( 'Ignore Sticky Posts', 'premium-blocks-for-gutenberg' ) }
                                        checked={ sticky }
                                        onChange={ ( value ) =>
                                            setQuery( {
                                                sticky: value,
                                            } )
                                        }
                                    />
                                    <PBGRangeControl
                                        label={ __( 'Offset', 'premium-blocks-for-gutenberg' ) }
                                        onChange={ ( newOffsetNum ) => setQuery( { offset: newOffsetNum } ) }
                                        value={ offset }
                                        min={ 0 }
                                        defaultValue={ metadata.attributes.query.default.offset }
                                        help={ __(
                                            'This option is used to exclude number of initial posts from being display.',
                                            'premium-blocks-for-gutenberg'
                                        ) }
                                    />
                                    <PBGToggleControl
                                        label={ __( 'Exclude Current Post', 'premium-blocks-for-gutenberg' ) }
                                        checked={ currentPost }
                                        help={
                                            currentPost
                                                ? __(
                                                      'This option will remove the current post from the query.',
                                                      'premium-blocks-for-gutenberg'
                                                  )
                                                : ''
                                        }
                                        onChange={ ( value ) => setAttributes( { currentPost: value } ) }
                                    />
                                    <PBGTextControl
                                        label={ __( 'No Posts Message', 'premium-blocks-for-gutenberg' ) }
                                        value={ postDisplaytext }
                                        onChange={ ( value ) =>
                                            setAttributes( {
                                                postDisplaytext: value,
                                            } )
                                        }
                                        help={ __(
                                            'This message will be displayed when no posts are found.',
                                            'premium-blocks-for-gutenberg'
                                        ) }
                                    />
                                </Fragment>
                            ) }
                        </AdvancedPanel>
                        <AdvancedPanel
                            title={ __( 'Featured Image', 'premium-blocks-for-gutenberg' ) }
                            className="premium-panel-body"
                            panelName={ 'pbg-postgrid-feature-image' }
                        >
                            { style !== 'banner' && (
                                <PBGToggleControl
                                    label={ __( 'Show Feature Image' ) }
                                    checked={ displayPostImage }
                                    onChange={ ( value ) =>
                                        setAttributes( {
                                            displayPostImage: value,
                                        } )
                                    }
                                />
                            ) }
                            { displayPostImage && (
                                <Fragment>
                                    <PBGSelectControl
                                        label={ __( 'Image Size', 'premium-blocks-for-gutenberg' ) }
                                        options={ PremiumBlocksSettings.image_sizes }
                                        value={ imageSize }
                                        onChange={ ( newSizeImage ) =>
                                            setAttributes( {
                                                imageSize: newSizeImage,
                                            } )
                                        }
                                    />
                                    <PBGSelectControl
                                        label={ __( 'Hover Effect' ) }
                                        options={ HOVER_EFFECTS }
                                        value={ hoverEffect }
                                        onChange={ ( newEffect ) =>
                                            setAttributes( {
                                                hoverEffect: newEffect,
                                            } )
                                        }
                                    />
                                    { ( style === 'modern' || style === 'cards' ) && (
                                        <PBGSelectControl
                                            label={ __( 'Overlay Effect', 'premium-blocks-for-gutenberg' ) }
                                            options={ [
                                                {
                                                    label: __( 'None' ),
                                                    value: 'none',
                                                },
                                                {
                                                    label: __( 'Framed' ),
                                                    value: 'framed',
                                                },
                                                {
                                                    label: __( 'Diagonal' ),
                                                    value: 'diagonal',
                                                },
                                                {
                                                    label: __( 'Bordered' ),
                                                    value: 'bordered',
                                                },
                                                {
                                                    label: __( 'Squares' ),
                                                    value: 'squares',
                                                },
                                            ] }
                                            value={ overlayEffect }
                                            onChange={ ( value ) =>
                                                setAttributes( {
                                                    overlayEffect: value,
                                                } )
                                            }
                                        />
                                    ) }
                                    <PBGResponsiveRangeControl
                                        label={ __( 'Height', 'premium-blocks-for-gutenberg' ) }
                                        value={ height }
                                        onChange={ ( newValue ) => setAttributes( { height: newValue } ) }
                                        showUnit={ true }
                                        units={ [ 'px', 'em' ] }
                                        min={ 0 }
                                        max={ 600 }
                                        step={ 1 }
                                    />
                                    <PBGSelectControl
                                        options={ THUMBNAIL_OPTIONS }
                                        label={ __( 'Thumbnail Fit' ) }
                                        value={ thumbnail }
                                        onChange={ ( value ) => setAttributes( { thumbnail: value } ) }
                                    />
                                    <PBGShapeControl
                                        label={ __( 'Shape Divider', 'premium-blocks-for-gutenberg' ) }
                                        shapeType="bottom"
                                        value={ shapeBottom }
                                        onChange={ ( value ) =>
                                            setAttributes( {
                                                shapeBottom: value,
                                            } )
                                        }
                                        defaultValue={ metadata.attributes.shapeBottom.default }
                                    />
                                </Fragment>
                            ) }
                        </AdvancedPanel>
                        <AdvancedPanel
                            title={ __( 'Display Options', 'premium-blocks-for-gutenberg' ) }
                            className="premium-panel-body"
                            panelName={ 'pbg-postgrid-display-options' }
                        >
                            <PBGRadioControl
                                choices={ [
                                    {
                                        value: 'h1',
                                        label: __( 'H1', 'premium-blocks-for-gutenberg' ),
                                    },
                                    {
                                        value: 'h2',
                                        label: __( 'H2', 'premium-blocks-for-gutenberg' ),
                                    },
                                    {
                                        value: 'h3',
                                        label: __( 'H3', 'premium-blocks-for-gutenberg' ),
                                    },
                                    {
                                        value: 'h4',
                                        label: __( 'H4', 'premium-blocks-for-gutenberg' ),
                                    },
                                    {
                                        value: 'h5',
                                        label: __( 'H5', 'premium-blocks-for-gutenberg' ),
                                    },
                                    {
                                        value: 'h6',
                                        label: __( 'H6', 'premium-blocks-for-gutenberg' ),
                                    },
                                ] }
                                value={ level }
                                onChange={ ( newValue ) => setAttributes( { level: newValue } ) }
                                label={ __( 'Title HTML Tag', 'premium-blocks-for-gutenberg' ) }
                                isMedium={ true }
                                isDeselectable={ false }
                            />
                            { style === 'cards' && (
                                <Fragment>
                                    <PBGToggleControl
                                        label={ __( 'Show Author Image', 'premium-blocks-for-gutenberg' ) }
                                        checked={ authorImg }
                                        onChange={ ( value ) => setAttributes( { authorImg: value } ) }
                                    />
                                    <PBGResponsiveRangeControl
                                        label={ __( 'Author Image Position', 'premium-blocks-for-gutenberg' ) }
                                        value={ authorImgPosition }
                                        min={ -100 }
                                        max={ 100 }
                                        onChange={ ( newValue ) =>
                                            setAttributes( {
                                                authorImgPosition: newValue,
                                            } )
                                        }
                                        defaultValue={ metadata.attributes.authorImgPosition.default }
                                    />
                                </Fragment>
                            ) }
                            <PBGResponsiveRangeControl
                                label={ __( 'Column Spacing', 'premium-blocks-for-gutenberg' ) }
                                value={ columnGap }
                                onChange={ ( newValue ) => setAttributes( { columnGap: newValue } ) }
                                min={ 0 }
                                max={ 50 }
                                showUnit={ true }
                                defaultValue={ metadata.attributes.columnGap.default }
                            />
                            <PBGResponsiveRangeControl
                                label={ __( 'Row Spacing', 'premium-blocks-for-gutenberg' ) }
                                value={ rowGap }
                                onChange={ ( newValue ) => setAttributes( { rowGap: newValue } ) }
                                showUnit={ true }
                                min={ 0 }
                                max={ 200 }
                                defaultValue={ metadata.attributes.rowGap.default }
                            />
                            <PBGResponsiveRadioControl
                                choices={ [
                                    {
                                        value: 'left',
                                        label: __( 'Left', 'premium-blocks-for-gutenberg' ),
                                        icon: Icons.alignLeft,
                                    },
                                    {
                                        value: 'center',
                                        label: __( 'Center', 'premium-blocks-for-gutenberg' ),
                                        icon: Icons.alignCenter,
                                    },
                                    {
                                        value: 'right',
                                        label: __( 'Right', 'premium-blocks-for-gutenberg' ),
                                        icon: Icons.alignRight,
                                    },
                                ] }
                                value={ align }
                                onChange={ ( newAlign ) =>
                                    setAttributes( {
                                        align: newAlign,
                                    } )
                                }
                                label={ __( 'Alignment', 'premium-blocks-for-gutenberg' ) }
                                showIcons={ true }
                            />
                            { style === 'banner' && (
                                <PBGResponsiveRadioControl
                                    choices={ [
                                        {
                                            value: 'flex-start',
                                            label: __( 'Top', 'premium-blocks-for-gutenberg' ),
                                            icon: AlignIcons.vertical_top,
                                        },
                                        {
                                            value: 'center',
                                            label: __( 'Center', 'premium-blocks-for-gutenberg' ),
                                            icon: AlignIcons.vertical_middle,
                                        },
                                        {
                                            value: 'flex-end',
                                            label: __( 'Bottom', 'premium-blocks-for-gutenberg' ),
                                            icon: AlignIcons.vertical_bottom,
                                        },
                                    ] }
                                    value={ verticalAlign }
                                    onChange={ ( newAlign ) =>
                                        setAttributes( {
                                            verticalAlign: newAlign,
                                        } )
                                    }
                                    label={ __( 'Vertical Alignment', 'premium-blocks-for-gutenberg' ) }
                                    showIcons={ true }
                                />
                            ) }
                            { ( ajaxPagination || showFilterTabs ) && (
                                <PBGToggleControl
                                    label={ __( 'Scroll After Pagination/Filter', 'premium-blocks-for-gutenberg' ) }
                                    checked={ scrollToTop }
                                    onChange={ ( value ) => setAttributes( { scrollToTop: value } ) }
                                    help={ __(
                                        'Automatically scroll to the top of the block after navigating through pagination or filter tabs.',
                                        'premium-blocks-for-gutenberg'
                                    ) }
                                />
                            ) }
                        </AdvancedPanel>
                        <AdvancedPanel
                            title={ __( 'Post Options', 'premium-blocks-for-gutenberg' ) }
                            className="premium-panel-body"
                            panelName={ 'pbg-postgrid-post-options' }
                        >
                            <PBGToggleControl
                                label={ __( 'Show Title', 'premium-blocks-for-gutenberg' ) }
                                checked={ displayPostTitle }
                                onChange={ ( value ) => setAttributes( { displayPostTitle: value } ) }
                            />
                            <PBGToggleControl
                                label={ __( 'Show Author', 'premium-blocks-for-gutenberg' ) }
                                checked={ showAuthor }
                                onChange={ ( value ) => setAttributes( { showAuthor: value } ) }
                            />
                            <PBGToggleControl
                                label={ __( 'Show Date', 'premium-blocks-for-gutenberg' ) }
                                checked={ showDate }
                                onChange={ () => setAttributes( { showDate: ! showDate } ) }
                            />
                            <PBGToggleControl
                                label={ __( 'Show Comments', 'premium-blocks-for-gutenberg' ) }
                                checked={ showComments }
                                onChange={ () =>
                                    setAttributes( {
                                        showComments: ! showComments,
                                    } )
                                }
                            />
                            <PBGToggleControl
                                label={ __( 'Show Meta Icons', 'premium-blocks-for-gutenberg' ) }
                                checked={ showMetaIcons }
                                onChange={ ( value ) =>
                                    setAttributes( { showMetaIcons: value } )
                                }
                            />
                            <PBGAdvancedSelectControl
                                label={ __( 'Meta Taxonomies', 'premium-blocks-for-gutenberg' ) }
                                value={ metaTaxonomies }
                                options={ taxonomiesOptions }
                                isMulti={ true }
                                onChange={ ( options ) => setAttributes( { metaTaxonomies: options } ) }
                                isResponsive={ false }
                            />
                            <PBGToggleControl
                                label={ __( 'Open Links in New Tab', 'premium-blocks-for-gutenberg' ) }
                                checked={ newTab }
                                onChange={ () => setAttributes( { newTab: ! newTab } ) }
                            />
                            <PBGSelectControl
                                label={ __( 'Separator', 'premium-blocks-for-gutenberg' ) }
                                options={ [
                                    {
                                        label: __( 'Default (Dot)', 'premium-blocks-for-gutenberg' ),
                                        value: 'dot',
                                    },
                                    {
                                        label: __( 'Space', 'premium-blocks-for-gutenberg' ),
                                        value: 'space',
                                    },
                                    {
                                        label: __( 'Comma', 'premium-blocks-for-gutenberg' ),
                                        value: 'comma',
                                    },
                                    {
                                        label: __( 'Dash', 'premium-blocks-for-gutenberg' ),
                                        value: 'dash',
                                    },
                                    {
                                        label: __( 'Pipe', 'premium-blocks-for-gutenberg' ),
                                        value: 'pipe',
                                    },
                                ] }
                                value={ metaSeparator }
                                onChange={ ( value ) => setAttributes( { metaSeparator: value } ) }
                            />
                        </AdvancedPanel>
                        <AdvancedPanel
                            title={ __( 'Post Content', 'premium-blocks-for-gutenberg' ) }
                            className="premium-panel-body"
                            panelName={ 'pbg-postgrid-post-content' }
                        >
                            <PBGToggleControl
                                label={ __( 'Show Post Content', 'premium-blocks-for-gutenberg' ) }
                                checked={ showContent }
                                onChange={ ( value ) => setAttributes( { showContent: value } ) }
                            />
                            { showContent && (
                                <Fragment>
                                    <PBGSelectControl
                                        label={ __( 'Get Content From' ) }
                                        options={ [
                                            {
                                                label: 'Post Full Content',
                                                value: 'Post Full Content',
                                            },
                                            {
                                                label: 'Post Excerpt',
                                                value: 'Post Excerpt',
                                            },
                                        ] }
                                        value={ displayPostExcerpt }
                                        onChange={ ( newExcerpt ) =>
                                            setAttributes( {
                                                displayPostExcerpt: newExcerpt,
                                            } )
                                        }
                                    />
                                    { displayPostExcerpt === 'Post Excerpt' && (
                                        <PBGRangeControl
                                            label={ __( 'Excerpt Length', 'premium-blocks-for-gutenberg' ) }
                                            value={ excerptLen }
                                            min={ 1 }
                                            max={ 200 }
                                            onChange={ ( newValue ) =>
                                                setAttributes( {
                                                    excerptLen: newValue,
                                                } )
                                            }
                                            defaultValue={ metadata.attributes.excerptLen.default }
                                        />
                                    ) }
                                    <PBGToggleControl
                                        label={ __( 'Show Button Link', 'premium-blocks-for-gutenberg' ) }
                                        checked={ excerptTypeLink }
                                        onChange={ ( value ) =>
                                            setAttributes( {
                                                excerptTypeLink: value,
                                            } )
                                        }
                                    />
                                    { excerptTypeLink && (
                                        <Fragment>
                                            <PBGTextControl
                                                label={ __( 'Read More Text' ) }
                                                value={ readMoreText }
                                                onChange={ ( newText ) =>
                                                    setAttributes( {
                                                        readMoreText: newText,
                                                    } )
                                                }
                                            />
                                            <PBGToggleControl
                                                label={ __( 'Full Width' ) }
                                                checked={ fullWidth }
                                                onChange={ () =>
                                                    setAttributes( {
                                                        fullWidth: ! fullWidth,
                                                    } )
                                                }
                                            />
                                        </Fragment>
                                    ) }
                                </Fragment>
                            ) }
                        </AdvancedPanel>
                        <AdvancedPanel
                            title={ __( 'Pagination', 'premium-blocks-for-gutenberg' ) }
                            className="premium-panel-body"
                            panelName={ 'pbg-postgrid-pagination' }
                        >
                            <PBGToggleControl
                                label={ __( 'Enable Pagination' ) }
                                checked={ pagination }
                                onChange={ ( value ) => setAttributes( { pagination: value } ) }
                            />
                            { pagination && (
                                <Fragment>
                                    <PBGPresetsControl
                                        label={ __( 'Pagination Presets', 'premium-blocks-for-gutenberg' ) }
                                        setAttributes={ setAttributes }
                                        presets={ paginationPresets }
                                        presetInputType="dropdown"
                                        presetValue={ paginationStyle }
                                        onChangePreset={ ( newPreset ) =>
                                            setAttributes( {
                                                paginationStyle: newPreset,
                                            } )
                                        }
                                    />
                                    <PBGRangeControl
                                        label={ __( 'Page Limit', 'premium-blocks-for-gutenberg' ) }
                                        value={ pageLimit }
                                        onChange={ ( newValue ) =>
                                            setAttributes( {
                                                pageLimit: newValue,
                                            } )
                                        }
                                        defaultValue={ metadata.attributes.pageLimit.default }
                                    />
                                    <PBGToggleControl
                                        label={ __(
                                            'Enable Pagination Next/Prev Strings',
                                            'premium-blocks-for-gutenberg'
                                        ) }
                                        checked={ showPrevNext }
                                        onChange={ ( value ) =>
                                            setAttributes( {
                                                showPrevNext: value,
                                            } )
                                        }
                                    />
                                    { showPrevNext && (
                                        <Fragment>
                                            <PBGTextControl
                                                label={ __( 'Previous Page String', 'premium-blocks-for-gutenberg' ) }
                                                value={ prevString }
                                                onChange={ ( newText ) =>
                                                    setAttributes( {
                                                        prevString: newText,
                                                    } )
                                                }
                                            />
                                            <PBGTextControl
                                                label={ __( 'Next Page String', 'premium-blocks-for-gutenberg' ) }
                                                value={ nextString }
                                                onChange={ ( newText ) =>
                                                    setAttributes( {
                                                        nextString: newText,
                                                    } )
                                                }
                                            />
                                        </Fragment>
                                    ) }
                                    <PBGResponsiveRadioControl
                                        choices={ [
                                            {
                                                value: 'left',
                                                label: __( 'Left', 'premium-blocks-for-gutenberg' ),
                                                icon: Icons.alignLeft,
                                            },
                                            {
                                                value: 'center',
                                                label: __( 'Center', 'premium-blocks-for-gutenberg' ),
                                                icon: Icons.alignCenter,
                                            },
                                            {
                                                value: 'right',
                                                label: __( 'Right', 'premium-blocks-for-gutenberg' ),
                                                icon: Icons.alignRight,
                                            },
                                        ] }
                                        value={ paginationPosition }
                                        onChange={ ( newAlign ) =>
                                            setAttributes( {
                                                paginationPosition: newAlign,
                                            } )
                                        }
                                        label={ __( 'Alignment', 'premium-blocks-for-gutenberg' ) }
                                        showIcons={ true }
                                    />
                                    <PBGToggleControl
                                        label={ __( 'AJAX Pagination', 'premium-blocks-for-gutenberg' ) }
                                        checked={ ajaxPagination }
                                        disabled={ showFilterTabs }
                                        onChange={ ( value ) =>
                                            setAttributes( {
                                                ajaxPagination: value,
                                            } )
                                        }
                                    />
                                    { showFilterTabs && (
                                        <p className="pbg-info-message">
                                            AJAX Pagination is automatically enabled when Filter Tabs are active. To use
                                            non-AJAX Pagination, please disable Filter Tabs.
                                        </p>
                                    ) }
                                </Fragment>
                            ) }
                        </AdvancedPanel>
                        <AdvancedPanel
                            title={ __( 'Filter Tabs', 'premium-blocks-for-gutenberg' ) }
                            className="premium-panel-body"
                            panelName={ 'pbg-postgrid-filter-tabs' }
                        >
                            <PBGToggleControl
                                label={ __( 'Show Filter Tabs', 'premium-blocks-for-gutenberg' ) }
                                checked={ showFilterTabs }
                                onChange={ ( value ) =>
                                    setAttributes( {
                                        showFilterTabs: value,
                                        ajaxPagination: true,
                                    } )
                                }
                            />
                            { showFilterTabs && (
                                <Fragment>
                                    <PBGAdvancedSelectControl
                                        label={ __( 'Filter Taxonomy', 'premium-blocks-for-gutenberg' ) }
                                        value={ filterTaxonomy }
                                        options={ taxonomiesOptions }
                                        onChange={ ( options ) =>
                                            setAttributes( {
                                                filterTaxonomy: options,
                                            } )
                                        }
                                        isResponsive={ false }
                                    />
                                    { filterTaxonomy && ! taxQuery?.[ filterTaxonomy ]?.terms && (
                                        <PBGAdvancedSelectControl
                                            label={ __( 'Filter Taxonomy - Terms', 'premium-blocks-for-gutenberg' ) }
                                            value={ filterTaxonomyTerms }
                                            options={ taxonomyTermsOptions }
                                            onChange={ ( options ) =>
                                                setAttributes( {
                                                    filterTaxonomyTerms: options,
                                                } )
                                            }
                                            isMulti={ true }
                                            isResponsive={ false }
                                        />
                                    ) }
                                    <PBGToggleControl
                                        label={ __( 'Show First Filter', 'premium-blocks-for-gutenberg' ) }
                                        checked={ enableFirstFilter }
                                        onChange={ ( value ) =>
                                            setAttributes( {
                                                enableFirstFilter: value,
                                            } )
                                        }
                                    />
                                    { enableFirstFilter ? (
                                        <PBGTextControl
                                            label={ __( 'First Filter label', 'premium-blocks-for-gutenberg' ) }
                                            value={ firstFilterLabel }
                                            onChange={ ( value ) =>
                                                setAttributes( {
                                                    firstFilterLabel: value,
                                                } )
                                            }
                                        />
                                    ) : (
                                        <PBGAdvancedSelectControl
                                            label={ __( 'Default Active Filter', 'premium-blocks-for-gutenberg' ) }
                                            value={ activeFilterTab }
                                            options={ defaultFiltersOptions }
                                            onChange={ ( options ) =>
                                                setAttributes( {
                                                    activeFilterTab: options,
                                                } )
                                            }
                                            isResponsive={ false }
                                        />
                                    ) }
                                    <PBGTextControl
                                        label={ __( 'URL Filter Flag', 'premium-blocks-for-gutenberg' ) }
                                        value={ urlFilterFlag }
                                        onChange={ ( value ) =>
                                            setAttributes( {
                                                urlFilterFlag: value,
                                            } )
                                        }
                                        help={ __(
                                            'This is used to activate specific filter tab using links on other pages. Example: your-domain.com/?cat=<term>. Leave it empty to disable this feature.',
                                            'premium-blocks-for-gutenberg'
                                        ) }
                                    />
                                    <PBGResponsiveRadioControl
                                        choices={ [
                                            {
                                                value: 'flex-start',
                                                label: __( 'Left', 'premium-blocks-for-gutenberg' ),
                                                icon: Icons.alignLeft,
                                            },
                                            {
                                                value: 'center',
                                                label: __( 'Center', 'premium-blocks-for-gutenberg' ),
                                                icon: Icons.alignCenter,
                                            },
                                            {
                                                value: 'flex-end',
                                                label: __( 'Right', 'premium-blocks-for-gutenberg' ),
                                                icon: Icons.alignRight,
                                            },
                                        ] }
                                        value={ filtersAlign }
                                        onChange={ ( newAlign ) =>
                                            setAttributes( {
                                                filtersAlign: newAlign,
                                            } )
                                        }
                                        label={ __( 'Alignment', 'premium-blocks-for-gutenberg' ) }
                                        showIcons={ true }
                                    />
                                    <PBGResponsiveRangeControl
                                        label={ __( 'Gap Between Tabs', 'premium-blocks-for-gutenberg' ) }
                                        value={ filtersGap }
                                        onChange={ ( newValue ) =>
                                            setAttributes( {
                                                filtersGap: newValue,
                                            } )
                                        }
                                        showUnit={ true }
                                        defaultValue={ metadata.attributes.filtersGap.default }
                                    />
                                    <PBGResponsiveRangeControl
                                        label={ __( 'Spacing Bottom', 'premium-blocks-for-gutenberg' ) }
                                        value={ filtersSpacingBottom }
                                        onChange={ ( newValue ) =>
                                            setAttributes( {
                                                filtersSpacingBottom: newValue,
                                            } )
                                        }
                                        showUnit={ true }
                                        defaultValue={ metadata.attributes.filtersSpacingBottom.default }
                                    />
                                </Fragment>
                            ) }
                        </AdvancedPanel>
                    </InspectorTab>
                    <InspectorTab key={ 'style' }>
                        <AdvancedPanel
                            title={ __( 'Title Style', 'premium-blocks-for-gutenberg' ) }
                            className="premium-panel-body"
                            panelName={ 'pbg-postgrid-title-style' }
                        >
                            <PBGTypoControl
                                value={ titleTypography }
                                onChange={ ( newValue ) => setAttributes( { titleTypography: newValue } ) }
                            />
                            <PBGColorControl
                                label={ __( 'Color', 'premium-blocks-for-gutenberg' ) }
                                colorValue={ titleColor }
                                onColorChange={ ( newValue ) => setAttributes( { titleColor: newValue } ) }
                            />
                            <PBGColorControl
                                label={ __( 'Hover Color', 'premium-blocks-for-gutenberg' ) }
                                colorValue={ titleHoverColor }
                                onColorChange={ ( newValue ) => setAttributes( { titleHoverColor: newValue } ) }
                            />
                            <PBGResponsiveRangeControl
                                label={ __( 'Bottom Spacing', 'premium-blocks-for-gutenberg' ) }
                                value={ titleBottomSpacing }
                                onChange={ ( newValue ) =>
                                    setAttributes( {
                                        titleBottomSpacing: newValue,
                                    } )
                                }
                                showUnit={ true }
                                units={ [ 'px', 'em', '%' ] }
                                min={ 0 }
                                max={ 100 }
                            />
                        </AdvancedPanel>
                        { style === 'banner' && (
                            <AdvancedPanel
                                title={ __( 'Taxonomies', 'premium-blocks-for-gutenberg' ) }
                                className="premium-panel-body"
                                panelName={ 'pbg-postgrid-taxonomies-style' }
                            >
                                <PBGTypoControl
                                    value={ catTypography }
                                    onChange={ ( newValue ) =>
                                        setAttributes( {
                                            catTypography: newValue,
                                        } )
                                    }
                                />
                                <PBGColorControl
                                    label={ __( 'Color', 'premium-blocks-for-gutenberg' ) }
                                    colorValue={ catColor }
                                    onColorChange={ ( newValue ) => setAttributes( { catColor: newValue } ) }
                                />
                                <PBGColorControl
                                    label={ __( 'Hover Color', 'premium-blocks-for-gutenberg' ) }
                                    colorValue={ hoverCatColor }
                                    onColorChange={ ( newValue ) =>
                                        setAttributes( {
                                            hoverCatColor: newValue,
                                        } )
                                    }
                                />
                                <PBGColorControl
                                    label={ __( 'Background Color', 'premium-blocks-for-gutenberg' ) }
                                    colorValue={ backCat }
                                    onColorChange={ ( newValue ) => setAttributes( { backCat: newValue } ) }
                                />
                                <PBGColorControl
                                    label={ __( 'Background Hover Color', 'premium-blocks-for-gutenberg' ) }
                                    colorValue={ backHoverCat }
                                    onColorChange={ ( newValue ) =>
                                        setAttributes( {
                                            backHoverCat: newValue,
                                        } )
                                    }
                                />
                                <PBGBorderControl
                                    label={ __( 'Border', 'premium-blocks-for-gutenberg' ) }
                                    value={ catBorder }
                                    onChange={ ( value ) =>
                                        setAttributes( {
                                            catBorder: value,
                                        } )
                                    }
                                />
                                <PBGSpacingControl
                                    label={ __( 'Padding', 'premium-blocks-for-gutenberg' ) }
                                    value={ catPadding }
                                    onChange={ ( value ) =>
                                        setAttributes( {
                                            catPadding: value,
                                        } )
                                    }
                                    showUnits={ true }
                                    responsive={ true }
                                />
                            </AdvancedPanel>
                        ) }
                        { displayPostImage && (
                            <AdvancedPanel
                                title={ __( 'Image Style', 'premium-blocks-for-gutenberg' ) }
                                className="premium-panel-body"
                                panelName={ 'pbg-postgrid-image-style' }
                            >
                                { ( style === 'modern' || style === 'cards' ) && (
                                    <PBGColorControl
                                        label={ __( 'Plus Sign Color', 'premium-blocks-for-gutenberg' ) }
                                        colorValue={ plusColor }
                                        colorDefault={ metadata.attributes.plusColor.default }
                                        onColorChange={ ( newValue ) =>
                                            setAttributes( {
                                                plusColor: newValue,
                                            } )
                                        }
                                    />
                                ) }
                                { overlayEffect === 'bordered' && (
                                    <PBGColorControl
                                        label={ __( 'Border Color', 'premium-blocks-for-gutenberg' ) }
                                        colorValue={ borderedColor }
                                        onColorChange={ ( newValue ) =>
                                            setAttributes( {
                                                borderedColor: newValue,
                                            } )
                                        }
                                    />
                                ) }
                                <PBGColorControl
                                    label={ __( 'Overlay Color', 'premium-blocks-for-gutenberg' ) }
                                    colorValue={ colorOverlay }
                                    onColorChange={ ( newValue ) =>
                                        setAttributes( {
                                            colorOverlay: newValue,
                                        } )
                                    }
                                />
                                <PBGColorControl
                                    label={ __( 'Hover Overlay Color', 'premium-blocks-for-gutenberg' ) }
                                    colorValue={ colorOverlayHover }
                                    onColorChange={ ( newValue ) =>
                                        setAttributes( {
                                            colorOverlayHover: newValue,
                                        } )
                                    }
                                />
                                { ( hoverEffect == 'zoomin' ||
                                    hoverEffect == 'zoomout' ||
                                    hoverEffect == 'scale' ||
                                    hoverEffect == 'trans' ) && (
                                    <PBGFiltersControl
                                        label={ __( 'CSS Filters' ) }
                                        value={ filter }
                                        onChange={ ( newValue ) =>
                                            setAttributes( {
                                                filter: newValue,
                                            } )
                                        }
                                    />
                                ) }
                                { ( hoverEffect == 'zoomin' ||
                                    hoverEffect == 'zoomout' ||
                                    hoverEffect == 'scale' ||
                                    hoverEffect == 'trans' ) && (
                                    <PBGFiltersControl
                                        label={ __( 'Hover CSS Filters' ) }
                                        value={ Hoverfilter }
                                        onChange={ ( newValue ) =>
                                            setAttributes( {
                                                Hoverfilter: newValue,
                                            } )
                                        }
                                    />
                                ) }
                            </AdvancedPanel>
                        ) }
                        <AdvancedPanel
                            title={ __( 'Meta', 'premium-blocks-for-gutenberg' ) }
                            className="premium-panel-body"
                            panelName={ 'pbg-postgrid-meta-style' }
                        >
                            <PBGTypoControl
                                value={ metaTypography }
                                onChange={ ( newValue ) => setAttributes( { metaTypography: newValue } ) }
                            />
                            <PBGColorControl
                                label={ __( 'Metadata Color', 'premium-blocks-for-gutenberg' ) }
                                colorValue={ metaColor }
                                colorDefault={ metadata.attributes.metaColor.default }
                                onColorChange={ ( value ) => setAttributes( { metaColor: value } ) }
                            />
                            <PBGColorControl
                                label={ __( 'Links Hover Color', 'premium-blocks-for-gutenberg' ) }
                                colorValue={ metaHoverColor }
                                onColorChange={ ( value ) => setAttributes( { metaHoverColor: value } ) }
                            />
                            <PBGColorControl
                                label={ __( 'Separator Color', 'premium-blocks-for-gutenberg' ) }
                                colorValue={ sepColor }
                                onColorChange={ ( value ) => setAttributes( { sepColor: value } ) }
                            />
                        </AdvancedPanel>
                        { pagination && (
                            <AdvancedPanel
                                title={ __( 'Pagination', 'premium-blocks-for-gutenberg' ) }
                                className="premium-panel-body"
                                panelName={ 'pbg-postgrid-pagination-style' }
                            >
                                <PBGTypoControl
                                    value={ paginationTypography }
                                    onChange={ ( newValue ) =>
                                        setAttributes( {
                                            paginationTypography: newValue,
                                        } )
                                    }
                                />
                                <InsideTabs>
                                    <InsideTab tabTitle={ __( 'Normal', 'premium-blocks-for-gutenberg' ) }>
                                        <PBGColorControl
                                            label={ __( 'Color', 'premium-blocks-for-gutenberg' ) }
                                            colorValue={ paginationColor }
                                            onColorChange={ ( newValue ) =>
                                                setAttributes( {
                                                    paginationColor: newValue,
                                                } )
                                            }
                                        />
                                        <PBGColorControl
                                            label={ __( 'Background Color', 'premium-blocks-for-gutenberg' ) }
                                            colorValue={ paginationBackColor }
                                            onColorChange={ ( newValue ) =>
                                                setAttributes( {
                                                    paginationBackColor: newValue,
                                                } )
                                            }
                                        />
                                        <PBGBorderControl
                                            label={ __( 'Border', 'premium-blocks-for-gutenberg' ) }
                                            value={ paginationBorder }
                                            onChange={ ( value ) =>
                                                setAttributes( {
                                                    paginationBorder: value,
                                                } )
                                            }
                                        />
                                    </InsideTab>
                                    <InsideTab tabTitle={ __( 'Hover', 'premium-blocks-for-gutenberg' ) }>
                                        <PBGColorControl
                                            label={ __( 'Color', 'premium-blocks-for-gutenberg' ) }
                                            colorValue={ paginationHoverColor }
                                            onColorChange={ ( newValue ) =>
                                                setAttributes( {
                                                    paginationHoverColor: newValue,
                                                } )
                                            }
                                        />
                                        <PBGColorControl
                                            label={ __( 'Background Color', 'premium-blocks-for-gutenberg' ) }
                                            colorValue={ paginationHoverback }
                                            onColorChange={ ( newValue ) =>
                                                setAttributes( {
                                                    paginationHoverback: newValue,
                                                } )
                                            }
                                        />
                                        <PBGBorderControl
                                            label={ __( 'Border', 'premium-blocks-for-gutenberg' ) }
                                            value={ paginationHoverBorder }
                                            onChange={ ( value ) =>
                                                setAttributes( {
                                                    paginationHoverBorder: value,
                                                } )
                                            }
                                        />
                                    </InsideTab>
                                    <InsideTab tabTitle={ __( 'Active', 'premium-blocks-for-gutenberg' ) }>
                                        <PBGColorControl
                                            label={ __( 'Color', 'premium-blocks-for-gutenberg' ) }
                                            colorValue={ paginationActiveColor }
                                            onColorChange={ ( newValue ) =>
                                                setAttributes( {
                                                    paginationActiveColor: newValue,
                                                } )
                                            }
                                        />
                                        <PBGColorControl
                                            label={ __( 'Background Color', 'premium-blocks-for-gutenberg' ) }
                                            colorValue={ paginationActiveBack }
                                            onColorChange={ ( newValue ) =>
                                                setAttributes( {
                                                    paginationActiveBack: newValue,
                                                } )
                                            }
                                        />
                                        <PBGBorderControl
                                            label={ __( 'Border', 'premium-blocks-for-gutenberg' ) }
                                            value={ paginationActiveBorder }
                                            onChange={ ( value ) =>
                                                setAttributes( {
                                                    paginationActiveBorder: value,
                                                } )
                                            }
                                        />
                                    </InsideTab>
                                </InsideTabs>
                                <PBGSpacingControl
                                    label={ __( 'Padding', 'premium-blocks-for-gutenberg' ) }
                                    value={ paginationPadding }
                                    onChange={ ( value ) =>
                                        setAttributes( {
                                            paginationPadding: value,
                                        } )
                                    }
                                    showUnits={ true }
                                    responsive={ true }
                                />
                                <PBGSpacingControl
                                    label={ __( 'Margin', 'premium-blocks-for-gutenberg' ) }
                                    value={ paginationMargin }
                                    onChange={ ( value ) =>
                                        setAttributes( {
                                            paginationMargin: value,
                                        } )
                                    }
                                    showUnits={ true }
                                    responsive={ true }
                                />
                            </AdvancedPanel>
                        ) }
                        { showFilterTabs && (
                            <AdvancedPanel
                                title={ __( 'Filter Tabs', 'premium-blocks-for-gutenberg' ) }
                                className="premium-panel-body"
                                panelName={ 'pbg-gallery-filter-style' }
                            >
                                <PBGTypoControl
                                    value={ filtersTypography }
                                    onChange={ ( newValue ) =>
                                        setAttributes( {
                                            filtersTypography: newValue,
                                        } )
                                    }
                                />
                                <InsideTabs>
                                    <InsideTab tabTitle={ __( 'Normal', 'premium-blocks-for-gutenberg' ) }>
                                        <PBGColorControl
                                            label={ __( 'Color', 'premium-blocks-for-gutenberg' ) }
                                            colorValue={ filtersColor }
                                            onColorChange={ ( newValue ) =>
                                                setAttributes( {
                                                    filtersColor: newValue,
                                                } )
                                            }
                                        />
                                        <PBGShadowControl
                                            label={ __( 'Text Shadow', 'premium-blocks-for-gutenberg' ) }
                                            value={ filtersShadow }
                                            onChange={ ( value ) =>
                                                setAttributes( {
                                                    filtersShadow: value,
                                                } )
                                            }
                                        />
                                        <PBGBackgroundControl
                                            value={ filtersBack }
                                            onChange={ ( value ) =>
                                                setAttributes( {
                                                    filtersBack: value,
                                                } )
                                            }
                                            backgroundImage={ false }
                                        />
                                        <PBGBorderControl
                                            label={ __( 'Border', 'premium-blocks-for-gutenberg' ) }
                                            value={ filtersBorder }
                                            onChange={ ( value ) =>
                                                setAttributes( {
                                                    filtersBorder: value,
                                                } )
                                            }
                                            defaultValue={ metadata.attributes.filtersBorder.default }
                                        />
                                        <PBGShadowControl
                                            boxShadow={ true }
                                            value={ filtersBoxShadow }
                                            onChange={ ( value ) =>
                                                setAttributes( {
                                                    filtersBoxShadow: value,
                                                } )
                                            }
                                        />
                                    </InsideTab>
                                    <InsideTab tabTitle={ __( 'Hover', 'premium-blocks-for-gutenberg' ) }>
                                        <PBGColorControl
                                            label={ __( 'Color', 'premium-blocks-for-gutenberg' ) }
                                            colorValue={ filtersHoverColor }
                                            onColorChange={ ( newValue ) =>
                                                setAttributes( {
                                                    filtersHoverColor: newValue,
                                                } )
                                            }
                                            colorDefault={ metadata.attributes.filtersHoverColor.default }
                                        />
                                        <PBGShadowControl
                                            label={ __( 'Text Shadow', 'premium-blocks-for-gutenberg' ) }
                                            value={ filtersHoverShadow }
                                            onChange={ ( value ) =>
                                                setAttributes( {
                                                    filtersHoverShadow: value,
                                                } )
                                            }
                                        />
                                        <PBGBackgroundControl
                                            value={ filtersHoverBack }
                                            onChange={ ( value ) =>
                                                setAttributes( {
                                                    filtersHoverBack: value,
                                                } )
                                            }
                                            backgroundImage={ false }
                                            defaultValue={ metadata.attributes.filtersHoverBack.default }
                                        />
                                        <PBGBorderControl
                                            label={ __( 'Border', 'premium-blocks-for-gutenberg' ) }
                                            value={ filtersHoverBorder }
                                            onChange={ ( value ) =>
                                                setAttributes( {
                                                    filtersHoverBorder: value,
                                                } )
                                            }
                                        />
                                        <PBGShadowControl
                                            boxShadow={ true }
                                            value={ filtersHoverBoxShadow }
                                            onChange={ ( value ) =>
                                                setAttributes( {
                                                    filtersHoverBoxShadow: value,
                                                } )
                                            }
                                        />
                                    </InsideTab>
                                    <InsideTab tabTitle={ __( 'Active', 'premium-blocks-for-gutenberg' ) }>
                                        <PBGColorControl
                                            label={ __( 'Color', 'premium-blocks-for-gutenberg' ) }
                                            colorValue={ filtersActiveColor }
                                            onColorChange={ ( newValue ) =>
                                                setAttributes( {
                                                    filtersActiveColor: newValue,
                                                } )
                                            }
                                            colorDefault={ metadata.attributes.filtersActiveColor.default }
                                        />
                                        <PBGShadowControl
                                            label={ __( 'Text Shadow', 'premium-blocks-for-gutenberg' ) }
                                            value={ filtersActiveShadow }
                                            onChange={ ( value ) =>
                                                setAttributes( {
                                                    filtersActiveShadow: value,
                                                } )
                                            }
                                        />
                                        <PBGBackgroundControl
                                            value={ filtersActiveBack }
                                            onChange={ ( value ) =>
                                                setAttributes( {
                                                    filtersActiveBack: value,
                                                } )
                                            }
                                            backgroundImage={ false }
                                            defaultValue={ metadata.attributes.filtersActiveBack.default }
                                        />
                                        <PBGBorderControl
                                            label={ __( 'Border', 'premium-blocks-for-gutenberg' ) }
                                            value={ filtersActiveBorder }
                                            onChange={ ( value ) =>
                                                setAttributes( {
                                                    filtersActiveBorder: value,
                                                } )
                                            }
                                        />
                                        <PBGShadowControl
                                            boxShadow={ true }
                                            value={ filtersActiveBoxShadow }
                                            onChange={ ( value ) =>
                                                setAttributes( {
                                                    filtersActiveBoxShadow: value,
                                                } )
                                            }
                                        />
                                    </InsideTab>
                                </InsideTabs>
                                <PBGSpacingControl
                                    label={ __( 'Padding', 'premium-blocks-for-gutenberg' ) }
                                    value={ filtersPadding }
                                    onChange={ ( value ) => setAttributes( { filtersPadding: value } ) }
                                    responsive={ true }
                                    showUnits={ true }
                                    defaultValue={ metadata.attributes.filtersPadding.default }
                                />
                            </AdvancedPanel>
                        ) }
                        <AdvancedPanel
                            title={ __( 'Content Box', 'premium-blocks-for-gutenberg' ) }
                            className={ `premium-panel-body` }
                            panelName={ 'pbg-postgrid-contentbox-style' }
                        >
                            { showContent && (
                                <Fragment>
                                    <PBGTypoControl
                                        value={ contentTypography }
                                        onChange={ ( newValue ) =>
                                            setAttributes( {
                                                contentTypography: newValue,
                                            } )
                                        }
                                    />
                                    <PBGColorControl
                                        label={ __( 'Color', 'premium-blocks-for-gutenberg' ) }
                                        colorValue={ contentColor }
                                        onColorChange={ ( newValue ) =>
                                            setAttributes( {
                                                contentColor: newValue,
                                            } )
                                        }
                                    />
                                    <PBGSpacingControl
                                        label={ __( 'Text Margin', 'premium-blocks-for-gutenberg' ) }
                                        value={ contentMargin }
                                        onChange={ ( value ) =>
                                            setAttributes( {
                                                contentMargin: value,
                                            } )
                                        }
                                        showUnits={ true }
                                        responsive={ true }
                                    />
                                </Fragment>
                            ) }
                            <PBGColorControl
                                label={ __( 'Background Color', 'premium-blocks-for-gutenberg' ) }
                                colorValue={ contentBackground }
                                onColorChange={ ( newValue ) =>
                                    setAttributes( {
                                        contentBackground: newValue,
                                    } )
                                }
                            />
                            <PBGShadowControl
                                boxShadow={ true }
                                value={ contentBoxShadow }
                                onChange={ ( value ) => setAttributes( { contentBoxShadow: value } ) }
                            />
                            <PBGSpacingControl
                                value={ contentPadding }
                                responsive={ true }
                                showUnits={ true }
                                label={ __( 'Padding', 'premium-blocks-for-gutenberg' ) }
                                onChange={ ( value ) => setAttributes( { contentPadding: value } ) }
                            />
                            <PBGSpacingControl
                                value={ contentBoxMargin }
                                responsive={ true }
                                showUnits={ true }
                                label={ __( 'Margin', 'premium-blocks-for-gutenberg' ) }
                                onChange={ ( value ) => setAttributes( { contentBoxMargin: value } ) }
                            />
                        </AdvancedPanel>
                        { excerptTypeLink && showContent && (
                            <AdvancedPanel
                                title={ __( 'Button Style' ) }
                                className="premium-panel-body"
                                panelName={ 'pbg-postgrid-button-style' }
                            >
                                <PBGTypoControl
                                    value={ btnTypography }
                                    onChange={ ( newValue ) =>
                                        setAttributes( {
                                            btnTypography: newValue,
                                        } )
                                    }
                                />
                                <PBGResponsiveRangeControl
                                    label={ __( 'Button Spacing', 'premium-blocks-for-gutenberg' ) }
                                    value={ buttonSpacing }
                                    onChange={ ( newValue ) =>
                                        setAttributes( {
                                            buttonSpacing: newValue,
                                        } )
                                    }
                                    min={ 0 }
                                    max={ 360 }
                                />
                                <InsideTabs>
                                    <InsideTab tabTitle={ __( 'Normal', 'premium-blocks-for-gutenberg' ) }>
                                        <PBGColorControl
                                            label={ __( 'Color', 'premium-blocks-for-gutenberg' ) }
                                            colorValue={ buttonColor }
                                            onColorChange={ ( newValue ) =>
                                                setAttributes( {
                                                    buttonColor: newValue,
                                                } )
                                            }
                                        />
                                        <PBGColorControl
                                            label={ __( 'Background Color', 'premium-blocks-for-gutenberg' ) }
                                            colorValue={ buttonBackground }
                                            onColorChange={ ( newValue ) =>
                                                setAttributes( {
                                                    buttonBackground: newValue,
                                                } )
                                            }
                                        />
                                        <PBGBorderControl
                                            label={ __( 'Border', 'premium-blocks-for-gutenberg' ) }
                                            value={ btnBorder }
                                            onChange={ ( value ) =>
                                                setAttributes( {
                                                    btnBorder: value,
                                                } )
                                            }
                                        />
                                    </InsideTab>
                                    <InsideTab tabTitle={ __( 'Hover', 'premium-blocks-for-gutenberg' ) }>
                                        <PBGColorControl
                                            label={ __( 'Hover Color', 'premium-blocks-for-gutenberg' ) }
                                            colorValue={ buttonhover }
                                            onColorChange={ ( newValue ) =>
                                                setAttributes( {
                                                    buttonhover: newValue,
                                                } )
                                            }
                                        />
                                        <PBGColorControl
                                            label={ __( 'Hover Background Color', 'premium-blocks-for-gutenberg' ) }
                                            colorValue={ hoverBackground }
                                            onColorChange={ ( newValue ) =>
                                                setAttributes( {
                                                    hoverBackground: newValue,
                                                } )
                                            }
                                        />
                                        <PBGBorderControl
                                            label={ __( 'Border', 'premium-blocks-for-gutenberg' ) }
                                            value={ btnBorderHover }
                                            onChange={ ( value ) =>
                                                setAttributes( {
                                                    btnBorderHover: value,
                                                } )
                                            }
                                        />
                                    </InsideTab>
                                </InsideTabs>
                                <PBGSpacingControl
                                    value={ btnPadding }
                                    responsive={ true }
                                    showUnits={ true }
                                    label={ __( 'Padding', 'premium-blocks-for-gutenberg' ) }
                                    onChange={ ( value ) => setAttributes( { btnPadding: value } ) }
                                />
                            </AdvancedPanel>
                        ) }
                        <AdvancedPanel
                            title={ __( 'Box ', 'premium-blocks-for-gutenberg' ) }
                            className="premium-panel-body"
                            panelName={ 'pbg-postgrid-box-style' }
                        >
                            <PBGColorControl
                                label={ __( 'Background Color', 'premium-blocks-for-gutenberg' ) }
                                colorValue={ ContainerBackground }
                                onColorChange={ ( newValue ) =>
                                    setAttributes( {
                                        ContainerBackground: newValue,
                                    } )
                                }
                            />
                            { ! advancedBorder && (
                                <PBGBorderControl
                                    label={ __( 'Border', 'premium-blocks-for-gutenberg' ) }
                                    value={ border }
                                    onChange={ ( value ) => setAttributes( { border: value } ) }
                                />
                            ) }
                            <PBGToggleControl
                                label={ __( 'Advanced Border Radius', 'premium-blocks-for-gutenberg' ) }
                                checked={ advancedBorder }
                                onChange={ ( value ) => setAttributes( { advancedBorder: value } ) }
                            />
                            <p className={ 'pbg-help-message' }>
                                { __(
                                    'Apply custom radius values. Get the radius value from here ',
                                    'premium-blocks-for-gutenberg'
                                ) }
                                <a target={ '_blank' } href={ 'https://9elements.github.io/fancy-border-radius/' }>
                                    Here
                                </a>
                            </p>
                            { advancedBorder && (
                                <PBGTextControl
                                    label={ __( 'Border Radius', 'premium-blocks-for-gutenberg' ) }
                                    value={ advancedBorderValue }
                                    onChange={ ( value ) =>
                                        setAttributes( {
                                            advancedBorderValue: value,
                                        } )
                                    }
                                />
                            ) }
                            <PBGShadowControl
                                boxShadow={ true }
                                value={ boxShadow }
                                onChange={ ( value ) => setAttributes( { boxShadow: value } ) }
                            />
                            <PBGSpacingControl
                                value={ padding }
                                responsive={ true }
                                showUnits={ true }
                                label={ __( 'Padding', 'premium-blocks-for-gutenberg' ) }
                                onChange={ ( value ) => setAttributes( { padding: value } ) }
                            />
                            <PBGSpacingControl
                                value={ margin }
                                responsive={ true }
                                showUnits={ true }
                                label={ __( 'Margin', 'premium-blocks-for-gutenberg' ) }
                                onChange={ ( value ) => setAttributes( { margin: value } ) }
                            />
                        </AdvancedPanel>
                    </InspectorTab>
                    <InspectorTab key={ 'advance' }></InspectorTab>
                </InspectorTabs>
            </InspectorControls>
        </Fragment>
    );
}

export default memo( Inspector );
