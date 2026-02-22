import { configureStore } from "@reduxjs/toolkit";
import markersReducer from './slices/markersSlice';
import searchBoxSlice from "./slices/searchBoxSlice";
import uiSlice from "./slices/uiSlice";

export const store = configureStore({
    reducer: {
        markers: markersReducer,
        searchBox: searchBoxSlice,
        ui: uiSlice,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;