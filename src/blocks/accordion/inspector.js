/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { memo, Fragment } from '@wordpress/element';
import { InspectorControls } from '@wordpress/block-editor';

/**
 * Internal dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    Icons,
    AdvancedPanel,
    PBGTypoControl,
    InsideTabs,
    InsideTab,
    PBGToggleControl,
    PBGRadioControl,
    PBGResponsiveRadioControl,
    PBGRangeControl,
    PBGResponsiveRangeControl,
    PBGSpacingControl,
    PBGBorderControl,
    PBGColorControl,
    PBGShadowControl,
} from '@pbg/components';
import { filterEmptyAttributes } from '@pbg/helpers';
import metadata from '../../../blocks-config/accordion/block.json';

function Inspector( { attributes, setAttributes } ) {
    const {
        direction,
        titleTag,
        titleStyles,
        titleHoverColor,
        titleHoverBack,
        titleActiveColor,
        titleActiveBack,
        arrowStyles,
        arrowHoverColor,
        arrowHoverBack,
        arrowActiveColor,
        arrowActiveBack,
        descStyles,
        contentType,
        textShadow,
        titleTextShadow,
        titleBorder,
        titlePadding,
        titleMargin,
        descPadding,
        descBorder,
        titleTypography,
        descTypography,
        descAlign,
        expandFirstItem,
        collapseOthers,
        faqSchema,
    } = attributes;

    const saveTitleStyles = ( value ) => {
        const newUpdate = [ { ...titleStyles?.[ 0 ], ...value } ];

        setAttributes( { titleStyles: filterEmptyAttributes( newUpdate ) } );
    };

    const saveArrowStyles = ( value ) => {
        const newUpdate = [ { ...arrowStyles?.[ 0 ], ...value } ];

        setAttributes( { arrowStyles: filterEmptyAttributes( newUpdate ) } );
    };

    const saveDescStyles = ( value ) => {
        const newUpdate = [ { ...descStyles?.[ 0 ], ...value } ];

        setAttributes( { descStyles: filterEmptyAttributes( newUpdate ) } );
    };

    return (
        <InspectorControls key="inspector">
            <InspectorTabs tabs={ [ 'layout', 'style', 'advance' ] }>
                <InspectorTab key={ 'layout' }>
                    <AdvancedPanel
                        title={ __( 'General', 'premium-blocks-for-gutenberg' ) }
                        className="premium-panel-body"
                        panelName={ 'pbg-accordion-general' }
                    >
                        <PBGToggleControl
                            label={ __( 'Collapse Others', 'premium-blocks-for-gutenberg' ) }
                            checked={ collapseOthers }
                            onChange={ ( value ) => setAttributes( { collapseOthers: value } ) }
                        />
                        { collapseOthers && (
                            <PBGToggleControl
                                label={ __( 'Expand First Item', 'premium-blocks-for-gutenberg' ) }
                                checked={ expandFirstItem }
                                onChange={ ( value ) =>
                                    setAttributes( {
                                        expandFirstItem: value,
                                    } )
                                }
                            />
                        ) }
                        <PBGToggleControl
                            label={ __( 'Enable FAQ Schema', 'premium-blocks-for-gutenberg' ) }
                            checked={ faqSchema }
                            onChange={ ( value ) => setAttributes( { faqSchema: value } ) }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={ __( 'Title', 'premium-blocks-for-gutenberg' ) }
                        className="premium-panel-body"
                        panelName={ 'pbg-accordion-title' }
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
                            value={ titleTag }
                            onChange={ ( newValue ) => setAttributes( { titleTag: newValue } ) }
                            label={ __( 'Title Tag', 'premium-blocks-for-gutenberg' ) }
                            isDeselectable={ false }
                        />
                        <PBGRadioControl
                            choices={ [
                                {
                                    value: 'ltr',
                                    label: __( 'LTR', 'premium-blocks-for-gutenberg' ),
                                    icon: Icons.arrowLeft,
                                },
                                {
                                    value: 'rtl',
                                    label: __( 'RTL', 'premium-blocks-for-gutenberg' ),
                                    icon: Icons.arrowRight,
                                },
                            ] }
                            value={ direction }
                            onChange={ ( newEffect ) => setAttributes( { direction: newEffect } ) }
                            label={ __( 'Direction', 'premium-blocks-for-gutenberg' ) }
                            showIcons={ true }
                            isDeselectable={ false }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={ __( 'Content', 'premium-blocks-for-gutenberg' ) }
                        className="premium-panel-body"
                        panelName={ 'pbg-accordion-content ' }
                    >
                        <PBGRadioControl
                            choices={ [
                                {
                                    value: 'text',
                                    label: __( 'Text', 'premium-blocks-for-gutenberg' ),
                                },
                                {
                                    value: 'block',
                                    label: __( 'Block', 'premium-blocks-for-gutenberg' ),
                                },
                            ] }
                            value={ contentType }
                            onChange={ ( newType ) => setAttributes( { contentType: newType } ) }
                            label={ __( 'Type', 'premium-blocks-for-gutenberg' ) }
                            isDeselectable={ false }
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
                            value={ descAlign }
                            onChange={ ( align ) => setAttributes( { descAlign: align } ) }
                            label={ __( 'Align Content', 'premium-blocks-for-gutenberg' ) }
                            showIcons={ true }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={ __( 'Arrow', 'premium-blocks-for-gutenberg' ) }
                        className="premium-panel-body"
                        panelName={ 'pbg-accordion-arrow' }
                    >
                        <PBGRadioControl
                            choices={ [
                                {
                                    value: 'in',
                                    label: __( 'In', 'premium-blocks-for-gutenberg' ),
                                },
                                {
                                    value: 'out',
                                    label: __( 'Out', 'premium-blocks-for-gutenberg' ),
                                },
                            ] }
                            value={ arrowStyles?.[ 0 ]?.arrowPos }
                            onChange={ ( newValue ) => saveArrowStyles( { arrowPos: newValue } ) }
                            label={ __( 'Position', 'premium-blocks-for-gutenberg' ) }
                            isDeselectable={ false }
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={ 'style' }>
                    <AdvancedPanel
                        title={ __( 'Title', 'premium-blocks-for-gutenberg' ) }
                        className="premium-panel-body"
                        panelName={ 'pbg-accordion-title-style' }
                    >
                        <PBGTypoControl
                            value={ titleTypography }
                            onChange={ ( newValue ) => setAttributes( { titleTypography: newValue } ) }
                        />
                        <InsideTabs>
                            <InsideTab tabTitle={ __( 'Normal', 'premium-blocks-for-gutenberg' ) }>
                                <PBGColorControl
                                    label={ __( 'Text Color', 'premium-blocks-for-gutenberg' ) }
                                    colorValue={ titleStyles?.[ 0 ]?.titleColor }
                                    onColorChange={ ( value ) =>
                                        saveTitleStyles( {
                                            titleColor: value,
                                        } )
                                    }
                                />
                                <PBGColorControl
                                    label={ __( 'Background Color', 'premium-blocks-for-gutenberg' ) }
                                    colorValue={ titleStyles?.[ 0 ]?.titleBack }
                                    colorDefault={ metadata.attributes.titleStyles.default[ 0 ].titleBack }
                                    onColorChange={ ( value ) =>
                                        saveTitleStyles( {
                                            titleBack: value,
                                        } )
                                    }
                                />
                            </InsideTab>
                            <InsideTab tabTitle={ __( 'Hover', 'premium-blocks-for-gutenberg' ) }>
                                <PBGColorControl
                                    label={ __( 'Text Color', 'premium-blocks-for-gutenberg' ) }
                                    colorValue={ titleHoverColor }
                                    onColorChange={ ( value ) =>
                                        setAttributes( {
                                            titleHoverColor: value,
                                        } )
                                    }
                                />
                                <PBGColorControl
                                    label={ __( 'Background Color', 'premium-blocks-for-gutenberg' ) }
                                    colorValue={ titleHoverBack }
                                    onColorChange={ ( value ) =>
                                        setAttributes( {
                                            titleHoverBack: value,
                                        } )
                                    }
                                />
                            </InsideTab>
                            <InsideTab tabTitle={ __( 'Active', 'premium-blocks-for-gutenberg' ) }>
                                <PBGColorControl
                                    label={ __( 'Text Color', 'premium-blocks-for-gutenberg' ) }
                                    colorValue={ titleActiveColor }
                                    onColorChange={ ( value ) =>
                                        setAttributes( {
                                            titleActiveColor: value,
                                        } )
                                    }
                                />
                                <PBGColorControl
                                    label={ __( 'Background Color', 'premium-blocks-for-gutenberg' ) }
                                    colorValue={ titleActiveBack }
                                    onColorChange={ ( value ) =>
                                        setAttributes( {
                                            titleActiveBack: value,
                                        } )
                                    }
                                />
                            </InsideTab>
                        </InsideTabs>
                        <PBGShadowControl
                            label={ __( 'Text Shadow', 'premium-blocks-for-gutenberg' ) }
                            value={ titleTextShadow }
                            onChange={ ( value ) => setAttributes( { titleTextShadow: value } ) }
                        />
                        <PBGBorderControl
                            value={ titleBorder }
                            onChange={ ( value ) => setAttributes( { titleBorder: value } ) }
                        />
                        <PBGResponsiveRangeControl
                            label={ __( 'Rows Gap', 'premium-blocks-for-gutenberg' ) }
                            value={ titleMargin }
                            onChange={ ( newValue ) =>
                                setAttributes( {
                                    titleMargin: newValue,
                                } )
                            }
                            showUnit={ true }
                            units={ [ 'px', 'em', '%' ] }
                            min={ 0 }
                            max={ 50 }
                            defaultValue={ metadata.attributes.titleMargin.default }
                        />
                        <PBGSpacingControl
                            label={ __( 'Padding', 'premium-blocks-for-gutenberg' ) }
                            value={ titlePadding }
                            onChange={ ( value ) => setAttributes( { titlePadding: value } ) }
                            responsive={ true }
                            showUnits={ true }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={ __( 'Content', 'premium-blocks-for-gutenberg' ) }
                        className="premium-panel-body"
                        panelName={ 'pbg-accordion-content-style ' }
                    >
                        { 'text' === contentType && (
                            <Fragment>
                                <PBGTypoControl
                                    value={ descTypography }
                                    onChange={ ( newValue ) =>
                                        setAttributes( {
                                            descTypography: newValue,
                                        } )
                                    }
                                />
                                <PBGColorControl
                                    label={ __( 'Text Color', 'premium-blocks-for-gutenberg' ) }
                                    colorValue={ descStyles?.[ 0 ]?.descColor }
                                    onColorChange={ ( value ) => saveDescStyles( { descColor: value } ) }
                                />
                                <PBGColorControl
                                    label={ __( 'Background Color', 'premium-blocks-for-gutenberg' ) }
                                    colorValue={ descStyles?.[ 0 ]?.descBack }
                                    onColorChange={ ( value ) => saveDescStyles( { descBack: value } ) }
                                />
                            </Fragment>
                        ) }
                        { 'text' === contentType && (
                            <PBGShadowControl
                                label={ __( 'Text Shadow', 'premium-blocks-for-gutenberg' ) }
                                value={ textShadow }
                                onChange={ ( value ) => setAttributes( { textShadow: value } ) }
                            />
                        ) }
                        <PBGBorderControl
                            value={ descBorder }
                            onChange={ ( value ) => setAttributes( { descBorder: value } ) }
                        />
                        <PBGSpacingControl
                            value={ descPadding }
                            label={ __( 'Padding', 'premium-blocks-for-gutenberg' ) }
                            onChange={ ( value ) => setAttributes( { descPadding: value } ) }
                            responsive={ true }
                            showUnits={ true }
                            defaultValue={ metadata.attributes.descPadding.default }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={ __( 'Arrow', 'premium-blocks-for-gutenberg' ) }
                        className="premium-panel-body"
                        panelName={ 'pbg-accordion-arrow-style ' }
                    >
                        <PBGRangeControl
                            label={ __( 'Size', 'premium-blocks-for-gutenberg' ) }
                            value={ arrowStyles?.[ 0 ]?.arrowSize }
                            onChange={ ( newValue ) => saveArrowStyles( { arrowSize: newValue } ) }
                            defaultValue={ metadata.attributes.arrowStyles.default[ 0 ].arrowSize }
                        />
                        <InsideTabs>
                            <InsideTab tabTitle={ __( 'Normal', 'premium-blocks-for-gutenberg' ) }>
                                <PBGColorControl
                                    label={ __( 'Arrow Color', 'premium-blocks-for-gutenberg' ) }
                                    colorValue={ arrowStyles?.[ 0 ]?.arrowColor }
                                    onColorChange={ ( newValue ) =>
                                        saveArrowStyles( {
                                            arrowColor: newValue,
                                        } )
                                    }
                                />
                                <PBGColorControl
                                    label={ __( 'Background Color', 'premium-blocks-for-gutenberg' ) }
                                    colorValue={ arrowStyles?.[ 0 ]?.arrowBack }
                                    onColorChange={ ( newValue ) =>
                                        saveArrowStyles( {
                                            arrowBack: newValue,
                                        } )
                                    }
                                />
                            </InsideTab>
                            <InsideTab tabTitle={ __( 'Hover', 'premium-blocks-for-gutenberg' ) }>
                                <PBGColorControl
                                    label={ __( 'Arrow Color', 'premium-blocks-for-gutenberg' ) }
                                    colorValue={ arrowHoverColor }
                                    onColorChange={ ( newValue ) =>
                                        setAttributes( {
                                            arrowHoverColor: newValue,
                                        } )
                                    }
                                />
                                <PBGColorControl
                                    label={ __( 'Background Color', 'premium-blocks-for-gutenberg' ) }
                                    colorValue={ arrowHoverBack }
                                    onColorChange={ ( newValue ) =>
                                        setAttributes( {
                                            arrowHoverBack: newValue,
                                        } )
                                    }
                                />
                            </InsideTab>
                            <InsideTab tabTitle={ __( 'Active', 'premium-blocks-for-gutenberg' ) }>
                                <PBGColorControl
                                    label={ __( 'Arrow Color', 'premium-blocks-for-gutenberg' ) }
                                    colorValue={ arrowActiveColor }
                                    onColorChange={ ( newValue ) =>
                                        setAttributes( {
                                            arrowActiveColor: newValue,
                                        } )
                                    }
                                />
                                <PBGColorControl
                                    label={ __( 'Background Color', 'premium-blocks-for-gutenberg' ) }
                                    colorValue={ arrowActiveBack }
                                    onColorChange={ ( newValue ) =>
                                        setAttributes( {
                                            arrowActiveBack: newValue,
                                        } )
                                    }
                                />
                            </InsideTab>
                        </InsideTabs>
                        { arrowStyles?.[ 0 ]?.arrowBack && (
                            <PBGRangeControl
                                label={ __( 'Border Radius', 'premium-blocks-for-gutenberg' ) }
                                value={ arrowStyles?.[ 0 ]?.arrowRadius }
                                onChange={ ( newValue ) =>
                                    saveArrowStyles( {
                                        arrowRadius: newValue ?? 0,
                                    } )
                                }
                                min={ 0 }
                                max={ 200 }
                                showUnit={ false }
                            />
                        ) }
                        <PBGRangeControl
                            label={ __( 'Padding', 'premium-blocks-for-gutenberg' ) }
                            value={ arrowStyles?.[ 0 ]?.arrowPadding }
                            onChange={ ( newValue ) =>
                                saveArrowStyles( {
                                    arrowPadding: newValue ?? 0,
                                } )
                            }
                            showUnit={ false }
                        />
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={ 'advance' }></InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
}

export default memo( Inspector );
