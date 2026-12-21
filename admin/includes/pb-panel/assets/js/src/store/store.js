import { configureStore } from "@reduxjs/toolkit";
import blockReducer from "../features/blocks/index";
import settingReducer from "../features/settings/index";
import featuresReducer from "../features/global-features/index";
import performanceReducer from "../features/performance/index";
import integrationsReducer from "../features/integrations/index";

import { AlertSlice } from "../features/Alert/AlertSlice";

export default configureStore({
    reducer: {
        blockStates: blockReducer,
        settingStates: settingReducer,
        notifications: AlertSlice.reducer,
        globalFeatures: featuresReducer,
        performanceStates: performanceReducer,
        integrationsStates: integrationsReducer,
    },
});
