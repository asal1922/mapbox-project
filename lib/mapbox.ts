const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;
const MAPBOX_BASE = 'https://api.mapbox.com';

export interface GeocodingFeature {
  id: string;
  place_name: string;
  text: string;
  center: [number, number];
  context?: { id: string; text: string }[];
  properties?: Record<string, any>;
}

export interface GeocodingResponse {
  features: GeocodingFeature[];
}

export interface RouteStep {
  maneuver: { instruction: string; location: [number, number] };
  distance: number;
  duration: number;
}

export interface RouteLeg {
  steps: RouteStep[];
  distance: number;
  duration: number;
}

export interface Route {
  geometry: { coordinates: [number, number][]; type: string };
  legs: RouteLeg[];
  distance: number;
  duration: number;
}

export interface DirectionsResponse {
  routes: Route[];
  waypoints: { location: [number, number]; name: string }[];
}

// ── Geocoding ───────────────────────────────────────────────────
export async function geocodeSearch(
  query: string,
  options?: { proximity?: [number, number]; language?: string }
): Promise<GeocodingFeature[]> {
  if (!query.trim()) return [];
  const params = new URLSearchParams({
    access_token: MAPBOX_TOKEN,
    language: options?.language ?? 'fa',
    limit: '5',
    country: 'IR',
  });
  if (options?.proximity) params.set('proximity', options.proximity.join(','));

  const url = `${MAPBOX_BASE}/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json?${params}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Geocoding failed: ${res.statusText}`);
  const data: GeocodingResponse = await res.json();
  return data.features;
}

// ── Reverse Geocoding ───────────────────────────────────────────
export async function reverseGeocode(
  lng: number,
  lat: number,
  language = 'fa'
): Promise<GeocodingFeature | null> {
  const params = new URLSearchParams({ access_token: MAPBOX_TOKEN, language, limit: '1' });
  const url = `${MAPBOX_BASE}/geocoding/v5/mapbox.places/${lng},${lat}.json?${params}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Reverse geocoding failed: ${res.statusText}`);
  const data: GeocodingResponse = await res.json();
  return data.features[0] ?? null;
}

// ── Directions — returns ALL routes (primary + alternatives) ────
export type TransportProfile = 'driving-traffic' | 'driving' | 'walking' | 'cycling';

export const TRANSPORT_PROFILE_MAP: Record<string, TransportProfile> = {
  car: 'driving-traffic',
  walk: 'walking',
  bike: 'cycling',
  transit: 'driving',
};

export async function getDirections(
  origin: [number, number],
  destination: [number, number],
  transport = 'car'
): Promise<Route[]> {
  const profile = TRANSPORT_PROFILE_MAP[transport] ?? 'driving-traffic';
  const coords = `${origin[0]},${origin[1]};${destination[0]},${destination[1]}`;
  const params = new URLSearchParams({
    access_token: MAPBOX_TOKEN,
    geometries: 'geojson',
    language: 'fa',
    steps: 'true',
    overview: 'full',
    alternatives: 'true',
  });
  const url = `${MAPBOX_BASE}/directions/v5/mapbox/${profile}/${coords}?${params}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Directions failed: ${res.statusText}`);
  const data: DirectionsResponse = await res.json();
  return data.routes ?? [];
}

// ── Formatters ──────────────────────────────────────────────────
export function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.round((seconds % 3600) / 60);
  if (h > 0) return `${h} ساعت${m > 0 ? ` و ${m} دقیقه` : ''}`;
  return `${m} دقیقه`;
}

export function formatDistance(meters: number): string {
  if (meters >= 1000) return `${(meters / 1000).toFixed(1)} کیلومتر`;
  return `${Math.round(meters)} متر`;
}