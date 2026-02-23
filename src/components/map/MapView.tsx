//map//
import { Map } from 'react-map-gl';
import type { MapLayerMouseEvent } from 'react-map-gl';

//components//
import MarkersLayer from './MarkersLayer';

type Props = {
  mapRef: any;
  selectedMode: string | null;
  onMapClick: (lng: number, lat: number) => void;
};

const MapView = ({ mapRef, selectedMode, onMapClick }: Props) => {
  const handleClick = (event: MapLayerMouseEvent) => {
    const { lng, lat } = event.lngLat;
    onMapClick(lng, lat);
  };

  return (
    <Map
      ref={mapRef}
      initialViewState={{ longitude: 51.389, latitude: 35.6892, zoom: 8 }}
      style={{ width: '100%', height: '100%' }}
      onClick={selectedMode ? handleClick : undefined}
      cursor={selectedMode ? 'crosshair' : 'default'}
      mapStyle="mapbox://styles/mapbox/streets-v12"
      mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
    >
      <MarkersLayer />
    </Map>
  );
};

export default MapView;