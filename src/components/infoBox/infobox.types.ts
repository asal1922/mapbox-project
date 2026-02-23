export interface Props {
  onBack: () => void;
  onClose: () => void;
}

export interface PlaceInfo {
  name: string;
  address: string;
  lat: number;
  lng: number;
}