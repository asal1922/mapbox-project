import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type SelectedMode = 'simple' | 'origin' | 'destination' | null;
type ActiveInput = 'origin' | 'destination' | null;

interface UIState {
  selectedMode: SelectedMode;
  openSearchBox: boolean;
  openRouterBox: boolean;
  transport: string;
  timeMode: string;
  showSuggestions: boolean;
  activeInput: ActiveInput;
}

const initialState: UIState = {
  selectedMode: null,
  openSearchBox: false,
  openRouterBox: false,
  transport: 'car',
  timeMode: 'now',
  showSuggestions: false,
  activeInput: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSelectedMode: (state, action: PayloadAction<SelectedMode>) => {
      state.selectedMode = action.payload;
    },
    setOpenSearchBox: (state, action: PayloadAction<boolean>) => {
      state.openSearchBox = action.payload;
    },
    setOpenRouterBox: (state, action: PayloadAction<boolean>) => {
      state.openRouterBox = action.payload;
    },
    setTransport: (state, action: PayloadAction<string>) => {
      state.transport = action.payload;
    },
    setTimeMode: (state, action: PayloadAction<string>) => {
      state.timeMode = action.payload;
    },
    setShowSuggestions: (state, action: PayloadAction<boolean>) => {
      state.showSuggestions = action.payload;
    },
    setActiveInput: (state, action: PayloadAction<ActiveInput>) => {
      state.activeInput = action.payload;
    },
  },
});

export const {
  setSelectedMode,
  setOpenSearchBox,
  setOpenRouterBox,
  setTransport,
  setTimeMode,
  setShowSuggestions,
  setActiveInput,
} = uiSlice.actions;

export default uiSlice.reducer;