const setInitialState = (store) => {
    const initialState = {
        favoriteFlag: true,
        favoriteTemplates: PremiumBlocksTemplates.favorites,
    };

    store.dispatch({
        type: "favoriteStatues/addFavoriteTemplates",
        payload: initialState.favoriteTemplates,
    });
};

export default setInitialState;
