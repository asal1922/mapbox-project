import { createSlice, PayloadAction } from "@reduxjs/toolkit";


const initialState: any = {
    findLocation: false,
    isOpen: false,

};
const searchBoxSlice = createSlice({
    name: 'searchBox',
    initialState,
    reducers: {
        setIsOpen: (state, action: PayloadAction<boolean>) => {
            state.isOpen = action.payload;
        },

        setFindLocation: (state, action: PayloadAction<boolean>) => {
            state.findLocation = action.payload;
        },
    }
})
export const { setIsOpen,setFindLocation} = searchBoxSlice.actions;
export default searchBoxSlice.reducer;