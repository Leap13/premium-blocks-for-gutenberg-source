import { useBlockProps } from "@wordpress/block-editor";
import { Button } from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import { useSelect } from "@wordpress/data";

const Edit = () => {
    const blockProps = useBlockProps();
    const clientId = useSelect(
        (select) => select("core/block-editor").getSelectedBlockClientId(),
        []
    );

    const openTemplateModal = () => {
        window.dispatchEvent(
            new CustomEvent("pbgOpenTemplateModal", { detail: { clientId } })
        );
    };

    return (
        <div {...blockProps}>
            <div className="components-placeholder is-large">
                <div className="components-placeholder__label">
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
                    {__(
                        "Premium Templates Block",
                        "premium-blocks-for-gutenberg"
                    )}
                </div>
                <div className="components-placeholder__instructions">
                    {__(
                        "Open the Templates Modal and select a pre-designed template.",
                        "premium-blocks-for-gutenberg"
                    )}
                </div>
                <div className="components-placeholder__fieldset">
                    <Button
                        className="components-button pbg-templates-block__button is-secondary"
                        onClick={openTemplateModal}
                    >
                        {__("Insert Template", "premium-blocks-for-gutenberg")}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Edit;
