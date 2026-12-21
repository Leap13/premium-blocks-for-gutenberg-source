import { __ } from "@wordpress/i18n";
import { useSelect } from "@wordpress/data";
import { store as blockEditorStore } from "@wordpress/block-editor";
import { useMemo, useEffect, memo } from "@wordpress/element";

const PagePreview = (props) => {
    const { page, onBack, onClickPattern } = props;

    const { styles } = useSelect((select) => {
        const settings = select(blockEditorStore).getSettings();
        return {
            styles: settings.styles,
        };
    }, []);

    const shadowStyles = useMemo(() => {
        if (styles) {
            return [...styles];
        }

        return styles;
    }, [styles]);

    const shaddowAssets = useMemo(
        () => (
            <>
                {shadowStyles.map((style, index) => {
                    if (style?.css) {
                        let finalCSS = style.css.replace(
                            /body/g,
                            ".block-editor-block-list__layout",
                        );
                        finalCSS = finalCSS.replace(
                            /:root/g,
                            ".pattern-shadow-wrap",
                        );
                        return <style key={index}>{finalCSS}</style>;
                    }
                })}
            </>
        ),
        [shadowStyles],
    );

    useEffect(() => {
        const wpAdminBar = document.getElementById("wpadminbar");

        if (wpAdminBar) {
            wpAdminBar.style.display = "none";
        }
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const iframe = document.getElementById("pbg-template-myIframe");
            iframe?.contentWindow?.scrollTo(window.scrollX, window.scrollY);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <div className="pbg-page-modal-header">
                <div className="pbg-page-modal-header-back">
                    <button
                        type="button"
                        className="pbg-page-modal-back"
                        onClick={onBack}
                    >
                        <svg
                            id="Premium_Blocks"
                            xmlns="http://www.w3.org/2000/svg"
                            width="24.5"
                            height="24"
                            viewBox="0 0 24.5 24"
                        >
                            <g id="Back">
                                <path
                                    className="cls-1"
                                    d="M15.74,22.27h-.13c-4.44,0-6.58-1.75-6.95-5.67-.04-.41.26-.78.68-.82.42-.04.78.27.82.68.29,3.14,1.77,4.31,5.45,4.31h.13c4.07,0,5.51-1.44,5.51-5.51v-6.52c0-4.07-1.44-5.51-5.51-5.51h-.13c-3.71,0-5.19,1.19-5.46,4.38-.04.41-.39.73-.81.68-.41-.04-.72-.4-.68-.81.34-3.98,2.49-5.76,6.96-5.76h.13c4.91,0,7.01,2.1,7.01,7.01v6.52c0,4.91-2.1,7.01-7.01,7.01Z"
                                />
                                <path
                                    className="cls-1"
                                    d="M16.25,11.99c0,.41-.34.75-.75.75H4.81l2.07,2.07c.29.29.29.77,0,1.06-.15.15-.34.22-.53.22s-.38-.07-.53-.22l-3.35-3.35c-.14-.14-.22-.33-.22-.53s.08-.39.22-.53l3.35-3.35c.29-.29.77-.29,1.06,0s.29.77,0,1.06l-2.07,2.07h10.69c.41,0,.75.34.75.75Z"
                                />
                            </g>
                        </svg>
                        <span>
                            {__("Back", "premium-blocks-for-gutenberg")}
                        </span>
                    </button>
                </div>
                <div className="pbg-page-modal-insert-button-wrap">
                    <button
                        type="button"
                        className="pbg-page-modal-insert-button"
                        onClick={() => onClickPattern(page)}
                    >
                        <svg
                            id="Premium_Blocks"
                            xmlns="http://www.w3.org/2000/svg"
                            width="24.5"
                            height="24"
                            viewBox="0 0 24.5 24"
                        >
                            <g id="Insert">
                                <path
                                    className="cls-1"
                                    d="M15.75,22.5h-6.51c-4.91,0-7.01-2.1-7.01-7.01v-.13c0-4.44,1.75-6.58,5.67-6.95.4-.05.78.26.82.68.04.41-.26.78-.68.82-3.14.29-4.31,1.77-4.31,5.45v.13c0,4.07,1.44,5.51,5.51,5.51h6.51c4.07,0,5.51-1.44,5.51-5.51v-.13c0-3.71-1.19-5.19-4.38-5.46-.41-.04-.72-.4-.68-.81.04-.41.39-.72.81-.68,3.98.34,5.75,2.49,5.75,6.96v.13c0,4.91-2.1,7.01-7.01,7.01Z"
                                />
                                <path
                                    className="cls-1"
                                    d="M16.39,13.43l-3.35,3.35c-.15.15-.34.22-.54.22s-.38-.07-.53-.22l-3.35-3.35c-.29-.29-.29-.77,0-1.06.3-.29.77-.29,1.07,0l2.06,2.07V2.25c0-.41.34-.75.75-.75s.75.34.75.75v12.19l2.08-2.07c.29-.29.76-.29,1.06,0,.29.29.29.77,0,1.06Z"
                                />
                            </g>
                        </svg>
                        <span>
                            {__("Insert", "premium-blocks-for-gutenberg")}
                        </span>
                    </button>
                </div>
            </div>
            <div className="pbg-page-content-preview">
                <iframe
                    id="pbg-template-myIframe"
                    className={
                        "pbg-template-editor-styles-wrapper pattern-shadow-wrap"
                    }
                    src={page.preview_url}
                >
                    {shaddowAssets}
                </iframe>
            </div>
        </>
    );
};

export default memo(PagePreview);
