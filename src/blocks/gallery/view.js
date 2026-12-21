import LoadStyles from './styling';

( () => {
    const getCurrentDevice = () => {
        const { breakPoints } = PBG_GALLERY;

        if ( ! breakPoints ) {
            console.warn( 'Break points not defined in PBG_GALLERY' );
            return 'Desktop';
        }

        if ( window.matchMedia( breakPoints.mobile ).matches ) {
            return 'Mobile';
        } else if ( window.matchMedia( breakPoints.tablet ).matches ) {
            return 'Tablet';
        } else {
            return 'Desktop';
        }
    };

    const addBlockStyle = ( blockElement ) => {
        if ( ! blockElement ) return;

        const { id } = blockElement.dataset;
        const blockProps = PBG_GALLERY[ id ];

        if ( ! blockProps ) {
            console.warn( `No block properties found for ID: ${ id }` );
            return;
        }

        try {
            const { attributes } = blockProps;
            const device = getCurrentDevice();
            const css = LoadStyles( attributes, device );

            let style = blockElement.querySelector( 'style' );
            if ( ! style ) {
                style = document.createElement( 'style' );
                blockElement.appendChild( style );
            }

            style.innerHTML = css;
        } catch ( e ) {
            console.error( 'Error applying styles:', e );
            return;
        }
    };

    const updateMetroLayout = ( container, repeaterMedia, imgSkin ) => {
        if ( ! container || ! repeaterMedia ) return;

        const gridWidth = container.getBoundingClientRect().width;
        const cellSize = gridWidth / 12;
        const device = getCurrentDevice();
        const items = Array.from( container.querySelectorAll( '.premium-gallery-item' ) );

        const updates = items.map( ( item, index ) => {
            const cells = repeaterMedia[ index ]?.width?.[ device ] || 4;
            const vCells = repeaterMedia[ index ]?.height?.[ device ] || 4;

            return {
                item,
                styles: {
                    width: `${(cells / 12) * 100}%`,
                    height: `${Math.round(vCells * cellSize)}px`,
                },
                imageContainer: item.querySelector( '.premium-gallery-img-container' ),
            };
        } );

        updates.forEach( ( { item, styles, imageContainer } ) => {
            item.style.width = styles.width;
            if ( imageContainer && imgSkin === 'style3' ) {
                imageContainer.style.height = styles.height;
            } else {
                item.style.height = styles.height;
            }
        } );
    };

    window.addEventListener( 'DOMContentLoaded', () => {
        const mediaGallery = document.querySelectorAll( '.wp-block-premium-gallery' );

        if ( mediaGallery.length === 0 ) return;

        mediaGallery.forEach( ( element ) => {
            let catClickHandler = false;
            let loadClickHandler = false;
            let prevFilter = '';
            let loadMoreNum = 0;
            let iso = null;
            let resizeObserver = null;
            let debounceTimeout;

            const { id } = element.dataset;
            const blockProps = PBG_GALLERY[ id ];
            const { attributes } = blockProps;
            const {
                repeaterMedia,
                moreButton,
                initalNumImg,
                imgToShow,
                layout,
                shuffleImages,
                shuffleImagesLoad,
                repeaterCategory,
                filterTab,
                firstFilter,
                imgSkin,
                enableLightbox,
            } = attributes;

            const postsContainer = element.querySelector( '.premium-gallery-container' );
            if ( ! postsContainer ) return;

            const galleryItems = postsContainer.querySelectorAll( '.premium-gallery-item' );
            const galleryGradientLayer = postsContainer.querySelector( '.premium-gallery-gradient-layer' );
            const filtersElem = element.querySelectorAll( '.premium-gallery-cats-container li a' );
            const loadMoreButton = element.querySelector( '.premium-gallery-load-more-btn' );

            postsContainer.style.overflow = 'hidden';

            // Get posts array based on filter
            const getPostsArray = ( filterValue = '*' ) => {
                let filteredData = [];
                let displayedData = [];

                if ( filterValue !== prevFilter ) {
                    loadMoreNum = 0;
                    prevFilter = filterValue;
                }

                filteredData =
                    ! filterTab || filterValue === '*'
                        ? [ ...galleryItems ]
                        : [ ...galleryItems ].filter( ( item ) => item.classList.contains( filterValue ) );

                const maxNumber = moreButton ? initalNumImg + loadMoreNum : filteredData.length;
                displayedData = filteredData.slice( 0, maxNumber );

                return { filteredData, displayedData };
            };

            const getCurrentFilter = () => {
                if ( ! filterTab ) return '*';

                const activeFilter = [ ...filtersElem ].find( ( item ) => item.classList.contains( 'active' ) );
                return activeFilter ? activeFilter.parentElement.getAttribute( 'data-filter' ) : '*';
            };

            const handleShowMore = () => {
                loadMoreNum += imgToShow;
                const currentFilter = getCurrentFilter();
                displayPosts( currentFilter );

                if ( iso ) {
                    iso.arrange( {
                        filter: currentFilter === '*' ? '*' : `.${ currentFilter }`,
                    } );
                }
            };

            const setupShowMoreButton = ( filteredData ) => {
                if ( ! moreButton || ! loadMoreButton ) return;

                const loadMoreContainer = loadMoreButton.parentElement;
                const hasMoreImages = filteredData.length > initalNumImg + loadMoreNum;

                loadMoreContainer.classList.toggle( 'premium-gallery-item-hidden', ! hasMoreImages );
                galleryGradientLayer?.classList.toggle( 'premium-gallery-item-hidden', ! hasMoreImages );

                if ( hasMoreImages && ! loadClickHandler ) {
                    loadMoreButton.addEventListener( 'click', handleShowMore );
                    loadClickHandler = true;
                }
            };

            // Setup filter button group event handling
            const setupFilterButtons = () => {
                const buttonGroups = document.querySelectorAll( '.premium-gallery-cats-container' );

                buttonGroups.forEach( ( buttonGroup ) => {
                    if ( ! buttonGroup.hasEventListener ) {
                        buttonGroup.addEventListener( 'click', ( event ) => {
                            if ( ! event.target.matches( 'a.category' ) ) return;

                            buttonGroup.querySelector( '.active' )?.classList.remove( 'active' );
                            event.target.classList.add( 'active' );

                            if ( shuffleImages && iso?.element ) {
                                imagesLoaded( postsContainer, () => iso.shuffle() );
                            }
                        } );
                        buttonGroup.hasEventListener = true;
                    }
                } );
            };

            // Setup category filter click handlers
            const setupCategoryFilters = () => {
                if ( catClickHandler || filtersElem.length === 0 ) return;

                filtersElem.forEach( ( filterItem ) => {
                    filterItem.addEventListener( 'click', ( event ) => {
                        const filterValue = event.target.parentElement.getAttribute( 'data-filter' );

                        iso = Isotope.data( postsContainer ) || iso;

                        displayPosts( filterValue );
                        iso?.arrange( {
                            filter: filterValue === '*' ? '*' : `.${ filterValue }`,
                        } );
                    } );
                } );
                catClickHandler = true;
            };

            // Display posts based on filter
            const displayPosts = ( filterValue = '*' ) => {
                const { filteredData, displayedData } = getPostsArray( filterValue );

                galleryItems.forEach( ( item ) => {
                    item.classList.add( 'premium-gallery-item-hidden' );
                } );

                displayedData.forEach( ( item ) => {
                    item.classList.remove( 'premium-gallery-item-hidden' );
                } );

                setupShowMoreButton( filteredData );
                setupFilterButtons();
            };

            // Create Isotope configuration based on layout mode
            const createIsotopeConfig = ( layoutMode, additionalOptions = {} ) => {
                const baseConfig = {
                    itemSelector: '.premium-gallery-item',
                    percentPosition: true,
                    resize: false,
                    ...additionalOptions,
                };

                if ( layoutMode === 'fitRows' || layoutMode === 'masonry' ) {
                    // Even or Masonry Layout
                    return {
                        ...baseConfig,
                        layoutMode,
                        masonry: {
                            columnWidth: '.premium-gallery-item',
                        },
                    };
                }

                // Metro Layout
                updateMetroLayout( postsContainer, repeaterMedia, imgSkin );
                return {
                    ...baseConfig,
                    layoutMode: 'masonry',
                    masonry: {
                        columnWidth: postsContainer.clientWidth / 12,
                    },
                };
            };

            const handleResize = () => {
                clearTimeout( debounceTimeout );
                debounceTimeout = setTimeout( () => {
                    try {
                        addBlockStyle( element );
                        const config = createIsotopeConfig( layout );
                        iso?.arrange( config );
                    } catch ( e ) {
                        console.error( 'Error resizing gallery:', e );
                    }
                }, 100 );
            };

            const cleanup = () => {
                if ( iso?.element ) {
                    iso.destroy();
                }
                if ( resizeObserver ) {
                    resizeObserver.disconnect();
                }
                window.removeEventListener( 'pbgTabsActivated', refreshIsotopeLayout );
                window.removeEventListener( 'resize', handleResize );
                clearTimeout( debounceTimeout );
            };

            // Initialize gallery
            const initializeGallery = () => {
                const filter = filterTab
                    ? firstFilter
                        ? '*'
                        : `premium-img-${ repeaterCategory[ 0 ]?.value }`
                    : '*';

                // Setup loading interval for complete document
                const loader = setInterval( () => {
                    if ( document.readyState === 'complete' && element.parentElement.clientHeight > 0 ) {
                        const existingIso = Isotope.data( postsContainer );
                        if ( existingIso ) {
                            existingIso.layout();
                        }
                        clearInterval( loader );
                    } else {
                        displayPosts( filter );
                    }
                }, 300 );

                displayPosts( filter );

                if ( window.ResizeObserver ) {
                    resizeObserver = new ResizeObserver( handleResize );
                    resizeObserver.observe( element );
                } else {
                    window.addEventListener( 'resize', handleResize );
                }

                addBlockStyle( element );

                const { defaultView } = postsContainer.ownerDocument;

                if ( ! defaultView?.Isotope ) {
                    console.error( 'Isotope library is not loaded.' );
                    return;
                }

                const isotopeConfig = createIsotopeConfig( layout );

                if ( typeof imagesLoaded === 'function' ) {
                    imagesLoaded( postsContainer, function () {
                        iso = new defaultView.Isotope( postsContainer, isotopeConfig );

                        if ( shuffleImagesLoad && iso ) {
                            iso.shuffle();
                        }

                        imagesLoaded( postsContainer ).on( 'progress', function ( __, image ) {
                            if ( ! image.isLoaded ) {
                                console.warn( 'Image failed to load:', image.img.src );
                            }
                            iso?.layout();
                        } );
                    } );
                } else {
                    console.warn( 'imagesLoaded library is not loaded.' );
                    iso = new defaultView.Isotope( postsContainer, isotopeConfig );
                }

                /**
                 * Lightbox initialization for multiple galleries on the same page.
                 * This code is temporary and should be replaced within the save function
                 * by passing the block ID to the lightbox data attribute to avoid conflicts
                 * It has been kept here for not creating a deprecation version.
                 */
                if ( enableLightbox ) {
                    const lightboxLinks = postsContainer.querySelectorAll( 'a[data-fslightbox="gallery"]' );

                    lightboxLinks.forEach( ( link ) => {
                        link.setAttribute( 'data-fslightbox', id );
                    } );

                    refreshFsLightbox();
                }

                setupCategoryFilters();
            };

            initializeGallery();
            const refreshIsotopeLayout = () => {
                if ( ! iso ) return;
                if ( postsContainer.offsetParent !== null ) {
                    iso.layout();
                }
            };

            window.addEventListener( 'pbgTabsActivated', () => {
                window.requestAnimationFrame( refreshIsotopeLayout );
            } );
            window.addEventListener( 'unload', cleanup );
        } );
    } );
} )();
