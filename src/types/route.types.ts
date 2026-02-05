export interface Coordinates {
  lng: number;
  lat: number;
}

export interface RouteGeometry {
  coordinates: [number, number][];
  type: string;
}

export interface Route {
  distance: number;
  duration: number;
  geometry: RouteGeometry;
  weight: number;
  weight_name: string;
  legs: any[];
}

export interface MapboxDirectionsResponse {
  routes: Route[];
  waypoints: any[];
  code: string;
  uuid: string;
}

export interface RouteState {
  startPoint: [number, number] | null;
  endPoint: [number, number] | null;
  routeData: MapboxDirectionsResponse | null;
  loading: boolean;
  error: string | null;
}

export interface FetchRouteParams {
  start: [number, number];
  end: [number, number];
}