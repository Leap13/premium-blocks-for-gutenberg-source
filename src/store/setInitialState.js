const setInitialState = (store) => {
    const initialState = {
        previewDevice: "Desktop",
        uniqueIDs: {},
        uniquePanes: {},
    };

    store.dispatch({ type: "pbg/data", payload: initialState });
};

export default setInitialState;
