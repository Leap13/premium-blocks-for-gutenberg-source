import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    favoriteFlag: false,
    favoriteTemplates: [],
};
export const favoriteSlice = createSlice({
    name: "favoriteStatues",
    initialState,
    reducers: {
        addFavoriteTemplates: (state, action) => {
            state.favoriteFlag = true;
            state.favoriteTemplates = action.payload;
        },
    },
});
export const { addFavoriteTemplates } = favoriteSlice.actions;
export default favoriteSlice.reducer;
