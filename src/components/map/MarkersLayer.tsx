'use client';

//react//
import { useRef, useEffect } from 'react';

//mapbox//
import mapboxgl from 'mapbox-gl';
import { useMap } from 'react-map-gl';

//store//
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { updateMarker } from '@/store/slices/markersSlice';

//lib//
import { reverseGeocode } from '../../../lib/mapbox';

//components//
import { mapInputUpdateEvent } from './MapComponent';

//types//
import type { Marker as MarkerType } from '@/types/marker.types';

const DRAGGABLE: MarkerType['type'][] = ['origin', 'destination', 'search'];

function createEl(type: MarkerType['type']): HTMLDivElement {
  const el = document.createElement('div');
  if (type === 'origin' || type === 'destination') {
    el.style.cssText = `width:32px;height:40px;background:url('/${type}.png') center bottom/contain no-repeat;cursor:grab;`;
  } else {
    el.style.cssText = 'width:28px;height:36px;cursor:grab;';
    el.innerHTML = `<svg viewBox="0 0 24 30" width="28" height="36" xmlns="http://www.w3.org/2000/svg"><path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 18 12 18s12-9 12-18C24 5.4 18.6 0 12 0z" fill="#E53935"/><circle cx="12" cy="12" r="4" fill="white"/></svg>`;
  }
  return el;
}

function createUserEl(): HTMLDivElement {
  const el = document.createElement('div');
  el.style.cssText = 'width:40px;height:40px;position:relative;display:flex;align-items:center;justify-content:center;';
  el.innerHTML = `<div style="position:absolute;width:24px;height:24px;border-radius:50%;background:rgba(96,165,250,0.5);animation:radar-pulse 2s ease-out infinite;"></div><div style="position:absolute;width:24px;height:24px;border-radius:50%;background:rgba(96,165,250,0.3);animation:radar-pulse 2s ease-out infinite 0.7s;"></div><div style="width:14px;height:14px;background:#3b82f6;border-radius:50%;border:2.5px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);position:relative;z-index:1;"></div>`;
  return el;
}

function fireDragEvent(type: MarkerType['type'], lng: number, lat: number, f: any) {
  if (!mapInputUpdateEvent) return;
  if (type === 'origin' || type === 'destination')
    mapInputUpdateEvent.dispatchEvent(new CustomEvent('update-input', { detail: { type, name: f.text } }));
  else if (type === 'search')
    mapInputUpdateEvent.dispatchEvent(new CustomEvent('update-search-place', { detail: { lng, lat, name: f.text, address: f.place_name, placeId: f.id } }));
}

const MarkersLayer = () => {
  const { current: map } = useMap();
  const dispatch = useAppDispatch();
  const { markers } = useAppSelector((s) => s.markers);
  const { userLocation } = useAppSelector((s) => s.ui);
  const glMarkers = useRef<Record<string, mapboxgl.Marker>>({});
  const userMarkerRef = useRef<mapboxgl.Marker | null>(null);

  useEffect(() => {
    if (!map) return;
    const raw = map.getMap() as mapboxgl.Map;
    const visible = markers.filter(m => m.type !== 'userLocation');
    const ids = new Set(visible.map(m => m.id));

    Object.keys(glMarkers.current).forEach(id => {
      if (!ids.has(id)) { glMarkers.current[id].remove(); delete glMarkers.current[id]; }
    });

    visible.forEach(marker => {
      if (glMarkers.current[marker.id]) { glMarkers.current[marker.id].setLngLat([marker.lng, marker.lat]); return; }
      const el = createEl(marker.type);
      const glMarker = new mapboxgl.Marker({ element: el, draggable: DRAGGABLE.includes(marker.type), anchor: 'bottom' })
        .setLngLat([marker.lng, marker.lat]).addTo(raw);
      if (DRAGGABLE.includes(marker.type)) {
        const { id, type } = marker;
        glMarker.on('dragstart', () => { el.style.cursor = 'grabbing'; el.style.transform = 'scale(1.15)'; });
        glMarker.on('dragend', () => {
          el.style.cursor = 'grab'; el.style.transform = 'scale(1)';
          const { lng, lat } = glMarker.getLngLat();
          dispatch(updateMarker({ id, lat, lng }));
          reverseGeocode(lng, lat).then(f => f && fireDragEvent(type, lng, lat, f)).catch(() => { });
        });
      }
      glMarkers.current[marker.id] = glMarker;
    });
  }, [map, markers, dispatch]);

  useEffect(() => {
    if (!map) return;
    const raw = map.getMap() as mapboxgl.Map;
    userMarkerRef.current?.remove(); userMarkerRef.current = null;
    if (userLocation)
      userMarkerRef.current = new mapboxgl.Marker({ element: createUserEl(), anchor: 'center' }).setLngLat([userLocation.lng, userLocation.lat]).addTo(raw);
  }, [map, userLocation]);

  useEffect(() => () => {
    Object.values(glMarkers.current).forEach(m => m.remove());
    glMarkers.current = {};
    userMarkerRef.current?.remove();
  }, []);

  return null;
};

export default MarkersLayer;