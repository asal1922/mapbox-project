'use client';

import { addMarker, removeMarker, updateMarker } from '@/store/slices/markersSlice';
import {
  setSelectedMode,
  setOpenSearchBox,
  setOpenRouterBox,
} from '@/store/slices/uiSlice';

import { Map } from 'react-map-gl';
import type { MapLayerMouseEvent, MarkerDragEvent } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useEffect, useRef } from 'react';

import MarkersLayer from './MarkersLayer';
import MapSidebar from './MapSidebar';

const MapComponent = () => {
  const dispatch = useAppDispatch();

  // markers slice
  const { markers } = useAppSelector((state) => state.markers);

  // ui slice
  const {
    selectedMode,
    openSearchBox,
    openRouterBox,
  } = useAppSelector((state) => state.ui);

  const isOpen = openSearchBox || openRouterBox;

  const mapRef = useRef<any>(null);

  const onMarkerDragEnd = (event: MarkerDragEvent, id: string) => {
    const { lng, lat } = event.lngLat;
    dispatch(updateMarker({ id, lat, lng }));
  };

  const handleMapClick = (event: MapLayerMouseEvent) => {
    const { lng, lat } = event.lngLat;
    const newId = Date.now().toString();

    if (!selectedMode) return;

    if (selectedMode === 'origin' || selectedMode === 'destination') {
      const existingMarker = markers.find((m) => m.type === selectedMode);
      if (existingMarker) {
        dispatch(removeMarker(existingMarker.id));
      }
    }

    dispatch(
      addMarker({
        id: newId,
        lat,
        lng,
        type: selectedMode,
      })
    );

    dispatch(setSelectedMode(null));
  };

  useEffect(() => {
    console.log(markers);
  }, [markers]);

  return (
    <div className="w-full h-screen relative">
      <Map
        ref={mapRef}
        initialViewState={{
          longitude: 51.389,
          latitude: 35.6892,
          zoom: 11,
        }}
        style={{ width: '100%', height: '100%' }}
        onClick={selectedMode ? handleMapClick : undefined}
        cursor={selectedMode ? 'crosshair' : 'grab'}
        mapStyle="mapbox://styles/mapbox/streets-v12"
        mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
      >
        <MarkersLayer
          markers={markers}
          onMarkerDragEnd={onMarkerDragEnd}
        />
      </Map>

      <MapSidebar />
    </div>
  );
};

export default MapComponent;