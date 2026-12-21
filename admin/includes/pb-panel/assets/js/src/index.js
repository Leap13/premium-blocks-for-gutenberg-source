import React from "react";
import { createRoot } from "react-dom/client";
/* Main Compnent */
import SettingsWrap from "./tabs/dashboard";
import { Provider } from "react-redux";
import BlockStore from "./store/store";
import "./scss/pb-panel.scss";
import setInitialState from "./store/setInitialState";
const blockStateFlag = BlockStore.getState().blockStates;
if (!blockStateFlag.blocksFlag) {
    setInitialState(BlockStore);
}
const container = document.getElementById("pb-dashboard");
const root = createRoot(container);
root.render(
    <Provider store={BlockStore}>
        <SettingsWrap />
    </Provider>
);
