import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    data: PremiumBlocksPanelData.integrations,
};
export const integrationsSlice = createSlice({
    name: "integrationsStatues",
    initialState,
    reducers: {
        updateIntegrations: (state, action) => {
            state.data = action.payload;
        },
    },
});
export const { updateIntegrations } = integrationsSlice.actions;
export default integrationsSlice.reducer;
