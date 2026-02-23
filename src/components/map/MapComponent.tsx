'use client';
//store//
import { addMarker, removeMarker} from '@/store/slices/markersSlice';
import {
  setSelectedMode, setSelectedRouteIndex, setOriginSet,
  setCurrentZoom, setMouseCoordinates, setIsMobile, setFlyToLocation,
} from '@/store/slices/uiSlice';

//mapbox//
import { Map } from 'react-map-gl';
import type { MapLayerMouseEvent } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

//hooks//
import { useAppDispatch, useAppSelector } from '@/store/hooks';

//react//
import { useEffect, useRef, useCallback } from 'react';

//next
import { useSearchParams } from 'next/navigation';

//components//
import MarkersLayer from './MarkersLayer';
import MapSidebar from './MapSidebar';
import RouteLayer from '../routingSidebar/RouteLayer';
import MapControls from './MapControls';
import { useDirections } from '../../../hook/useDirections';

//lib//
import { reverseGeocode } from '../../../lib/mapbox';

//types//
import type { Marker } from '@/types/marker.types';

export const mapInputUpdateEvent =
  typeof window !== 'undefined' ? new EventTarget() : null;

const MapComponent = () => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();

  const { markers } = useAppSelector((state) => state.markers);
  const { selectedMode, openSearchBox, openRouterBox, transport, selectedRouteIndex, originSet, flyToLocation } =
    useAppSelector((state) => state.ui);

  const mapRef = useRef<any>(null);
  const markersRef = useRef(markers);
  useEffect(() => { markersRef.current = markers; }, [markers]);

  useEffect(() => {
    const check = () => dispatch(setIsMobile(window.innerWidth < 730));
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [dispatch]);

  const originMarker = markers.find((m: Marker) => m.type === 'origin');
  const destinationMarker = markers.find((m: Marker) => m.type === 'destination');
  const originCoords: [number, number] | null = originMarker ? [originMarker.lng, originMarker.lat] : null;
  const destinationCoords: [number, number] | null = destinationMarker ? [destinationMarker.lng, destinationMarker.lat] : null;

  const { data: routes = [] } = useDirections(originCoords, destinationCoords, { transport, enabled: openRouterBox });

  useEffect(() => { dispatch(setSelectedRouteIndex(0)); }, [routes]);

  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');
  useEffect(() => {
    if (lat && lng && mapRef.current)
      mapRef.current.flyTo({ center: [parseFloat(lng), parseFloat(lat)], zoom: 10, duration: 1000 });
  }, [lat, lng]);

  useEffect(() => {
    if (originMarker && mapRef.current)
      mapRef.current.flyTo({ center: [originMarker.lng, originMarker.lat], zoom: 10, duration: 900 });
  }, [originMarker?.lng, originMarker?.lat]);

  useEffect(() => {
    if (routes.length > 0 && routes[selectedRouteIndex] && mapRef.current) {
      const coords = routes[selectedRouteIndex].geometry.coordinates as [number, number][];
      const lngs = coords.map((c) => c[0]);
      const lats = coords.map((c) => c[1]);
      mapRef.current.fitBounds(
        [[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]],
        { padding: 400, duration: 1200, maxZoom: 10 }
      );
    }
  }, [routes, selectedRouteIndex]);

  useEffect(() => {
    if (flyToLocation && mapRef.current) {
      mapRef.current.flyTo({ center: [flyToLocation.lng, flyToLocation.lat], zoom: flyToLocation.zoom ?? 15, duration: 1000 });
      dispatch(setFlyToLocation(null));
    }
  }, [flyToLocation]);

  useEffect(() => {
    if (!mapInputUpdateEvent) return;
    const handler = (e: Event) => {
      const { action } = (e as CustomEvent).detail;
      if (!mapRef.current) return;
      if (action === 'zoomIn') mapRef.current.zoomIn({ duration: 300 });
      if (action === 'zoomOut') mapRef.current.zoomOut({ duration: 300 });
    };
    mapInputUpdateEvent.addEventListener('map-action', handler);
    return () => mapInputUpdateEvent?.removeEventListener('map-action', handler);
  }, []);

  useEffect(() => {
    if (!openSearchBox)
      markersRef.current.filter((m: Marker) => m.type === 'search').forEach((m: Marker) => dispatch(removeMarker(m.id)));
  }, [openSearchBox]);

  useEffect(() => {
    if (!openRouterBox) {
      markersRef.current
        .filter((m: Marker) => m.type === 'origin' || m.type === 'destination')
        .forEach((m: Marker) => dispatch(removeMarker(m.id)));
      dispatch(setOriginSet(false));
    }
  }, [openRouterBox]);

  const handleMapClick = async (event: MapLayerMouseEvent) => {
    const { lng, lat } = event.lngLat;
    if (!selectedMode) return;
    if (selectedMode === 'destination' && !originSet) return;

    const newId = `${selectedMode}-${Date.now()}`;
    const existingMarker = markersRef.current.find((m: Marker) => m.type === selectedMode);
    if (existingMarker) dispatch(removeMarker(existingMarker.id));
    dispatch(addMarker({ id: newId, lat, lng, type: selectedMode }));
    if (selectedMode === 'origin') dispatch(setOriginSet(true));
    dispatch(setSelectedMode(null));

    try {
      const feature = await reverseGeocode(lng, lat);
      if (feature && mapInputUpdateEvent)
        mapInputUpdateEvent.dispatchEvent(new CustomEvent('update-input', { detail: { type: selectedMode, name: feature.text } }));
    } catch { /* silent */ }
  };

  const handleMouseMove = useCallback((event: MapLayerMouseEvent) => {
    dispatch(setMouseCoordinates({ lng: event.lngLat.lng, lat: event.lngLat.lat }));
  }, [dispatch]);

  return (
    <div className="w-full h-screen relative">
      <Map
        ref={mapRef}
        initialViewState={{ longitude: 51.389, latitude: 35.6892, zoom: 10 }}
        style={{ width: '100%', height: '100%' }}
        onClick={selectedMode ? handleMapClick : undefined}
        onMouseMove={handleMouseMove}
        onZoom={(e) => dispatch(setCurrentZoom(e.viewState.zoom))}
        cursor={selectedMode ? 'crosshair' : 'default'}
        mapStyle="mapbox://styles/mapbox/streets-v12"
        mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
      >
        <MarkersLayer />

        {openRouterBox && routes.length > 0 && (
          <RouteLayer routes={routes} onSelectRoute={(i) => dispatch(setSelectedRouteIndex(i))} />
        )}
      </Map>
      <MapControls />
      <MapSidebar />
      <style jsx global>{`
        @keyframes radar-pulse {
          0% { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(3.5); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default MapComponent;