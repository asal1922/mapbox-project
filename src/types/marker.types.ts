import { MarkerType } from "@/store/slices/markersSlice";

export interface Marker {
    id: string;
    lat: number;
    lng: number;
    type: MarkerType;
}

export interface MarkersState {
    markers: Marker[];
}