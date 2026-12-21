import {
    createReduxStore,
    register,
    createRegistrySelector,
    createRegistryControl,
} from "@wordpress/data";

import { get } from "lodash";

const DEFAULT_STATE = {
    previewDevice: "Desktop",
    uniqueIDs: {},
    editorPanels: {
        panelName: {
            name: "",
            opened: false,
        },
    },
    uniquePanes: {},
};

const actions = {
    *setPreviewDeviceType(deviceType) {
        const setForCore = yield {
            type: "SET_PREVIEW_DEVICE_TYPE_FOR_CORE",
            deviceType,
        };
        if (!setForCore) {
            return {
                type: "SET_PREVIEW_DEVICE_TYPE",
                deviceType,
            };
        }
    },

    *checkEditorPanelOpended(panelName, defaultValue) {
        return {
            type: "CHECK_EDITOR_PANEL_OPENED",
            panelName,
            defaultValue,
        };
    },
    *toggleEditorPanelOpened(panelName, defaultValue) {
        return {
            type: "TOGGLE_EDITOR_PANEL_OPENED",
            panelName,
            defaultValue,
        };
    },
    *switchEditorTabOpened(tabName, key) {
        return {
            type: "SWITCH_EDITOR_TAB_OPENED",
            tabName,
            key,
        };
    },
    addUniquePane(uniqueID, clientID, rootID) {
        return {
            type: "ADD_UNIQUE_PANE",
            uniqueID,
            clientID,
            rootID,
        };
    },
    addUniqueID(uniqueID, clientID) {
        return {
            type: "ADD_UNIQUE_ID",
            uniqueID,
            clientID,
        };
    },
    removeUniqueID(uniqueID) {
        return {
            type: "REMOVE_UNIQUE_ID",
            uniqueID,
        };
    },
};

const controls = {
    SET_PREVIEW_DEVICE_TYPE_FOR_CORE: createRegistryControl(
        (registry) =>
            function ({ deviceType }) {
                const editPost = registry.dispatch("core/edit-post");
                if (editPost) {
                    // setDeviceType is stable in WP7; fall back to experimental for WP6
                    const setter = editPost.setDeviceType ?? editPost.__experimentalSetPreviewDeviceType;
                    setter?.(deviceType);

                    return true;
                }

                const editSite = registry.dispatch("core/edit-site");

                if (editSite) {
                    const setter = editSite.setDeviceType ?? editSite.__experimentalSetPreviewDeviceType;
                    setter?.(deviceType);

                    return true;
                }

                return false;
            },
    ),
};

const getPreviewDeviceType = createRegistrySelector((select) => (state) => {
    const editor = select("core/editor");

    if (editor && editor?.getDeviceType) {
        return editor.getDeviceType();
    }

    //some backups for older versions or other unusual cases.
    const editPost = select("core/edit-post");

    if (editPost) {
        // getDeviceType is stable in WP7; fall back to experimental for WP6
        const getter = editPost.getDeviceType ?? editPost.__experimentalGetPreviewDeviceType;
        return getter?.();
    }

    const editSite = select("core/edit-site");

    if (editSite) {
        const getter = editSite.getDeviceType ?? editSite.__experimentalGetPreviewDeviceType;
        return getter?.();
    }

    return state.previewDevice;
});

const store = createReduxStore("pbg/data", {
    reducer(state = DEFAULT_STATE, action) {
        switch (action.type) {
            case "TOGGLE_EDITOR_PANEL_OPENED":
                const { panelName, defaultValue } = action;

                const isOpen = state?.editorPanels?.[panelName]?.opened ?? defaultValue;
                return {
                    ...state,
                    editorPanels: {
                        [panelName]: {
                            ...state[panelName],
                            opened: !isOpen,
                        },
                    },
                };
            case "SWITCH_EDITOR_TAB_OPENED":
                const { tabName, key } = action;

                return {
                    ...state,
                    editorTabs: {
                        ...state.editorPanels,
                        [tabName]: key,
                    },
                };
            case "SET_PREVIEW_DEVICE_TYPE":
                return {
                    ...state,
                    previewDevice: action.deviceType,
                };
            case "ADD_UNIQUE_ID":
                return {
                    ...state,
                    uniqueIDs: {
                        ...state.uniqueIDs,
                        [action.uniqueID]: action.clientID,
                    },
                };
            case "REMOVE_UNIQUE_ID":
                const remainingIDs = { ...state.uniqueIDs };
                delete remainingIDs[action.uniqueID];
                return {
                    ...state,
                    uniqueIDs: remainingIDs,
                };

            default:
                return state;
        }
    },
    actions,
    controls,
    selectors: {
        getPreviewDeviceType,
        isEditorPanelOpened(state, panelName) {
            const panels = state?.editorPanels ?? {};
            return (
                panels[panelName] === true ||
                panels[panelName]?.opened === true
            );
        },
        getUniqueID(state, uniqueID) {
            return get(state, ["uniqueIDs", uniqueID], null);
        },
    },
});

register(store);
