'use client';

//react//
import { Source, Layer, Popup } from 'react-map-gl';
import { useEffect, useState } from 'react';

//store//
import { useAppSelector } from '@/store/hooks';

//react-lib//
import { useMap } from 'react-map-gl';

//lib//
import { formatDistance, formatDuration} from '../../../lib/mapbox';
import { RouteLayerProps } from './types/routing.type';



const TRANSPORT_PRIMARY_COLOR: Record<string, string> = {
  car: '#4052D6', transit: '#E67E22', walk: '#27AE60',
  bike: '#16A085', motorcycle: '#8E44AD',
};
const ALT_COLORS = ['#F39C12', '#2ECC71', '#E74C3C', '#9B59B6'];
const POPUP_ZOOM_THRESHOLD = 11;
interface PopupState { lng: number; lat: number; routeIndex: number; }

const RouteLayer = ({ routes, onSelectRoute }: RouteLayerProps) => {
  const { current: map } = useMap();
  const { transport, selectedRouteIndex, currentZoom } = useAppSelector((s) => s.ui);
  const [popup, setPopup] = useState<PopupState | null>(null);
  const [hoverPopup, setHoverPopup] = useState<PopupState | null>(null);
  const primaryColor = TRANSPORT_PRIMARY_COLOR[transport] ?? '#4052D6';

  useEffect(() => {
    if (currentZoom < POPUP_ZOOM_THRESHOLD) setPopup(null);
  }, [currentZoom]);

  useEffect(() => {
    if (!map) return;
    type Entry = { layerId: string; click: (e: any) => void; enter: (e: any) => void; leave: () => void };
    const handlers: Entry[] = [];

    routes.forEach((_, index) => {
      const layerId = index === selectedRouteIndex ? 'route-selected' : `route-alt-${index}`;
      const click = (e: any) => {
        e.preventDefault();
        if (currentZoom >= POPUP_ZOOM_THRESHOLD) setPopup({ lng: e.lngLat.lng, lat: e.lngLat.lat, routeIndex: index });
        if (index !== selectedRouteIndex) onSelectRoute(index);
      };
      const enter = (e: any) => {
        map.getCanvas().style.cursor = 'pointer';
        if (currentZoom < POPUP_ZOOM_THRESHOLD) setHoverPopup({ lng: e.lngLat.lng, lat: e.lngLat.lat, routeIndex: index });
      };
      const leave = () => { map.getCanvas().style.cursor = ''; setHoverPopup(null); };
      const tryAdd = () => {
        if (map.getLayer(layerId)) {
          map.on('click', layerId, click); map.on('mouseenter', layerId, enter); map.on('mouseleave', layerId, leave);
          handlers.push({ layerId, click, enter, leave });
        } else { setTimeout(tryAdd, 100); }
      };
      tryAdd();
    });

    return () => {
      handlers.forEach(({ layerId, click, enter, leave }) => {
        if (map.getLayer(layerId)) { map.off('click', layerId, click); map.off('mouseenter', layerId, enter); map.off('mouseleave', layerId, leave); }
      });
    };
  }, [map, routes, selectedRouteIndex, onSelectRoute, currentZoom]);

  if (!routes || routes.length === 0) return null;
  const activeRoute = routes[selectedRouteIndex];
  const activePopup = currentZoom < POPUP_ZOOM_THRESHOLD ? hoverPopup : popup;

  return (
    <>
      {routes.map((route, index) => {
        if (index === selectedRouteIndex) return null;
        const layerStyle: any = {
          id: `route-alt-${index}`, type: 'line',
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: { 'line-color': ALT_COLORS[index % ALT_COLORS.length], 'line-width': 4, 'line-opacity': 0.4, 'line-dasharray': [2, 1] },
        };
        return (
          <Source key={`src-alt-${index}`} id={`route-source-alt-${index}`} type="geojson"
            data={{ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: route.geometry.coordinates } }}>
            <Layer {...layerStyle} />
          </Source>
        );
      })}

      {activeRoute && (
        <Source id="route-source-selected" type="geojson"
          data={{ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: activeRoute.geometry.coordinates } }}>
          <Layer id="route-selected" type="line"
            layout={{ 'line-join': 'round', 'line-cap': 'round' }}
            paint={{ 'line-color': primaryColor, 'line-width': 6, 'line-opacity': 0.95 }} />
        </Source>
      )}

      {activePopup && routes[activePopup.routeIndex] && (
        <Popup longitude={activePopup.lng} latitude={activePopup.lat} anchor="bottom"
          onClose={() => { setPopup(null); setHoverPopup(null); }} closeButton={false}>
          <div className="bg-white rounded-xl shadow-lg px-4 py-3 text-center cursor-pointer min-w-35"
            onClick={() => { onSelectRoute(activePopup.routeIndex); setPopup(null); setHoverPopup(null); }}>
            <div className="w-3 h-3 rounded-full mx-auto mb-2" style={{ backgroundColor: activePopup.routeIndex === selectedRouteIndex ? primaryColor : ALT_COLORS[activePopup.routeIndex % ALT_COLORS.length] }} />
            <div className="text-sm font-bold text-gray-800">{formatDuration(routes[activePopup.routeIndex].duration)}</div>
            <div className="text-xs text-gray-500 mt-0.5">{formatDistance(routes[activePopup.routeIndex].distance)}</div>
            {activePopup.routeIndex !== selectedRouteIndex
              ? <div className="mt-2 text-xs text-blue-600 font-medium border border-blue-200 rounded-lg px-2 py-1">انتخاب این مسیر</div>
              : <div className="mt-2 text-xs text-green-600 font-medium">✓ مسیر فعلی</div>}
          </div>
        </Popup>
      )}
    </>
  );
};

export default RouteLayer;