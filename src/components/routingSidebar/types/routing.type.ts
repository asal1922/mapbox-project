import { Route } from "../../../../lib/mapbox";

export type FormValues = {
  origin: string;
  destination: string;
};

export interface Props {
  onBack: () => void;
  onClose: () => void;
}
export type InputProps = {
  register: any;
  watch: any;
  setValue: any;
  removeByType: (type: 'origin' | 'destination') => void;
  onUseCurrentLocation: (type: 'origin' | 'destination') => void;
};
export type LocationProps = {
  register: any;
  origin?: string;
  destination?: string;
  setValue: any;
  setSelectedMode: (mode: "origin" | "destination" | null) => void;
  removeByType: (type: "origin" | "destination") => void;
  setShowSuggestions: (v: boolean) => void;
  setActiveInput: (v: "origin" | "destination" | null) => void;
};

export interface RouteLayerProps {
  routes: Route[];
  onSelectRoute: (index: number) => void;
}
export type SuggestionsProps = {
  staticResults: {
    id: number;
    title: string;
    subtitle: string;
  }[];
  setValue: any;
};
