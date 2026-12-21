/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose } from "@wordpress/compose";
import { useSelect } from "@wordpress/data";
import {
    useBlockProps,
    store as blockEditorStore,
    InnerBlocks,
    Inserter,
} from "@wordpress/block-editor";
import { Notice, Button } from "@wordpress/components";
import { Fragment, useEffect, useMemo, useRef } from "@wordpress/element";
/**
 * Internal dependencies
 */
import { Icons, addPreviewType, PBGCssLoader, useBlockId } from "@pbg/components";
import LoadStyles from "./styling";
import Inspector from "./inspector";

function Edit(props) {
    const { clientId, attributes, setAttributes, deviceType, className } =
        props;
    const {
        blockId,
        enableFitToScreen,
        enableFullScreenWidth,
        enableMenu,
        menuPosition,
        menuItems,
        enableDots,
        navDots,
        dotsHorizontalPosition,
        dotsVerticalPosition,
        dotsStyle,
        enableDotsTooltip,
        navigationEntranceAnimation,
        navigationEntranceAnimationDuration,
        enableArrows,
        arrowsIcon,
        arrowsPosition,
        hideDotsOn,
        hideMenuOn,
        hideArrowsOn,
    } = attributes;

    const blockProps = useBlockProps({
        className: clsx(blockId, className, {
            alignfull: enableFitToScreen,
            "alignfull alignfull-only":
                !enableFitToScreen && enableFullScreenWidth,
        }),
    });

    // In WP7, the block runs inside the iframe so document.querySelector returns null.
    // Fall back to window.frameElement to stay truthy and signal "FSE/iframe mode".
    const editorCanvas = document.querySelector('[name="editor-canvas"]') ||
        (window.self !== window.top ? window.frameElement : null);

    const { childBlocks } = useSelect(
        (select) => {
            const childBlocks =
                select(blockEditorStore).getBlockOrder(clientId);

            return {
                childBlocks,
            };
        },
        [clientId],
    );

    const { isSidebarOpened } = useSelect(
        (select) => {
            let isSidebarOpened = false;

            if (!editorCanvas) {
                const { getActiveGeneralSidebarName } =
                    select("core/edit-post");

                isSidebarOpened = getActiveGeneralSidebarName
                    ? getActiveGeneralSidebarName()
                    : null;
            }

            return {
                isSidebarOpened,
            };
        },
        [clientId],
    );

    const { isListViewOpened, isInserterOpened } = useSelect(
        (select) => {
            let isListViewOpened = false;
            let isInserterOpened = false;

            if (!editorCanvas) {
                const {
                    isListViewOpened: listViewOpened,
                    isInserterOpened: inserterOpened,
                } = select("core/editor");

                isListViewOpened = listViewOpened ? listViewOpened() : null;
                isInserterOpened = inserterOpened ? inserterOpened() : null;
            }

            return {
                isListViewOpened,
                isInserterOpened,
            };
        },
        [clientId],
    );

    const itemsNumber = childBlocks.length || 0;

    const blockStyles = useMemo(
        () =>
            LoadStyles(
                attributes,
                deviceType,
                isSidebarOpened,
                isListViewOpened,
                isInserterOpened,
                editorCanvas,
            ),
        [
            attributes,
            deviceType,
            isSidebarOpened,
            isListViewOpened,
            isInserterOpened,
            editorCanvas,
        ],
    );

    // Ref to track previous child blocks for reordering process.
    const prevChildBlocksRef = useRef(childBlocks);

    useBlockId(props, "premium-one-page-scroll");

    useEffect(() => {
        const newItemsNumber = itemsNumber;
        let newMenuItems = [...(menuItems || [])];
        let newNavDots = [...(navDots || [])];

        const prevBlocks = prevChildBlocksRef.current;
        const currentBlocks = childBlocks;

        // Check if this is a reordering (same blocks, different order)
        const isReordering =
            prevBlocks.length === currentBlocks.length &&
            prevBlocks.length > 0 &&
            currentBlocks.every((blockId) => prevBlocks.includes(blockId));

        if (isReordering) {
            // This is a reordering - same blocks, different order.
            const newNavDotsReordered = [];
            const newMenuItemsReordered = [];

            currentBlocks.forEach((currentBlockId, newIndex) => {
                const oldIndex = prevBlocks.indexOf(currentBlockId);
                newNavDotsReordered[newIndex] = navDots[oldIndex] || {
                    tooltip: `Section ${newIndex + 1}`,
                };
                newMenuItemsReordered[newIndex] = menuItems[oldIndex] || {
                    label: `Section ${newIndex + 1}`,
                };
            });

            newNavDots = newNavDotsReordered;
            newMenuItems = newMenuItemsReordered;
        } else {
            // Handle adding/removing/inserting blocks
            const newNavDotsUpdated = [];
            const newMenuItemsUpdated = [];

            currentBlocks.forEach((currentBlockId, newIndex) => {
                // Find if this block existed before
                const oldIndex = prevBlocks.indexOf(currentBlockId);

                if (oldIndex !== -1) {
                    // Block existed before, preserve its data if it's custom (not following "Section [number]" pattern)
                    const existingNavDot = navDots[oldIndex];
                    const existingMenuItem = menuItems[oldIndex];

                    // Check if tooltip/label follows default pattern "Section [number]"
                    const sectionNumberPattern = /^Section \d+$/;

                    newNavDotsUpdated[newIndex] = {
                        tooltip:
                            existingNavDot?.tooltip &&
                                !sectionNumberPattern.test(existingNavDot.tooltip)
                                ? existingNavDot.tooltip
                                : `Section ${newIndex + 1}`,
                    };

                    newMenuItemsUpdated[newIndex] = {
                        label:
                            existingMenuItem?.label &&
                                !sectionNumberPattern.test(existingMenuItem.label)
                                ? existingMenuItem.label
                                : `Section ${newIndex + 1}`,
                    };
                } else {
                    // New block, create default data
                    newNavDotsUpdated[newIndex] = {
                        tooltip: `Section ${newIndex + 1}`,
                    };
                    newMenuItemsUpdated[newIndex] = {
                        label: `Section ${newIndex + 1}`,
                    };
                }
            });

            newNavDots = newNavDotsUpdated;
            newMenuItems = newMenuItemsUpdated;
        }

        prevChildBlocksRef.current = [...currentBlocks];

        const hasItemsChanged = attributes.itemsNumber !== newItemsNumber;
        const hasNavDotsChanged =
            navDots?.length !== newNavDots.length ||
            newNavDots.some(
                (dot, i) => dot?.tooltip !== navDots[i]?.tooltip,
            );
        const hasMenuItemsChanged =
            menuItems?.length !== newMenuItems.length ||
            newMenuItems.some(
                (item, i) => item?.label !== menuItems[i]?.label,
            );

        if (hasItemsChanged || hasNavDotsChanged || hasMenuItemsChanged) {
            setAttributes({
                itemsNumber: newItemsNumber,
                menuItems: newMenuItems,
                navDots: newNavDots,
            });
        }
    }, [itemsNumber, childBlocks]);

    return (
        <Fragment>
            <Inspector attributes={attributes} setAttributes={setAttributes} />
            <div {...blockProps} style={{ ...props.style }}>
                <PBGCssLoader {...{ blockStyles }} />
                <Notice status="info" onRemove={() => { }} isDismissible={false}>
                    Note: Please check out the <b>"Live Preview"</b> to see how
                    One Page Scroll works on your website.
                </Notice>
                {enableDots && (
                    <div
                        className={clsx(
                            "pbg-one-page-scroll-dots",
                            dotsHorizontalPosition,
                            dotsVerticalPosition,
                            dotsStyle,
                            {
                                "dots-hidden-desktop": hideDotsOn.Desktop,
                                "dots-hidden-tablet": hideDotsOn.Tablet,
                                "dots-hidden-mobile": hideDotsOn.Mobile,
                            },
                        )}
                    >
                        <ul
                            className={`pbg-one-page-scroll-dots-list ${navigationEntranceAnimation} animated-${navigationEntranceAnimationDuration}`}
                        >
                            {enableDots &&
                                Array(itemsNumber)
                                    .fill()
                                    .map((__, index) => (
                                        <li
                                            key={index}
                                            className="pbg-one-page-scroll-dot"
                                            onMouseEnter={(e) => {
                                                if (enableDotsTooltip) {
                                                    const tooltip = e.target
                                                        .closest(
                                                            ".pbg-one-page-scroll-dot",
                                                        )
                                                        .querySelector(
                                                            ".pbg-one-page-scroll-dot__tooltip",
                                                        );
                                                    if (tooltip) {
                                                        tooltip.style.display =
                                                            "block";
                                                        tooltip.style.opacity =
                                                            "1";
                                                        tooltip.style.visibility =
                                                            "visible";
                                                    }
                                                }
                                            }}
                                            onMouseLeave={(e) => {
                                                if (enableDotsTooltip) {
                                                    const tooltip = e.target
                                                        .closest(
                                                            ".pbg-one-page-scroll-dot",
                                                        )
                                                        .querySelector(
                                                            ".pbg-one-page-scroll-dot__tooltip",
                                                        );
                                                    if (tooltip) {
                                                        tooltip.style.display =
                                                            "none";
                                                        tooltip.style.visibility =
                                                            "hidden";
                                                    }
                                                }
                                            }}
                                        >
                                            <div className="pbg-one-page-scroll-dot__inner">
                                                <span></span>
                                            </div>
                                            {enableDotsTooltip &&
                                                navDots[index]?.tooltip && (
                                                    <div
                                                        className="pbg-one-page-scroll-dot__tooltip"
                                                        style={{
                                                            display: "none",
                                                        }}
                                                    >
                                                        {navDots[index].tooltip}
                                                    </div>
                                                )}
                                        </li>
                                    ))}
                        </ul>
                    </div>
                )}
                {enableMenu && (
                    <ul
                        className={clsx(
                            `pbg-one-page-scroll-menu-list ${menuPosition}`,
                            {
                                "menu-hidden-desktop": hideMenuOn.Desktop,
                                "menu-hidden-tablet": hideMenuOn.Tablet,
                                "menu-hidden-mobile": hideMenuOn.Mobile,
                            },
                        )}
                    >
                        {menuItems?.map((item, index) => (
                            <li
                                key={index}
                                className="pbg-one-page-scroll-menu-item"
                            >
                                {item.label}
                            </li>
                        ))}
                    </ul>
                )}
                {enableArrows && (
                    <div
                        className={clsx(
                            `pbg-one-page-scroll-arrows ${arrowsPosition}`,
                            {
                                "arrows-hidden-desktop": hideArrowsOn.Desktop,
                                "arrows-hidden-tablet": hideArrowsOn.Tablet,
                                "arrows-hidden-mobile": hideArrowsOn.Mobile,
                            },
                        )}
                    >
                        <span className="arrow-top">{Icons[arrowsIcon]}</span>
                        <span className="arrow-bottom">
                            {Icons[arrowsIcon.replace("Top", "Bottom")]}
                        </span>
                    </div>
                )}
                <InnerBlocks
                    className="pbg-one-page-scroll__inner"
                    templateLock={false}
                    template={[
                        ["premium/one-page-scroll-item", {}],
                        ["premium/one-page-scroll-item", {}],
                        ["premium/one-page-scroll-item", {}],
                    ]}
                    allowedBlocks={["premium/one-page-scroll-item"]}
                    renderAppender={() => {
                        return (
                            <Inserter
                                rootClientId={clientId}
                                renderToggle={({ onToggle, disabled }) => (
                                    <Button
                                        onClick={onToggle}
                                        disabled={disabled}
                                        variant="primary"
                                        text={__(
                                            "Add One Page Scroll Item",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        icon="plus"
                                    />
                                )}
                                isAppender
                            />
                        );
                    }}
                />
            </div>
        </Fragment>
    );
}
export default compose(addPreviewType)(Edit);
