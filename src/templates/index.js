import { subscribe } from "@wordpress/data";
import { createRoot, useState, useRef, useEffect } from "@wordpress/element";
import { Provider } from "react-redux";
import Store from "./store/store";
import setInitialState from "./store/setInitialState";
import { __ } from "@wordpress/i18n";
import TemplateModal from "./template-modal";
import { Modal } from "@wordpress/components";
import "./template.scss";

const Templates = () => {
    useEffect(() => {
        // Set the initial state for the Store if necessary
        const favoriteStateFlag = Store.getState().favoriteStates;
        if (!favoriteStateFlag.blocksFlag) {
            setInitialState(Store);
        }
    }, []);
    const buttonRef = useRef(null);

    const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
    const [templateClientId, setTemplateClientId] = useState(null);

    useEffect(() => {
        const handleOpenModal = (event) => {
            setIsTemplateModalOpen(true);
            setTemplateClientId(event.detail?.clientId || null);
        };
        window.addEventListener("pbgOpenTemplateModal", handleOpenModal);
        return () =>
            window.removeEventListener("pbgOpenTemplateModal", handleOpenModal);
    }, []);

    return (
        <Provider store={Store}>
            <div className="pbg-toolbar-layout">
                <button
                    className="pbg-toolbar-layout__button"
                    aria-pressed={isTemplateModalOpen}
                    ref={buttonRef}
                    onClick={() => {
                        setIsTemplateModalOpen(true);
                    }}
                >
                    <svg
                        id="Layer_1"
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 19.71 19.12"
                    >
                        <g id="Global_Settings">
                            <path d="M19.34,6.4c-.57-1.68-1.92-3.12-3.42-4.12C13.72.75,11.13.09,8.7,0c-1.04-.05-2.04.11-3,.35C2.07,1.4-.32,5,.12,9.03c.19,1.89.89,3.8,1.94,5.53,1,1.52,2.34,2.93,3.99,3.7,1.8.88,3.8,1.09,5.51.61,2.16-.55,3.8-2.04,5.11-3.69.66-.78,1.21-1.65,1.69-2.56.39-.76.78-1.52.99-2.38.34-1.18.46-2.52-.01-3.84ZM13.86,12.13c-.78.23-1.65.15-2.39-.33-.13-.09-.58-.51-.93-.88l-.18-.19-.4-.43-.37-.4h-.02s-1.71-1.91-1.71-1.91c-.5-.34-1.07-.37-1.54-.19-.79.29-1.35,1.16-1.07,2.12.17.58.59.95,1.07,1.12.92.32,2.11-.1,2.39-1.2.08.04.78.86.81.95.07.2-.5.78-.68.93-.71.6-1.62.8-2.52.61-.07,0-.13-.03-.2-.04-.31-.09-.62-.33-.95-.36v2.22h-1.22v-5.22c0-.06.12-.43.16-.52.32-.97,1.21-1.7,2.21-1.93.72-.17,1.49-.07,2.13.38.15.1.72.69,1.12,1.14l.08.1.73.82.16.17c.63.72,1.3,1.64,2.22,1.75.42.05.79,0,1.1-.14,1.15-.48,1.52-1.95.27-2.84-.09-.06-.17-.12-.27-.16-1.13-.56-2.43.24-2.56,1.53l-1.21-1.44v-3.27h1.21v2.29c.36-.07.66-.35,1-.46.54-.15,1.07-.13,1.56.01,1.31.38,2.32,1.67,2.23,3.11-.07,1.33-1.05,2.33-2.23,2.66Z" />
                        </g>
                    </svg>
                    {__("Templates", "premium-blocks-for-gutenberg")}
                </button>
            </div>
            {isTemplateModalOpen && (
                <Modal
                    className="pbg-prebuilt-modal pbg-prebuilt-library-modal"
                    title={"templates"}
                    onRequestClose={(event) => {
                        // No action on blur event (prevents AI modal from closing when Media Library modal opens).
                        if (event?.type && event.type === "blur") {
                            return;
                        }

                        setIsTemplateModalOpen(false);
                    }}
                >
                    <TemplateModal
                        isOpen={isTemplateModalOpen}
                        onClose={() => {
                            setIsTemplateModalOpen(false);
                        }}
                        templateClientId={templateClientId}
                    />
                </Modal>
            )}
        </Provider>
    );
};

// Global flag to prevent multiple button insertions
let isButtonInserted = false;
let rootInstance = null;

// Mutation Observer to detect when Gutenberg DOM is ready
const addCustomButtonToToolbar = () => {
    // Prevent multiple insertions by checking the global flag
    if (isButtonInserted) return;

    const documentToolsLeft = document.querySelector(".editor-header__toolbar");

    const inserterToggleButton = document.querySelector(
        ".edit-post-header-toolbar",
    );
    if (documentToolsLeft) {
        // Check if the toolbar wrapper already exists to avoid adding the button multiple times
        const existingWrapper = document.querySelector(
            "#pbg-blocks__toolbar-buttons",
        );
        if (existingWrapper) return; // Exit if the wrapper already exists

        // Create and insert the wrapper for our React component
        const toolbarButtonsWrapper = document.createElement("div");
        toolbarButtonsWrapper.id = "pbg-blocks__toolbar-buttons";

        documentToolsLeft.insertBefore(
            toolbarButtonsWrapper,
            inserterToggleButton,
        );

        // Render the Templates component inside the wrapper
        rootInstance = createRoot(toolbarButtonsWrapper);
        rootInstance.render(<Templates />);

        // Set the flag to true to prevent future insertions
        isButtonInserted = true;
    }
};

const addCustomButtonToEditorBody = (retryCount = 0) => {
    const siteEditorDom = document.querySelector(
        `iframe[name="editor-canvas"]`,
    );

    let editorBody;
    if (siteEditorDom && siteEditorDom.contentDocument) {
        editorBody = siteEditorDom.contentDocument.body;
    } else {
        editorBody = document.body;
    }

    if (!editorBody) {
        return;
    }
    const rootContainer = editorBody.querySelector(".is-root-container");
    if (!rootContainer) {
        if (retryCount < 10) {
            setTimeout(() => addCustomButtonToEditorBody(retryCount + 1), 1000);
        }
        return;
    }

    // Check if the template button already exists to avoid adding it multiple times
    const existingButton = rootContainer.querySelector(
        ".pbg-appender-template-button",
    );
    if (!existingButton) {
        // Create the template button
        const templateButton = document.createElement("button");
        templateButton.className = "pbg-appender-template-button";
        templateButton.innerHTML = `
            <svg
                id="Layer_1"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 19.71 19.12"
            >
                <g id="Global_Settings">
                    <path
                        d="M19.34,6.4c-.57-1.68-1.92-3.12-3.42-4.12C13.72.75,11.13.09,8.7,0c-1.04-.05-2.04.11-3,.35C2.07,1.4-.32,5,.12,9.03c.19,1.89.89,3.8,1.94,5.53,1,1.52,2.34,2.93,3.99,3.7,1.8.88,3.8,1.09,5.51.61,2.16-.55,3.8-2.04,5.11-3.69.66-.78,1.21-1.65,1.69-2.56.39-.76.78-1.52.99-2.38.34-1.18.46-2.52-.01-3.84ZM13.86,12.13c-.78.23-1.65.15-2.39-.33-.13-.09-.58-.51-.93-.88l-.18-.19-.4-.43-.37-.4h-.02s-1.71-1.91-1.71-1.91c-.5-.34-1.07-.37-1.54-.19-.79.29-1.35,1.16-1.07,2.12.17.58.59.95,1.07,1.12.92.32,2.11-.1,2.39-1.2.08.04.78.86.81.95.07.2-.5.78-.68.93-.71.6-1.62.8-2.52.61-.07,0-.13-.03-.2-.04-.31-.09-.62-.33-.95-.36v2.22h-1.22v-5.22c0-.06.12-.43.16-.52.32-.97,1.21-1.7,2.21-1.93.72-.17,1.49-.07,2.13.38.15.1.72.69,1.12,1.14l.08.1.73.82.16.17c.63.72,1.3,1.64,2.22,1.75.42.05.79,0,1.1-.14,1.15-.48,1.52-1.95.27-2.84-.09-.06-.17-.12-.27-.16-1.13-.56-2.43.24-2.56,1.53l-1.21-1.44v-3.27h1.21v2.29c.36-.07.66-.35,1-.46.54-.15,1.07-.13,1.56.01,1.31.38,2.32,1.67,2.23,3.11-.07,1.33-1.05,2.33-2.23,2.66Z"
                    />
                </g>
            </svg>
            <span>Insert Template</span>
        `;

        templateButton.title = __(
            "Insert Template",
            "premium-blocks-for-gutenberg",
        );
        templateButton.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            window.dispatchEvent(new CustomEvent("pbgOpenTemplateModal"));
        };

        // Insert the template button before the element with className "ablocks-add-section" if it exists, otherwise append as last
        const ablocksAddSection = rootContainer.querySelector(
            ".ablocks-add-section",
        );
        if (ablocksAddSection) {
            rootContainer.insertBefore(templateButton, ablocksAddSection);
        } else {
            rootContainer.appendChild(templateButton);
        }
    }

    // Set up MutationObserver to re-add the button if it gets removed and ensure it's always the last element
    const observer = new MutationObserver(() => {
        observer.disconnect(); // Disconnect to prevent infinite loops
        const currentButton = rootContainer.querySelector(
            ".pbg-appender-template-button",
        );
        if (!currentButton) {
            // Re-add the button
            const newButton = document.createElement("button");
            newButton.className = "pbg-appender-template-button";
            newButton.innerHTML = `
                <svg
                    id="Layer_1"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 19.71 19.12"
                >
                    <g id="Global_Settings">
                        <path
                            d="M19.34,6.4c-.57-1.68-1.92-3.12-3.42-4.12C13.72.75,11.13.09,8.7,0c-1.04-.05-2.04.11-3,.35C2.07,1.4-.32,5,.12,9.03c.19,1.89.89,3.8,1.94,5.53,1,1.52,2.34,2.93,3.99,3.7,1.8.88,3.8,1.09,5.51.61,2.16-.55,3.8-2.04,5.11-3.69.66-.78,1.21-1.65,1.69-2.56.39-.76.78-1.52.99-2.38.34-1.18.46-2.52-.01-3.84ZM13.86,12.13c-.78.23-1.65.15-2.39-.33-.13-.09-.58-.51-.93-.88l-.18-.19-.4-.43-.37-.4h-.02s-1.71-1.91-1.71-1.91c-.5-.34-1.07-.37-1.54-.19-.79.29-1.35,1.16-1.07,2.12.17.58.59.95,1.07,1.12.92.32,2.11-.1,2.39-1.2.08.04.78.86.81.95.07.2-.5.78-.68.93-.71.6-1.62.8-2.52.61-.07,0-.13-.03-.2-.04-.31-.09-.62-.33-.95-.36v2.22h-1.22v-5.22c0-.06.12-.43.16-.52.32-.97,1.21-1.7,2.21-1.93.72-.17,1.49-.07,2.13.38.15.1.72.69,1.12,1.14l.08.1.73.82.16.17c.63.72,1.3,1.64,2.22,1.75.42.05.79,0,1.1-.14,1.15-.48,1.52-1.95.27-2.84-.09-.06-.17-.12-.27-.16-1.13-.56-2.43.24-2.56,1.53l-1.21-1.44v-3.27h1.21v2.29c.36-.07.66-.35,1-.46.54-.15,1.07-.13,1.56.01,1.31.38,2.32,1.67,2.23,3.11-.07,1.33-1.05,2.33-2.23,2.66Z"
                        />
                    </g>
                </svg>
                <span>Insert Template</span>
            `;
            newButton.title = __(
                "Insert Template",
                "premium-blocks-for-gutenberg",
            );
            newButton.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                window.dispatchEvent(new CustomEvent("pbgOpenTemplateModal"));
            };
            rootContainer.appendChild(newButton);
        } else {
            // Ensure the button is positioned before "ablocks-add-section" if it exists, otherwise keep as last
            const ablocksAddSection = rootContainer.querySelector(
                ".ablocks-add-section",
            );
            if (
                ablocksAddSection &&
                currentButton !== ablocksAddSection.previousElementSibling
            ) {
                rootContainer.insertBefore(currentButton, ablocksAddSection);
            } else if (
                !ablocksAddSection &&
                currentButton !== rootContainer.lastElementChild
            ) {
                rootContainer.appendChild(currentButton);
            }
        }
        observer.observe(rootContainer, { childList: true, subtree: true }); // Reconnect
    });

    observer.observe(rootContainer, { childList: true, subtree: true });
};

// Optimized subscription to detect editor readiness
let checkEditorReady = () => {
    const editorReady = document.querySelector(".editor-post-title__input");
    const siteEditorReady = document.getElementById("site-editor");
    const loadToolbar = document.querySelector(".editor-header__toolbar");
    const siteEditorDom = document.querySelector(
        `iframe[name="editor-canvas"]`,
    );
    const existingWrapper = document.querySelector(
        "#pbg-blocks__toolbar-buttons",
    );

    const existingWrapperEditorBody = document.querySelector(
        "#pbg-blocks__editor-body-buttons",
    );

    if (!existingWrapper || !existingWrapperEditorBody) {
        if (editorReady || (siteEditorReady && loadToolbar)) {
            addCustomButtonToToolbar();
            addCustomButtonToEditorBody();
            unsubscribe(); // Unsubscribe once the button is added
        }

        if (siteEditorDom) {
            const editorBody = siteEditorDom.contentDocument.body;
            if (editorBody && editorBody?.childNodes?.length !== 0) {
                const rootConatiner =
                    editorBody.querySelector(".is-root-container");
                const rootEditor = editorBody.querySelector(
                    ".block-editor-default-block-appender",
                );
                const rootC = editorBody.querySelector(
                    ".block-editor-block-list__block",
                );

                if (
                    rootConatiner != null &&
                    (rootC || rootEditor || siteEditorReady) &&
                    loadToolbar
                ) {
                    addCustomButtonToToolbar();
                    addCustomButtonToEditorBody();
                    unsubscribe(); // Unsubscribe once the button is added
                }
            }
        }
    }
};

// Ensure unsubscribe is declared before it's used
let unsubscribe;
unsubscribe = subscribe(checkEditorReady);
