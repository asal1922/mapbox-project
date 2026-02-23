import { useQuery } from '@tanstack/react-query';
import { getDirections, Route } from '../lib/mapbox';

interface UseDirectionsOptions {
  transport?: string;
  enabled?: boolean;
}

export function useDirections(
  origin: [number, number] | null,
  destination: [number, number] | null,
  options?: UseDirectionsOptions
) {
  return useQuery<Route[]>({
    queryKey: ['directions', origin, destination, options?.transport ?? 'car'],
    queryFn: () => getDirections(origin!, destination!, options?.transport ?? 'car'),
    enabled: (options?.enabled ?? true) && origin !== null && destination !== null,
    staleTime: 1000 * 60 * 2,
    gcTime: 1000 * 60 * 5,
    retry: 1,
  });
}