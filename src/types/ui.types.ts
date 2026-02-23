export type ActiveInput = 'origin' | 'destination' | null;
export type SelectedMode = 'origin' | 'destination' | 'search' | null;
export type TransportMode = 'car' | 'transit' | 'walk' | 'bike' | 'motorcycle';

export interface FlyToLocation {
  lng: number;
  lat: number;
  zoom?: number;
}

export interface Coordinates {
  lng: number;
  lat: number;
}

export interface UiState {
  selectedMode: SelectedMode;
  openSearchBox: boolean;
  openRouterBox: boolean;
  showSuggestions: boolean;
  activeInput: ActiveInput;
  transport: TransportMode;
  timeMode: string;
  selectedRouteIndex: number;
  originSet: boolean;
  currentZoom: number;
  mouseCoordinates: Coordinates | null;
  userLocation: Coordinates | null;
  isMobile: boolean;
  flyToLocation: FlyToLocation | null;
}