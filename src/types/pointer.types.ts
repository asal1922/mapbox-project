export type PointerType = 'origin' | 'destination' | 'simple';

export interface Pointer {
  id: number;
  longitude: number;
  latitude: number;
  type: PointerType;
}

export interface PointersState {
  pointers: Pointer[];
  origin: Pointer | null;
  destination: Pointer | null;
}