/**
 * External dependencies
 */
import {
    Map,
    Marker,
    AdvancedMarker,
    useMap,
    useMarkerRef,
    useAdvancedMarkerRef,
    InfoWindow,
} from "@vis.gl/react-google-maps";

/**
 * WordPress dependencies
 */
import { useEffect, useState, useCallback } from "@wordpress/element";

const getMapStyles = (mapStyle) => {
    if (!mapStyle) return [];

    try {
        return JSON.parse(mapStyle);
    } catch (e) {
        return [];
    }
};

export default function MapView({ attributes }) {
    const {
        mapId,
        zoom,
        centerLat,
        centerLng,
        markerCustom,
        markerIconUrl,
        maxWidth,
        mapStyle,
        mapMarker,
        markerOpen,
        markerTitle,
        markerDesc,
        mapType,
        mapTypeControl,
        zoomControl,
        fullscreenControl,
        streetViewControl,
        scrollwheel,
    } = attributes;

    const [infoWindowShown, setInfoWindowShown] = useState(markerOpen);

    const map = useMap();

    const handleMarkerClick = useCallback(() => {
        setInfoWindowShown(true);
    }, []);

    const handleCloseClick = useCallback(() => {
        setInfoWindowShown(false);
    }, []);

    const GoogleMapMarker = mapId ? AdvancedMarker : Marker;

    const [googleMarkerRef, googleMarker] = mapId
        ? useAdvancedMarkerRef()
        : useMarkerRef();

    useEffect(() => {
        if (!map) return;

        map.setOptions({
            zoom: zoom,
            center: {
                lat: parseFloat(centerLat),
                lng: parseFloat(centerLng),
            },
        });
    }, [map, zoom, centerLat, centerLng]);

    useEffect(() => {
        if (!googleMarker || mapId) return;

        if (!markerCustom || !markerIconUrl) {
            googleMarker.setOptions({
                icon: null,
            });
            return;
        }

        googleMarker.setOptions({
            icon: {
                url: markerIconUrl,
                scaledSize: new google.maps.Size(maxWidth, maxWidth),
                origin: new google.maps.Point(0, 0),
                anchor: new google.maps.Point(maxWidth / 2, maxWidth),
            },
        });
    }, [googleMarker, markerCustom, markerIconUrl, maxWidth]);

    return (
        <Map
            key={mapId || attributes.blockId}
            className="premium-map-container"
            defaultZoom={zoom}
            defaultCenter={{
                lat: parseFloat(centerLat),
                lng: parseFloat(centerLng),
            }}
            gestureHandling="cooperative"
            mapTypeId={mapType}
            mapTypeControl={mapTypeControl}
            zoomControl={zoomControl}
            fullscreenControl={fullscreenControl}
            streetViewControl={streetViewControl}
            scrollwheel={scrollwheel}
            cameraControl={false}
            reuseMaps={true}
            mapId={mapId}
            {...(!mapId ? { styles: getMapStyles(mapStyle) } : {})}
        >
            {mapMarker && (
                <>
                    <GoogleMapMarker
                        ref={googleMarkerRef}
                        position={{
                            lat: parseFloat(centerLat),
                            lng: parseFloat(centerLng),
                        }}
                        onClick={handleMarkerClick}
                    >
                        {mapId && markerCustom && markerIconUrl ? (
                            <img
                                src={markerIconUrl}
                                alt="Custom Marker"
                                loading="lazy"
                                width={maxWidth}
                                height={maxWidth}
                            />
                        ) : null}
                    </GoogleMapMarker>
                    {infoWindowShown ? (
                        <InfoWindow
                            anchor={googleMarker}
                            onCloseClick={handleCloseClick}
                            shouldFocus={false}
                        >
                            <h3 className="premium-maps__wrap__title">
                                {markerTitle}
                            </h3>
                            <p className="premium-maps__wrap__desc">
                                {markerDesc}
                            </p>
                        </InfoWindow>
                    ) : null}
                </>
            )}
        </Map>
    );
}
