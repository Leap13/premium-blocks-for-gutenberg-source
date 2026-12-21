import { configureStore } from "@reduxjs/toolkit";
import favoriteReducer from "./favoriteStore";

export default configureStore({
    reducer: {
        favoriteStates: favoriteReducer,
    },
});
