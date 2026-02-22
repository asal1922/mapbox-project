import { Marker } from 'react-map-gl';
import type { MarkerDragEvent } from 'react-map-gl';
import Image from 'next/image';

type Props = {
  markers: any[];
  onMarkerDragEnd: (event: MarkerDragEvent, id: string) => void;
};

const MarkersLayer = ({ markers, onMarkerDragEnd }: Props) => {
  return (
    <>
      {markers.map((marker) => (
        <Marker
          key={marker.id}
          longitude={marker.lng}
          latitude={marker.lat}
          draggable
          onDragEnd={(e) => onMarkerDragEnd(e, marker.id)}
        >
          <div className="relative w-8 h-8">
            <Image
              src={
                marker.type === 'origin'
                  ? '/origin.png'
                  : marker.type === 'destination'
                  ? '/destination.png'
                  : '/origin.png'
              }
              alt={marker.type}
              fill
              className="object-contain"
              draggable={false}
            />
          </div>
        </Marker>
      ))}
    </>
  );
};

export default MarkersLayer;