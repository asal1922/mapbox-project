import { Marker, MarkersState } from "@/types/marker.types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
export type MarkerType = 'origin' | 'destination' | 'simple';

const initialState: MarkersState = {
    markers: [],
};

const markersSlice = createSlice({
    name: 'markers',
    initialState,
    reducers: {
        addMarker: (state, action: PayloadAction<Marker>) => {
            if (action.payload.type === 'origin') {
                state.markers = state.markers.filter(m => m.type !== 'origin')
            }
            if (action.payload.type === 'destination') {
                state.markers = state.markers.filter(m => m.type !== 'destination')
            }
            state.markers.push(action.payload)
        },
        removeMarker: (state, action: PayloadAction<string>) => {
            state.markers = state.markers.filter(m => m.id !== action.payload);
        },
        updateMarker: (
            state,
            action: PayloadAction<{ id: string; lat: number; lng: number }>
        ) => {
            const marker = state.markers.find(m => m.id === action.payload.id);
            if (marker) {
                marker.lat = action.payload.lat;
                marker.lng = action.payload.lng;
            }
        },
    }
})

export const { addMarker, removeMarker, updateMarker } = markersSlice.actions;
export default markersSlice.reducer;