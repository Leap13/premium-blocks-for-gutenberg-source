/**
 * WordPress dependencies
 */
import { useState } from "@wordpress/element";
import { addFilter, applyFilters } from "@wordpress/hooks";
import { __, sprintf, _n } from "@wordpress/i18n";
import { createHigherOrderComponent } from "@wordpress/compose";
import { useCopyToClipboard } from "@wordpress/compose";
import {
    ToolbarGroup,
    ToolbarButton,
    Popover,
    MenuItem,
} from "@wordpress/components";
import { select, dispatch, useDispatch } from "@wordpress/data";
import {
    store as blockEditorStore,
    BlockControls,
} from "@wordpress/block-editor";
import { store as noticesStore } from "@wordpress/notices";
import { serialize, parse } from "@wordpress/blocks";
import { allowedToPasteAttributes } from "./premium-blocks-style-attributes";

const CopyMenuItem = (props) => {
    const { label, onCopy, multiSelectedBlock, selectedBlock } = props;
    const blocks = multiSelectedBlock.length
        ? multiSelectedBlock
        : [selectedBlock];
    const ref = useCopyToClipboard(() => serialize(blocks), onCopy);

    return <MenuItem ref={ref}>{label}</MenuItem>;
};

const CopyPasteMeunItems = (props) => {
    const { selectedBlock, multiSelectedBlock } = props;
    const blocks = multiSelectedBlock.length
        ? multiSelectedBlock
        : [selectedBlock];
    const [showPopup, setShowPopup] = useState(false);
    const { createSuccessNotice, createErrorNotice } =
        useDispatch(noticesStore);

    const handlePaste = async () => {
        let blocks;
        try {
            // `http:` sites won't have the clipboard property on navigator.
            // (with the exception of localhost.)
            if (!window.navigator.clipboard) {
                createErrorNotice(
                    __(
                        "Unable to paste styles. This feature is only available on secure (https) sites in supporting browsers.",
                        "premium-blocks-for-gutenberg"
                    ),
                    { type: "snackbar" }
                );
                return;
            }

            blocks = await window.navigator.clipboard.readText();
        } catch (error) {
            // Possibly the permission is denied.
            createErrorNotice(
                __(
                    "Unable to paste styles. Please allow browser clipboard permissions before continuing.",
                    "premium-blocks-for-gutenberg"
                ),
                {
                    type: "snackbar",
                }
            );
            return;
        }

        const toCopyBlocks = multiSelectedBlock.length
            ? multiSelectedBlock
            : [selectedBlock];
        const copiedBlocks = parse(blocks);

        if (copiedBlocks.length === 0) {
            createErrorNotice(
                __(
                    "Unable to paste styles. The copied content is invalid.",
                    "premium-blocks-for-gutenberg"
                ),
                { type: "snackbar" }
            );
            return;
        }

        pasteBlocksAttributes(toCopyBlocks, copiedBlocks);
        createSuccessNotice(
            sprintf(
                /* translators: %d: number of blocks. */
                _n(
                    "Styles pasted to %d block.",
                    "Styles pasted to %d blocks.",
                    toCopyBlocks.length,
                    "premium-blocks-for-gutenberg"
                ),
                toCopyBlocks.length
            ),
            { type: "snackbar" }
        );
    };

    const pasteBlocksAttributes = (toCopyBlocks, copiedBlocks) => {
        toCopyBlocks.map((block, index) => {
            const copiedBlock = copiedBlocks[index];
            const { attributes, name } = copiedBlock;
            const { clientId } = block;
            if (name !== block.name) return;
            const attributesToPaste = Object.keys(
                copiedBlock.attributes
            ).reduce((acc, key) => {
                const check = allowedToPasteAttributes[block.name]?.[key];
                if (check) {
                    acc[key] = copiedBlock.attributes[key];
                }
                return acc;
            }, {});
            if (attributes) {
                dispatch(blockEditorStore).updateBlockAttributes(
                    clientId,
                    attributesToPaste
                );
            }

            if (copiedBlock.innerBlocks.length) {
                pasteBlocksAttributes(
                    block.innerBlocks,
                    copiedBlock.innerBlocks
                );
            }
        });
    };

    return (
        <BlockControls group="parent">
            <ToolbarGroup className="pbg-copy-paste-styles">
                <ToolbarButton
                    icon={
                        <svg
                            id="Premium_Blocks_copy_paste"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M10.5502 3C6.69782 3.00694 4.6805 3.10152 3.39128 4.39073C2 5.78202 2 8.02125 2 12.4997C2 16.9782 2 19.2174 3.39128 20.6087C4.78257 22 7.0218 22 11.5003 22C15.9787 22 18.218 22 19.6093 20.6087C20.8985 19.3195 20.9931 17.3022 21 13.4498"
                                stroke="#181818"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M11.0556 13C10.3322 3.86635 16.8023 1.27554 21.9805 2.16439C22.1896 5.19136 20.7085 6.32482 17.8879 6.84825C18.4326 7.41736 19.395 8.13354 19.2912 9.02879C19.2173 9.66586 18.7846 9.97843 17.9194 10.6036C16.0231 11.9736 13.8264 12.8375 11.0556 13Z"
                                stroke="#181818"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M9 17C11 11.5 12.9604 9.63636 15 8"
                                stroke="#181818"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    }
                    label={__(
                        "Premium Copy/Paste",
                        "premium-blocks-for-gutenberg"
                    )}
                    onClick={() => {
                        setShowPopup(!showPopup);
                    }}
                />
                <div className="premium-toolbar-group-pb-badge">
                    <svg
                        width="12"
                        height="9"
                        viewBox="0 0 12 9"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M11.3323 4.62209C11.2619 5.86559 10.3469 6.80018 9.252 7.1091C8.52075 7.31635 7.7113 7.24205 7.01916 6.79236C6.89403 6.71415 6.47171 6.3192 6.14714 5.97509L5.98291 5.79912L5.6036 5.39244L5.25948 5.02486L5.24384 5.00922L3.6484 3.24172C3.17524 2.92107 2.65125 2.89369 2.20546 3.06184C1.47031 3.33557 0.946316 4.14502 1.21222 5.04441C1.37255 5.58405 1.75577 5.92816 2.20546 6.08458C3.06966 6.38177 4.18021 5.99464 4.4383 4.9662C4.5126 5.0014 5.16563 5.76783 5.19692 5.84995C5.26339 6.04156 4.73158 6.58511 4.56343 6.72588C3.89475 7.28116 3.0462 7.46886 2.20546 7.29289C2.14681 7.28116 2.08424 7.26552 2.02558 7.24987C1.72839 7.17167 1.44294 6.94486 1.13401 6.91749V8.99H0V4.11765C0 4.0629 0.109491 3.71488 0.140774 3.62885C0.445785 2.72164 1.2787 2.04514 2.20546 1.83398C2.87805 1.67365 3.60147 1.76359 4.19977 2.18591C4.33663 2.27976 4.87235 2.82722 5.24384 3.25345L5.32205 3.34339L6.00246 4.10983L6.14714 4.27015C6.73761 4.94274 7.36719 5.79912 8.22356 5.9047C8.61069 5.95162 8.95872 5.89688 9.252 5.76783C10.3195 5.32205 10.6715 3.9495 9.50226 3.11659C9.42014 3.05793 9.33803 3.00709 9.252 2.96799C8.19619 2.44791 6.97615 3.19479 6.85883 4.3992L5.72873 3.05011V0H6.86274V2.13508C7.19513 2.0686 7.47277 1.8066 7.79342 1.71275C8.29395 1.56807 8.79057 1.58371 9.252 1.72057C10.472 2.07642 11.4105 3.27691 11.3323 4.62209Z"
                            fill="#686363"
                        />
                    </svg>
                </div>
            </ToolbarGroup>
            {showPopup && (
                <Popover
                    position="bottom center"
                    className="pbg-copy-paste-styles-popover"
                    focusOnMount="container"
                    onFocusOutside={() => {
                        setShowPopup(false);
                    }}
                >
                    <CopyMenuItem
                        label={__(
                            "Copy Styles",
                            "premium-blocks-for-gutenberg"
                        )}
                        onCopy={() => {
                            setShowPopup(false);
                            createSuccessNotice(
                                sprintf(
                                    // Translators: %d: Number of blocks being copied.
                                    _n(
                                        "Copied %d block style to clipboard.",
                                        "Copied %d blocks styles to clipboard.",
                                        blocks.length,
                                        "premium-blocks-for-gutenberg"
                                    ),
                                    blocks.length
                                ),
                                { type: "snackbar" }
                            );
                        }}
                        multiSelectedBlock={multiSelectedBlock}
                        selectedBlock={selectedBlock}
                    />
                    <MenuItem
                        icon={"paste"}
                        onClick={() => {
                            setShowPopup(false);
                            handlePaste();
                        }}
                    >
                        {__("Paste Styles", "premium-blocks-for-gutenberg")}
                    </MenuItem>
                </Popover>
            )}
        </BlockControls>
    );
};

const AddPremiumBlocksCopyPasteStyle = createHigherOrderComponent(
    (BlockEdit) => {
        return (props) => {
            const { name } = props;
            const { getSelectedBlock, getMultiSelectedBlocks } =
                select("core/block-editor");
            const selectedBlock = getSelectedBlock();
            const multiSelectedBlock = getMultiSelectedBlocks();
            const isPremiumBlock = name.includes("premium/");
            if (!isPremiumBlock) {
                return <BlockEdit {...props} />;
            }
            return (
                <>
                    <BlockEdit {...props} />
                    <CopyPasteMeunItems
                        {...props}
                        selectedBlock={selectedBlock}
                        multiSelectedBlock={multiSelectedBlock}
                    />
                </>
            );
        };
    },
    "AddPremiumBlocksCopyPasteStyle"
);

addFilter(
    "editor.BlockEdit",
    "premium-blocks/copy-paste-style",
    AddPremiumBlocksCopyPasteStyle
);
