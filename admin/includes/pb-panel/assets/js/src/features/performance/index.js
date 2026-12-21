import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    data: PremiumBlocksPanelData.performanceOptions,
};
export const performanceSlice = createSlice({
    name: "performanceStatues",
    initialState,
    reducers: {
        updatePerformance: (state, action) => {
            state.data = action.payload;
        },
    },
});
export const { updatePerformance } = performanceSlice.actions;
export default performanceSlice.reducer;
