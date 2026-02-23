export type MarkerType =
  | 'origin'
  | 'destination'
  | 'search'
  | 'userLocation';

export interface Marker {
  id: string;
  lat: number;
  lng: number;
  type: MarkerType;
}

export interface MarkersState {
  markers: Marker[];
}

export interface UpdateMarkerPayload {
  id: string;
  lat: number;
  lng: number;
}