/**
 * External dependencies
 */
import clsx from "clsx";
import { Player } from "@lottiefiles/react-lottie-player";
/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useSelect, useDispatch } from "@wordpress/data";
import {
    useBlockProps,
    store as blockEditorStore,
    InnerBlocks,
    RichText,
    BlockControls,
} from "@wordpress/block-editor";
import { ToolbarGroup, ToolbarButton } from "@wordpress/components";
import { compose } from "@wordpress/compose";
import { createBlock } from "@wordpress/blocks";
import {
    Fragment,
    useEffect,
    useRef,
    createRef,
    useMemo,
} from "@wordpress/element";
/**
 * Internal dependencies
 */
import {
    GenIcon,
    FaIco,
    Ico,
    BlockContent,
    addPreviewType,
    PBGCssLoader,
    Icons,
    useBlockId,
} from "@pbg/components";
import {
    renderSVGIcon,
    getPaddingCss,
    getMarginCss,
    filterEmptyAttributes,
} from "@pbg/helpers";
import Inspector from "./inspector";
import loadStyles from "./styling";

function Edit(props) {
    const { attributes, setAttributes, clientId, deviceType, className } =
        props;

    const {
        blockId,
        tabActive,
        tabActiveFront,
        showIcon,
        showSubtitle,
        showTitle,
        iconPosition,
        titleTabs,
        tabCount,
        tabsTypes,
        tabsLayout,
        tabStyle,
        stretchTabs,
        containerMargin,
        containerPadding,
    } = attributes;

    const lottieplayers = useRef([]);

    const { getBlockOrder, getBlock } = useSelect((select) => {
        const { getBlockOrder, getBlock } = select(blockEditorStore);

        return {
            getBlockOrder,
            getBlock,
        };
    }, []);

    const {
        updateBlockAttributes,
        insertBlock,
        replaceInnerBlocks,
        selectBlock,
    } = useDispatch(blockEditorStore);

    const childBlocks = getBlockOrder(clientId);

    const blockProps = useBlockProps({
        className: clsx(
            blockId,
            `premium-blocks-tabs 
             premium-tabs-icon-${iconPosition}
              premium-tabs-style-${tabStyle}`,
            `premium-tabs-${tabsTypes}    
            `,
            className
        ),
    });

    const template = Array.from({ length: tabCount }, (_, n) => [
        "premium/tab-item",
        { tabId: n + 1 },
    ]);

    // We are excluding tabActive from the attributes and memoize it to avoid unnecessary re-renders for Inspector and style when active tab changes
    const memoizedAttributes = useMemo(() => {
        const { tabActive, ...otherAttributes } = attributes;
        return otherAttributes;
    }, [
        JSON.stringify(
            Object.fromEntries(
                Object.entries(attributes).filter(
                    ([key]) => key !== "tabActive"
                )
            )
        ),
    ]);

    const blockStyles = useMemo(
        () => loadStyles(memoizedAttributes, deviceType),
        [memoizedAttributes, deviceType]
    );

    const saveArrayUpdate = (value, index) => {
        const newItems = [...titleTabs];
        newItems[index] = { ...newItems[index], ...value };

        setAttributes({
            titleTabs: filterEmptyAttributes(newItems),
        });
    };

    const updateTabItemsOrder = () => {
        const tabsBlock = getBlock(clientId);
        tabsBlock.innerBlocks.forEach((innerBlock, index) => {
            updateBlockAttributes(innerBlock.clientId, {
                tabId: index + 1,
            });
        });
    };

    const addTab = () => {
        // Create a new tab block
        const newTabCount = tabCount + 1;
        const tabItemBlock = createBlock("premium/tab-item", {
            tabId: newTabCount,
        });

        // Insert the new tab block at the end of the current inner blocks
        const tabsBlock = getBlock(clientId);
        insertBlock(tabItemBlock, tabsBlock.innerBlocks.length, clientId);

        // Update the titleTabs array to include the new tab's title
        const newTabs = [...titleTabs];
        newTabs.push({
            text: __(`Tab ${newTabCount}`, "premium-blocks-for-gutenberg"),
            icon: {
                iconTypeSelect: "icon",
                selectedIcon: "dashicons admin-site",
            },
            desc: __(
                `Tab ${newTabCount} Description`,
                "premium-blocks-for-gutenberg"
            ),
            iconSize: {
                Desktop: "22",
                unit: {
                    Desktop: "px",
                },
            },
        });

        setAttributes({
            titleTabs: filterEmptyAttributes(newTabs),
            tabCount: newTabCount,
            tabActive: newTabCount - 1,
        });
    };

    const onMove = (oldIndex, newIndex) => {
        if (newIndex < 0 || newIndex >= tabCount) {
            return; // Prevent out-of-bound moves
        }

        let newActiveTab = tabActive;
        // Ensure the correct tab is marked as active after moving
        if (tabActive === oldIndex) {
            // If the active tab was the one moved, update to the new index
            newActiveTab = newIndex;
        } else if (tabActive === newIndex) {
            // If the new tab was already active, reset it to the old index
            newActiveTab == oldIndex;
        }

        const tabsBlock = getBlock(clientId);

        // Update the titleTabs order
        const newTitleTabs = [...titleTabs];
        const [movedTitle] = newTitleTabs.splice(oldIndex, 1);
        newTitleTabs.splice(newIndex, 0, movedTitle);

        // Move the corresponding content block
        const newInnerBlocks = [...tabsBlock.innerBlocks];
        const [movedBlock] = newInnerBlocks.splice(oldIndex, 1);
        newInnerBlocks.splice(newIndex, 0, movedBlock);

        setAttributes({
            titleTabs: filterEmptyAttributes(newTitleTabs),
            tabActive: newActiveTab,
        });
        // Replace inner blocks to reflect the new order
        replaceInnerBlocks(clientId, newInnerBlocks);

        updateTabItemsOrder();
    };

    const removeTabItem = () => {
        const curTab = tabActive;

        const newCount = tabCount - 1;

        const newActiveTab = curTab >= newCount ? newCount - 1 : curTab;

        // Remove the tab from titleTabs array
        const newTitleTabs = titleTabs.filter((_, index) => index !== curTab);

        // Get the current block and remove the corresponding content block
        const tabsBlock = getBlock(clientId);
        if (tabsBlock?.innerBlocks) {
            // Remove the corresponding content block for the selected tab
            const newInnerBlocks = tabsBlock.innerBlocks.filter(
                (_, index) => index !== curTab
            );
            replaceInnerBlocks(clientId, newInnerBlocks);
        }

        // Update the attributes to reflect the removal of the tab title and count
        setAttributes({
            titleTabs: filterEmptyAttributes(newTitleTabs),
            tabCount: newCount,
            tabActive: newActiveTab,
        });

        updateTabItemsOrder();
    };

    useBlockId(props, "premium-blocks-tabs");

    useEffect(() => {
        if (tabActive === undefined || tabActive === "") {
            setAttributes({ tabActive: tabActiveFront });
        }
    }, []);

    useEffect(() => {
        lottieplayers.current = titleTabs.map(() => createRef(null));
    }, [titleTabs.length]);

    useEffect(() => {
        titleTabs.map((tab, index) => {
            if (lottieplayers.current[index]?.current) {
                lottieplayers.current[index].current.setPlayerDirection(
                    tab.icon?.reversedir ? -1 : 1
                );
                lottieplayers.current[index].current.setLoop(tab.icon?.loop);

                if (tab.icon?.loop) {
                    lottieplayers.current[index].current.play();
                }
            }
        });
    }, [titleTabs, lottieplayers.current]);

    return (
        <Fragment>
            <BlockControls>
                <ToolbarGroup>
                    <ToolbarButton
                        icon="plus-alt2"
                        label={__("Add Tab", "premium-blocks-for-gutenberg")}
                        onClick={() => addTab()}
                    />
                    {tabCount > 1 && (
                        <ToolbarButton
                            icon="minus"
                            label={__(
                                "Remove Tab",
                                "premium-blocks-for-gutenberg"
                            )}
                            onClick={() => removeTabItem()}
                        />
                    )}
                    {tabActive > 0 && (
                        <ToolbarButton
                            icon="arrow-left"
                            label={__(
                                "Move Left",
                                "premium-blocks-for-gutenberg"
                            )}
                            onClick={() => onMove(tabActive, tabActive - 1)}
                        />
                    )}
                    {tabCount !== tabActive + 1 && (
                        <ToolbarButton
                            icon="arrow-right"
                            label={__(
                                "Move Right",
                                "premium-blocks-for-gutenberg"
                            )}
                            onClick={() => onMove(tabActive, tabActive + 1)}
                        />
                    )}
                    <div className="premium-toolbar-group-pb-badge">
                        {Icons.pbBadge}
                    </div>
                </ToolbarGroup>
            </BlockControls>
            <Inspector
                attributes={memoizedAttributes}
                setAttributes={setAttributes}
            />
            <div
                {...blockProps}
                style={{
                    ...props.style,
                    ...getPaddingCss(containerPadding, deviceType),
                    ...getMarginCss(containerMargin, deviceType),
                }}
            >
                <PBGCssLoader {...{ blockStyles }} />
                <BlockContent blockProps={props}>
                    <div className={`premium-tabs-nav ${tabsTypes}`}>
                        <ul
                            className={` premium-tabs-nav-list premium-tabs-${tabsTypes}`}
                            style={{
                                flexWrap: tabsLayout,
                            }}
                        >
                            {titleTabs.map((_, index) => (
                                <Fragment key={index}>
                                    <li
                                        key={index}
                                        className={`premium-tabs-nav-list-item ${tabActive === index
                                                ? "active"
                                                : "inactive"
                                            } ${stretchTabs &&
                                                tabsTypes === "horizontal"
                                                ? " premium-stretch-tab-item"
                                                : ""
                                            }`}
                                        onClick={() => {
                                            setAttributes({ tabActive: index });
                                            // Select the parent Tabs block so its inspector opens
                                            selectBlock(clientId);
                                        }}
                                        id={`premium-tabs__tab${index}`}
                                    >
                                        <a
                                            className="premium-tab-link"
                                            style={{
                                                flexDirection: iconPosition,
                                            }}
                                            role="button"
                                            tabIndex={index}
                                        >
                                            {showIcon && (
                                                <Fragment>
                                                    {titleTabs[index]?.icon
                                                        ?.iconTypeSelect ===
                                                        "icon" && (
                                                            <GenIcon
                                                                className={`premium-icon premium-icon-type ${titleTabs[index]?.icon?.selectedIcon}`}
                                                                name={
                                                                    titleTabs[index]
                                                                        ?.icon
                                                                        ?.selectedIcon
                                                                }
                                                                icon={
                                                                    "fa" ===
                                                                        titleTabs[
                                                                            index
                                                                        ]?.icon?.selectedIcon.substring(
                                                                            0,
                                                                            2
                                                                        )
                                                                        ? FaIco[
                                                                        titleTabs[
                                                                            index
                                                                        ]
                                                                            ?.icon
                                                                            ?.selectedIcon
                                                                        ]
                                                                        : Ico[
                                                                        titleTabs[
                                                                            index
                                                                        ]
                                                                            ?.icon
                                                                            ?.selectedIcon
                                                                        ]
                                                                }
                                                            />
                                                        )}
                                                    {titleTabs[index]?.icon
                                                        ?.iconTypeSelect ==
                                                        "img" &&
                                                        titleTabs[index]?.icon
                                                            ?.imageURL && (
                                                            <img
                                                                src={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.imageURL
                                                                }
                                                                className={`wp-image-${titleTabs[index]?.icon?.imageID}`}
                                                                alt={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon?.alt
                                                                }
                                                                width={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.imgTagWidth
                                                                }
                                                                height={
                                                                    titleTabs[
                                                                        index
                                                                    ]?.icon
                                                                        ?.imgTagHeight
                                                                }
                                                                loading="lazy"
                                                            />
                                                        )}
                                                    {titleTabs[index]?.icon
                                                        ?.iconTypeSelect ===
                                                        "svg" && (
                                                            <div
                                                                id={`premium-tabs-svg-premium-tabs__tab${index}`}
                                                                className="premium-tabs-svg-class"
                                                                data-src={
                                                                    titleTabs[index]
                                                                        ?.icon
                                                                        ?.svgUrl
                                                                }
                                                            >
                                                                {renderSVGIcon(
                                                                    titleTabs[index]
                                                                        ?.icon
                                                                        ?.svgUrl
                                                                )}
                                                            </div>
                                                        )}
                                                    {titleTabs[index]?.icon
                                                        ?.lottieURl &&
                                                        "lottie" ===
                                                        titleTabs[index]
                                                            ?.icon
                                                            ?.iconTypeSelect && (
                                                            <span className="premium-icon premium-lottie-animation">
                                                                <Player
                                                                    ref={
                                                                        lottieplayers
                                                                            .current[
                                                                        index
                                                                        ]
                                                                    }
                                                                    src={
                                                                        titleTabs[
                                                                            index
                                                                        ]?.icon
                                                                            ?.lottieURl
                                                                    }
                                                                    loop={
                                                                        titleTabs[
                                                                            index
                                                                        ]?.icon
                                                                            ?.loop
                                                                    }
                                                                    autoplay={
                                                                        true
                                                                    }
                                                                />
                                                            </span>
                                                        )}
                                                </Fragment>
                                            )}
                                            <div className="premium-tab-title-container">
                                                {showTitle && (
                                                    <RichText
                                                        className={`premium-tab-title`}
                                                        tagName={"p"}
                                                        placeholder={__(
                                                            "Title",
                                                            "premium-blocks-for-gutenberg"
                                                        )}
                                                        value={
                                                            titleTabs[index] &&
                                                                titleTabs[index]
                                                                    .text
                                                                ? titleTabs[
                                                                    index
                                                                ].text
                                                                : ""
                                                        }
                                                        onChange={(value) => {
                                                            saveArrayUpdate(
                                                                { text: value },
                                                                index
                                                            );
                                                        }}
                                                    />
                                                )}

                                                {showSubtitle && (
                                                    <RichText
                                                        className={`premium-tab-desc`}
                                                        tagName={"p"}
                                                        placeholder={__(
                                                            "Tab Description",
                                                            "premium-blocks-for-gutenberg"
                                                        )}
                                                        value={
                                                            titleTabs[index] &&
                                                                titleTabs[index]
                                                                    .desc
                                                                ? titleTabs[
                                                                    index
                                                                ].desc
                                                                : ""
                                                        }
                                                        onChange={(value) => {
                                                            saveArrayUpdate(
                                                                { desc: value },
                                                                index
                                                            );
                                                        }}
                                                    />
                                                )}
                                            </div>
                                        </a>
                                        <div className={"active-line"}></div>
                                    </li>
                                </Fragment>
                            ))}
                        </ul>
                    </div>
                    <div
                        className={`premium-content-wrap premium-tabs-${tabsTypes}`}
                    >
                        <InnerBlocks
                            template={template}
                            templateLock={"all"}
                            allowedBlocks={["premium/tab-item"]}
                            renderAppender={false}
                        />
                    </div>
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
