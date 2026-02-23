import { useQuery } from '@tanstack/react-query';
import { geocodeSearch, reverseGeocode, GeocodingFeature } from '../lib/mapbox';

// ── Forward Geocoding (جستجو با متن) ───────────────────────────
export function useGeocodingSearch(
    query: string,
    options?: {
        proximity?: [number, number];
        language?: string;
        enabled?: boolean;
    }
) {
    return useQuery<GeocodingFeature[]>({
        queryKey: ['geocoding', 'search', query, options?.proximity, options?.language],
        queryFn: () =>
            geocodeSearch(query, {
                proximity: options?.proximity,
                language: options?.language,
            }),
        enabled: (options?.enabled ?? true) && query.trim().length >= 2,
        staleTime: 1000 * 60 * 5,      // 5 min cache
        gcTime: 1000 * 60 * 10,        // 10 min garbage collect
        placeholderData: (prev) => prev, // keep previous results while typing
        retry: 1,
    });
}

// ── Reverse Geocoding (مکان از مختصات) ─────────────────────────
export function useReverseGeocode(
    coords: { lng: number; lat: number } | null,
    options?: { language?: string; enabled?: boolean }
) {
    return useQuery<GeocodingFeature | null>({
        queryKey: ['geocoding', 'reverse', coords?.lng, coords?.lat, options?.language],
        queryFn: () => reverseGeocode(coords!.lng, coords!.lat, options?.language),
        enabled: (options?.enabled ?? true) && coords !== null,
        staleTime: 1000 * 60 * 10,
        gcTime: 1000 * 60 * 20,
        retry: 1,
    });
}