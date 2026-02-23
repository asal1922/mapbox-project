import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type ActiveInput = 'origin' | 'destination' | null;
type SelectedMode = 'origin' | 'destination' | 'search' | null;

interface UiState {
  selectedMode: SelectedMode;
  openSearchBox: boolean;
  openRouterBox: boolean;
  showSuggestions: boolean;
  activeInput: ActiveInput;
  transport: string;
  timeMode: string;
  selectedRouteIndex: number;
  originSet: boolean;
  // Map controls
  currentZoom: number;
  mouseCoordinates: { lng: number; lat: number } | null;
  userLocation: { lng: number; lat: number } | null;
  isMobile: boolean;
  flyToLocation: { lng: number; lat: number; zoom?: number } | null;
}

const initialState: UiState = {
  selectedMode: null,
  openSearchBox: false,
  openRouterBox: false,
  showSuggestions: false,
  activeInput: null,
  transport: 'car',
  timeMode: 'now',
  selectedRouteIndex: 0,
  originSet: false,
  currentZoom: 10,
  mouseCoordinates: null,
  userLocation: null,
  isMobile: false,
  flyToLocation: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSelectedMode(state, action: PayloadAction<SelectedMode>) {
      state.selectedMode = action.payload;
    },
    setOpenSearchBox(state, action: PayloadAction<boolean>) {
      state.openSearchBox = action.payload;
    },
    setOpenRouterBox(state, action: PayloadAction<boolean>) {
      state.openRouterBox = action.payload;
    },
    setShowSuggestions(state, action: PayloadAction<boolean>) {
      state.showSuggestions = action.payload;
    },
    setActiveInput(state, action: PayloadAction<ActiveInput>) {
      state.activeInput = action.payload;
    },
    setTransport(state, action: PayloadAction<string>) {
      state.transport = action.payload;
    },
    setTimeMode(state, action: PayloadAction<string>) {
      state.timeMode = action.payload;
    },
    setSelectedRouteIndex(state, action: PayloadAction<number>) {
      state.selectedRouteIndex = action.payload;
    },
    setOriginSet(state, action: PayloadAction<boolean>) {
      state.originSet = action.payload;
    },
    setCurrentZoom(state, action: PayloadAction<number>) {
      state.currentZoom = action.payload;
    },
    setMouseCoordinates(state, action: PayloadAction<{ lng: number; lat: number } | null>) {
      state.mouseCoordinates = action.payload;
    },
    setUserLocation(state, action: PayloadAction<{ lng: number; lat: number } | null>) {
      state.userLocation = action.payload;
    },
    setIsMobile(state, action: PayloadAction<boolean>) {
      state.isMobile = action.payload;
    },
    setFlyToLocation(state, action: PayloadAction<{ lng: number; lat: number; zoom?: number } | null>) {
      state.flyToLocation = action.payload;
    },
    resetUi(state) {
      Object.assign(state, {
        ...initialState,
        isMobile: state.isMobile,
        currentZoom: state.currentZoom,
        mouseCoordinates: state.mouseCoordinates,
        userLocation: state.userLocation,
      });
    },
  },
});

export const {
  setSelectedMode,
  setOpenSearchBox,
  setOpenRouterBox,
  setShowSuggestions,
  setActiveInput,
  setTransport,
  setTimeMode,
  setSelectedRouteIndex,
  setOriginSet,
  setCurrentZoom,
  setMouseCoordinates,
  setUserLocation,
  setIsMobile,
  setFlyToLocation,
  resetUi,
} = uiSlice.actions;

export default uiSlice.reducer;