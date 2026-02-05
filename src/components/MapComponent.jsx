'use client';
import { useRef } from 'react';
import Map from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

export default function MapComponent() {
  const mapRef = useRef(null);

  return (
    <div className="w-full h-screen">
      <Map
        ref={mapRef}
        initialViewState={{
          longitude: 51.389,
          latitude: 35.6892,
          zoom: 11,
        }}
        style={{ width: '100%', height: '100%' }}
        mapStyle="mapbox://styles/mapbox/streets-v12"
        mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
      />
    </div>
  );
}