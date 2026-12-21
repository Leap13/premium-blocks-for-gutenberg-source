/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { InspectorControls } from "@wordpress/block-editor";
import {
    Fragment,
    useEffect,
    useState,
    memo,
    useRef,
} from "@wordpress/element";
/**
 * Internal dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    InsideTabs,
    InsideTab,
    renderCustomIcon,
    AdvancedPanel,
    PBGRadioControl,
    PBGResponsiveRadioControl,
    PBGSelectControl,
    PBGRangeControl,
    PBGResponsiveRangeControl,
    PBGBackgroundControl,
    PBGShadowControl,
    PBGBorderControl,
    PBGSpacingControl,
    PBGFiltersControl,
    PBGShapeControl,
    PBGToggleControl,
    PBGAdvancedSelectControl,
    PBGTextControl,
} from "@pbg/components";
import { handleResponsiveSingleValue } from "@pbg/helpers";
import { components } from "react-select";
import {
    resetBlocksHeight,
    resetHeight,
    processMultipleElementGroups,
    resetMultipleElementGroups,
    checkSelector,
    getBlockClassName,
} from "./utils";
import metadata from "../../../blocks-config/container/block.json";

const BLEND = [
    {
        label: "Normal",
        value: "normal",
    },
    {
        label: "Multiply",
        value: "multiply",
    },
    {
        label: "Screen",
        value: "screen",
    },
    {
        label: "Overlay",
        value: "overlay",
    },
    {
        label: "Darken",
        value: "darken",
    },
    {
        label: "Lighten",
        value: "lighten",
    },
    {
        label: "Color Dodge",
        value: "color-dodge",
    },
    {
        label: "Saturation",
        value: "saturation",
    },
    {
        label: "Color",
        value: "color",
    },
    {
        label: "Luminosity",
        value: "luminosity",
    },
];

const DEVICES_OPTIONS = [
    {
        value: "desktop",
        label: __("Desktop", "premium-blocks-for-gutenberg"),
    },
    {
        value: "tablet",
        label: __("Tablet", "premium-blocks-for-gutenberg"),
    },
    {
        value: "mobile",
        label: __("Mobile", "premium-blocks-for-gutenberg"),
    },
];

function Inspector({
    attributes,
    setAttributes,
    clientId,
    containerRef,
    deviceType,
    getBlock,
    innerBlocks,
}) {
    const {
        align,
        padding,
        margin,
        direction,
        alignItems,
        justifyItems,
        wrapItems,
        alignContent,
        shapeTop,
        shapeBottom,
        minHeight,
        colWidth,
        border,
        borderHover,
        innerWidthType,
        innerWidth,
        columnGutter,
        rowGutter,
        backgroundOverlay,
        backgroundOverlayHover,
        overlayOpacity,
        overlayFilter,
        hoverOverlayOpacity,
        hoverOverlayFilter,
        backgroundOptions,
        boxShadow,
        boxShadowHover,
        isBlockRootParent,
        rootMarginTop,
        rootMarginBottom,
        containerTag,
        overflow,
        blend,
        transition,
        equalHeight,
        equalHeightBlocks,
        customSelectors,
        equalHeightDevices,
        childsWidth,
    } = attributes;

    const [uniqueInnerBlocks, setUniqueInnerBlocks] = useState([]);
    const [selectorValue, setSelectorValue] = useState(
        customSelectors.join(", "),
    );
    const selectorTimeoutRef = useRef(null);

    const enableEqualHeight =
        PremiumBlocksSettings.globalFeatures["premium-equal-height"];

    let currentDirection = handleResponsiveSingleValue(
        deviceType,
        direction,
    ).split("-")?.[0];

    const currentOffset = "row" === currentDirection ? "column" : "row";

    const innerBlocksOptions = uniqueInnerBlocks.length
        ? uniqueInnerBlocks.map((block) => ({
              value: block.name,
              label: block.name.replace("/", " "),
          }))
        : [];

    const handleSelectorChange = (value) => {
        clearTimeout(selectorTimeoutRef.current);
        setSelectorValue(value);

        if (customSelectors?.length && containerRef?.current) {
            customSelectors.forEach((selector) => {
                if (checkSelector(selector)) {
                    const elements =
                        containerRef.current.querySelectorAll(selector);
                    if (elements.length > 0) {
                        resetHeight(elements);
                    }
                }
            });
        }

        const cssSelectors = value
            .split(", ")
            .filter((selector) => checkSelector(selector));

        selectorTimeoutRef.current = setTimeout(() => {
            setAttributes({
                customSelectors: cssSelectors,
            });
        }, 500);
    };

    const MultiValue = (props) => {
        const { innerProps } = props;
        const newInnerProps = {
            ...innerProps,
            onClick: (data) => {
                innerProps.onClick(data);
                const blockBeingRemoved = props.data.value;
                resetBlocksHeight(blockBeingRemoved, containerRef.current);

                const blockClass = getBlockClassName(blockBeingRemoved);

                const blockElements =
                    containerRef.current?.querySelectorAll(`.${blockClass}`) ||
                    [];

                // Filter out customSelectors that have elements nested within the removed block
                const updatedCustomSelectors = customSelectors.filter(
                    (selector) => {
                        try {
                            // Get all elements that match this custom selector
                            const selectorElements =
                                containerRef.current?.querySelectorAll(
                                    selector,
                                ) || [];

                            // Check if any of these elements are contained within any of the block elements
                            for (const selectorElement of selectorElements) {
                                for (const blockElement of blockElements) {
                                    if (
                                        blockElement.contains(selectorElement)
                                    ) {
                                        // Reset height for all elements with this selector before removing it
                                        resetHeight(selectorElements);
                                        return false; // Remove this selector as it's nested within the block
                                    }
                                }
                            }
                            return true; // Keep this selector as it's not nested within the block
                        } catch (e) {
                            // If selector is invalid, keep it (don't remove due to error)
                            return true;
                        }
                    },
                );

                if (updatedCustomSelectors.length !== customSelectors.length) {
                    setAttributes({
                        customSelectors: updatedCustomSelectors,
                    });
                }
            },
        };
        return (
            <components.MultiValueRemove
                {...props}
                innerProps={newInnerProps}
            />
        );
    };

    const ClearIndicator = (props) => {
        const { innerProps } = props;
        const newInnerProps = {
            ...innerProps,
            onMouseDown: (e) => {
                // Reset all block heights when clearing all selections
                if (equalHeightBlocks?.length) {
                    equalHeightBlocks.forEach((block) => {
                        resetBlocksHeight(block, containerRef.current);
                    });
                }

                // Reset all custom selector heights
                if (customSelectors?.length) {
                    customSelectors.forEach((selector) => {
                        try {
                            const elements =
                                containerRef.current?.querySelectorAll(
                                    selector,
                                ) || [];
                            resetHeight(elements);
                        } catch (e) {
                            // Invalid selector, skip
                        }
                    });
                }

                // Call the original onMouseDown handler
                if (innerProps.onMouseDown) {
                    innerProps.onMouseDown(e);
                }
            },
        };
        return (
            <components.ClearIndicator {...props} innerProps={newInnerProps} />
        );
    };

    useEffect(() => {
        const startingBlock = getBlock(clientId);
        if (!startingBlock) {
            setUniqueInnerBlocks([]);
            return;
        }

        const collected = [];
        const uniqueBlockNames = new Set();

        const addInnerBlocks = (block) => {
            const blockInnerBlocks = block?.innerBlocks;
            if (!blockInnerBlocks?.length) {
                return;
            }

            for (const innerBlock of blockInnerBlocks) {
                // Skip premium/container blocks but process their children
                if (innerBlock.name === "premium/container") {
                    addInnerBlocks(innerBlock);
                    continue;
                }

                // Add unique blocks only
                if (!uniqueBlockNames.has(innerBlock.name)) {
                    uniqueBlockNames.add(innerBlock.name);
                    collected.push(innerBlock);
                }

                // Process children
                addInnerBlocks(innerBlock);
            }
        };

        addInnerBlocks(startingBlock);
        setUniqueInnerBlocks(collected);
    }, [innerBlocks, clientId]);

    useEffect(() => {
        if (!containerRef.current) {
            return;
        }

        const shouldApplyEqualHeight =
            enableEqualHeight &&
            equalHeight &&
            equalHeightDevices.includes(deviceType.toLowerCase());

        let resizeObserver = null;
        let rafId = null;

        /**
         * Collect all element groups for blocks
         */
        const collectBlockElements = (blocks) => {
            if (!blocks?.length) return [];

            const elementGroups = [];

            blocks.forEach((block) => {
                const blockClass = getBlockClassName(block);
                const elements = containerRef.current?.querySelectorAll(
                    `.${blockClass}`,
                );

                if (elements && elements.length > 0) {
                    elementGroups.push(Array.from(elements));
                }
            });

            return elementGroups;
        };

        /**
         * Collect all element groups for custom selectors
         */
        const collectSelectorElements = (selectors) => {
            if (!selectors?.length || !containerRef?.current) return [];

            const elementGroups = [];

            selectors.forEach((selector) => {
                if (checkSelector(selector)) {
                    const elements =
                        containerRef.current.querySelectorAll(selector);

                    if (elements && elements.length > 0) {
                        elementGroups.push(Array.from(elements));
                    }
                }
            });

            return elementGroups;
        };

        /**
         * Apply equal heights to all collected element groups
         */
        const applyEqualHeights = () => {
            const blockElementGroups = collectBlockElements(equalHeightBlocks);
            const selectorElementGroups =
                collectSelectorElements(customSelectors);
            const allElementGroups = [
                ...blockElementGroups,
                ...selectorElementGroups,
            ];

            if (allElementGroups.length > 0) {
                // Reset all heights first
                resetMultipleElementGroups(allElementGroups);

                // Apply equal heights if enabled
                if (shouldApplyEqualHeight) {
                    // Use RAF to ensure heights are calculated after reset
                    rafId = requestAnimationFrame(() => {
                        processMultipleElementGroups(allElementGroups);
                    });
                }
            }
        };

        applyEqualHeights();

        // Set up ResizeObserver to watch for content changes
        if (shouldApplyEqualHeight) {
            const blockElementGroups = collectBlockElements(equalHeightBlocks);
            const selectorElementGroups =
                collectSelectorElements(customSelectors);
            const allElements = [
                ...blockElementGroups,
                ...selectorElementGroups,
            ].flat();

            if (allElements.length > 0) {
                // Debounce resize events to avoid excessive recalculations
                let resizeTimeout = null;

                resizeObserver = new ResizeObserver(() => {
                    if (resizeTimeout) {
                        clearTimeout(resizeTimeout);
                    }

                    resizeTimeout = setTimeout(() => {
                        applyEqualHeights();
                    }, 100);
                });

                // Observe all elements
                allElements.forEach((element) => {
                    if (element) {
                        resizeObserver.observe(element);
                    }
                });
            }
        }

        // Cleanup
        return () => {
            if (resizeObserver) {
                resizeObserver.disconnect();
            }
            if (rafId) {
                cancelAnimationFrame(rafId);
            }
        };
    }, [
        enableEqualHeight,
        equalHeight,
        equalHeightBlocks,
        equalHeightDevices,
        customSelectors,
        deviceType,
    ]);

    return (
        <InspectorControls>
            <InspectorTabs tabs={["layout", "style", "advance"]}>
                <InspectorTab key={"layout"}>
                    <AdvancedPanel
                        title={__("General", "premium-blocks-for-gutenberg")}
                        panelName={"pbg-container-general"}
                    >
                        {isBlockRootParent && (
                            <PBGRadioControl
                                choices={[
                                    {
                                        value: "alignfull",
                                        label: __(
                                            "Full Width",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                    },
                                    {
                                        value: "alignwide",
                                        label: __(
                                            "Boxed",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                    },
                                    {
                                        value: "alignnone",
                                        label: __(
                                            "Custom",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                    },
                                ]}
                                value={align}
                                onChange={(newValue) =>
                                    setAttributes({ align: newValue })
                                }
                                label={__(
                                    "Container Width",
                                    "premium-blocks-for-gutenberg",
                                )}
                                isDeselectable={false}
                            />
                        )}
                        {(!isBlockRootParent ||
                            (isBlockRootParent && align === "alignnone")) && (
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Custom Width",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={colWidth}
                                min={0}
                                max={1600}
                                onChange={(newValue) =>
                                    setAttributes({ colWidth: newValue })
                                }
                                showUnit={true}
                                units={["px", "%", "vw"]}
                                defaultValue={
                                    metadata.attributes.colWidth.default
                                }
                            />
                        )}
                        <PBGSelectControl
                            label={__(
                                "Content Width",
                                "premium-blocks-for-gutenberg",
                            )}
                            options={[
                                {
                                    value: "boxed",
                                    label: __(
                                        "Boxed",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                                {
                                    value: "full",
                                    label: __(
                                        "Full Width",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                            ]}
                            value={innerWidthType}
                            onChange={(newValue) =>
                                setAttributes({
                                    innerWidthType: newValue,
                                })
                            }
                        />
                        {"boxed" === innerWidthType && (
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Max Width",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={innerWidth}
                                min={1}
                                max={1600}
                                onChange={(newValue) =>
                                    setAttributes({
                                        innerWidth: newValue,
                                    })
                                }
                                showUnit={true}
                                units={["px", "%", "vw"]}
                                defaultValue={
                                    metadata.attributes.innerWidth.default
                                }
                            />
                        )}
                        <PBGResponsiveRangeControl
                            label={__(
                                "Min Height",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={minHeight}
                            min={0}
                            max={1200}
                            onChange={(newValue) =>
                                setAttributes({ minHeight: newValue })
                            }
                            showUnit={true}
                            units={["px", "vh"]}
                            defaultValue={metadata.attributes.minHeight.default}
                        />
                        <PBGSelectControl
                            label={__(
                                "Overflow",
                                "premium-blocks-for-gutenberg",
                            )}
                            options={[
                                {
                                    value: "default",
                                    label: __(
                                        "Default",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                                {
                                    value: "hidden",
                                    label: __(
                                        "Hidden",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                },
                            ]}
                            value={overflow}
                            onChange={(newValue) =>
                                setAttributes({ overflow: newValue })
                            }
                        />
                        <PBGSelectControl
                            label={__(
                                "HTML Tag",
                                "premium-blocks-for-gutenberg",
                            )}
                            options={[
                                { value: "div", label: "div" },
                                { value: "header", label: "header" },
                                { value: "footer", label: "footer" },
                                { value: "main", label: "main" },
                                { value: "article", label: "article" },
                                { value: "section", label: "section" },
                                { value: "aside", label: "aside" },
                                { value: "nav", label: "nav" },
                            ]}
                            value={containerTag}
                            onChange={(newValue) =>
                                setAttributes({ containerTag: newValue })
                            }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__(
                            "Flex Properties",
                            "premium-blocks-for-gutenberg",
                        )}
                        panelName={"pbg-container-flex"}
                    >
                        <PBGResponsiveRadioControl
                            choices={[
                                {
                                    value: "row",
                                    label: __(
                                        "Row",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: renderCustomIcon(
                                        "flex-direction-row",
                                    ),
                                },
                                {
                                    value: "column",
                                    label: __(
                                        "Column",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: renderCustomIcon(
                                        "flex-direction-column",
                                    ),
                                },
                                {
                                    value: "row-reverse",
                                    label: __(
                                        "Row Reverse",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: renderCustomIcon(
                                        "flex-direction-row-reverse",
                                    ),
                                },
                                {
                                    value: "column-reverse",
                                    label: __(
                                        "Column Reverse",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: renderCustomIcon(
                                        "flex-direction-column-reverse",
                                    ),
                                },
                            ]}
                            value={direction}
                            onChange={(newValue) =>
                                setAttributes({ direction: newValue })
                            }
                            label={__(
                                "Direction",
                                "premium-blocks-for-gutenberg",
                            )}
                            showIcons={true}
                            isDeselectable={false}
                        />
                        {currentDirection === "row" && (
                            <PBGResponsiveRadioControl
                                label={__(
                                    "Childs Width",
                                    "premium-blocks-for-gutenberg",
                                )}
                                choices={[
                                    {
                                        value: "auto",
                                        label: __(
                                            "Auto",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                    },
                                    {
                                        value: "equal",
                                        label: __(
                                            "Equal",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                    },
                                ]}
                                value={childsWidth}
                                onChange={(newValue) =>
                                    setAttributes({ childsWidth: newValue })
                                }
                            />
                        )}
                        <PBGResponsiveRadioControl
                            choices={[
                                {
                                    value: "flex-start",
                                    label: __(
                                        "Flex Start",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: renderCustomIcon(
                                        `flex-${currentDirection}-start`,
                                    ),
                                },
                                {
                                    value: "center",
                                    label: __(
                                        "Center",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: renderCustomIcon(
                                        `flex-${currentDirection}-center`,
                                    ),
                                },
                                {
                                    value: "flex-end",
                                    label: __(
                                        "Flex End",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: renderCustomIcon(
                                        `flex-${currentDirection}-end`,
                                    ),
                                },
                                {
                                    value: "stretch",
                                    label: __(
                                        "Stretch",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: renderCustomIcon(
                                        `flex-${currentDirection}-strech`,
                                    ),
                                },
                            ]}
                            value={alignItems}
                            onChange={(newValue) =>
                                setAttributes({ alignItems: newValue })
                            }
                            label={__(
                                "Align Items",
                                "premium-blocks-for-gutenberg",
                            )}
                            showIcons={true}
                        />
                        <PBGResponsiveRadioControl
                            choices={[
                                {
                                    value: "flex-start",
                                    tooltip: __(
                                        "Flex Start",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: renderCustomIcon(
                                        `flex-${currentOffset}-start`,
                                    ),
                                },
                                {
                                    value: "center",
                                    tooltip: __(
                                        "Center",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: renderCustomIcon(
                                        `flex-${currentOffset}-center`,
                                    ),
                                },
                                {
                                    value: "flex-end",
                                    tooltip: __(
                                        "Flex End",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: renderCustomIcon(
                                        `flex-${currentOffset}-end`,
                                    ),
                                },
                                {
                                    value: "space-between",
                                    tooltip: __(
                                        "Space Between",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: renderCustomIcon(
                                        `flex-${currentOffset}-space-between`,
                                    ),
                                },
                                {
                                    value: "space-around",
                                    tooltip: __(
                                        "Space Around",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: renderCustomIcon(
                                        `flex-${currentOffset}-space-around`,
                                    ),
                                },
                                {
                                    value: "space-evenly",
                                    tooltip: __(
                                        "Space Evenly",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: renderCustomIcon(
                                        `flex-${currentOffset}-space-evenly`,
                                    ),
                                },
                            ]}
                            value={justifyItems}
                            onChange={(newValue) =>
                                setAttributes({ justifyItems: newValue })
                            }
                            label={__(
                                "Justify Items",
                                "premium-blocks-for-gutenberg",
                            )}
                            showIcons={true}
                        />
                        <PBGResponsiveRadioControl
                            choices={[
                                {
                                    value: "wrap",
                                    label: __(
                                        "Wrap",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: (
                                        <svg
                                            version="1.1"
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="32"
                                            height="32"
                                            viewBox="0 0 32 32"
                                        >
                                            <title>Wrap</title>
                                            <path d="M1.344 0c0.736 0 1.344 0.608 1.344 1.344v29.312c0 0.704-0.512 1.28-1.184 1.344h-0.16c-0.736 0-1.344-0.608-1.344-1.344v-29.312c0-0.704 0.512-1.28 1.184-1.344h0.16zM13.344 8c0.32 0.032 0.576 0.16 0.864 0.416 0.224 0.224 0.32 0.512 0.32 0.864v4.064h15.552c0.992 0 1.792 0.736 1.888 1.696v1.76c0 0.96-0.736 1.76-1.696 1.856h-15.744v4.192c-0.064 0.352-0.224 0.64-0.48 0.864-0.288 0.192-0.576 0.288-0.896 0.288s-0.608-0.16-0.864-0.416l-6.72-6.784c-0.192-0.256-0.256-0.576-0.224-0.896s0.16-0.64 0.384-0.864l6.688-6.72c0.256-0.256 0.576-0.352 0.928-0.32z"></path>
                                        </svg>
                                    ),
                                },
                                {
                                    value: "nowrap",
                                    label: __(
                                        "No Wrap",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: (
                                        <svg
                                            width="24"
                                            height="24"
                                            viewBox="0 0 33 32"
                                            xmlns="http://www.w3.org/2000/svg"
                                            aria-hidden="true"
                                            focusable="false"
                                        >
                                            <title> No wrap</title>

                                            <path d="M1.33984 0C1.89213 0 2.33984 0.447715 2.33984 1V30.5C2.33984 31.0523 1.89213 31.5 1.33984 31.5C0.787559 31.5 0.339844 31.0523 0.339844 30.5V1C0.339844 0.447715 0.787559 0 1.33984 0Z"></path>
                                            <path d="M31.3398 0C31.8921 0 32.3398 0.447715 32.3398 1V30.5C32.3398 31.0523 31.8921 31.5 31.3398 31.5C30.7876 31.5 30.3398 31.0523 30.3398 30.5V1C30.3398 0.447715 30.7876 0 31.3398 0Z"></path>
                                            <path d="M24.3754 11.2929L27.9612 14.8786C28.3517 15.2692 28.3517 15.9023 27.9612 16.2929L24.3754 19.8786C23.9848 20.2691 23.3517 20.2691 22.9611 19.8786C22.5706 19.4881 22.5706 18.8549 22.9611 18.4644L24.8398 16.5857L5.33984 16.5857C4.78756 16.5857 4.33984 16.138 4.33984 15.5857C4.33984 15.0334 4.78756 14.5857 5.33984 14.5857L24.8398 14.5857L22.9611 12.7071C22.5706 12.3166 22.5706 11.6834 22.9611 11.2929C23.3517 10.9024 23.9848 10.9024 24.3754 11.2929Z"></path>
                                        </svg>
                                    ),
                                },
                                {
                                    value: "wrap-reverse",
                                    label: __(
                                        "Wrap Reverse",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    icon: (
                                        <svg
                                            width="24"
                                            height="24"
                                            viewBox="0 0 33 32"
                                            xmlns="http://www.w3.org/2000/svg"
                                            aria-hidden="true"
                                            focusable="false"
                                        >
                                            <title>Wrap Reverse</title>

                                            <path d="M1.33984 32C1.89213 32 2.33984 31.5452 2.33984 30.9841V1.01587C2.33984 0.454821 1.89213 0 1.33984 0C0.787559 0 0.339844 0.454821 0.339844 1.01587V30.9841C0.339844 31.5452 0.787559 32 1.33984 32Z"></path>
                                            <path d="M31.3398 32C31.8921 32 32.3398 31.5452 32.3398 30.9841V1.01587C32.3398 0.454821 31.8921 0 31.3398 0C30.7876 0 30.3398 0.454821 30.3398 1.01587V30.9841C30.3398 31.5452 30.7876 32 31.3398 32Z"></path>
                                            <path d="M27.3398 26.5C27.8921 26.5 28.3398 26.0523 28.3398 25.5V9.5C28.3398 9.49784 28.3398 9.49569 28.3398 9.49353C28.3363 8.94422 27.89 8.5 27.3398 8.5L10.8398 8.5L12.7185 6.62136C13.1091 6.23084 13.1091 5.59767 12.7185 5.20715C12.328 4.81663 11.6949 4.81663 11.3043 5.20715L7.71852 8.79289C7.328 9.18342 7.328 9.81658 7.71852 10.2071L11.3043 13.7929C11.6949 14.1834 12.328 14.1834 12.7185 13.7929C13.1091 13.4023 13.1091 12.7692 12.7185 12.3787L10.8398 10.5L26.3398 10.5V24.5H5.33984C4.78756 24.5 4.33984 24.9477 4.33984 25.5C4.33984 26.0523 4.78756 26.5 5.33984 26.5H27.3398Z"></path>
                                        </svg>
                                    ),
                                },
                            ]}
                            value={wrapItems}
                            onChange={(newValue) =>
                                setAttributes({ wrapItems: newValue })
                            }
                            label={__(
                                "Wrap Items",
                                "premium-blocks-for-gutenberg",
                            )}
                            showIcons={true}
                        />
                        {("wrap" === wrapItems?.[deviceType] ||
                            "wrap-reverse" === wrapItems?.[deviceType]) && (
                            <PBGResponsiveRadioControl
                                choices={[
                                    {
                                        value: "flex-start",
                                        label: __(
                                            "Flex Start",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                        icon: renderCustomIcon(
                                            `flex-${currentOffset}-start`,
                                        ),
                                    },
                                    {
                                        value: "center",
                                        label: __(
                                            "Center",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                        icon: renderCustomIcon(
                                            `flex-${currentOffset}-center`,
                                        ),
                                    },
                                    {
                                        value: "flex-end",
                                        label: __(
                                            "Flex End",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                        icon: renderCustomIcon(
                                            `flex-${currentOffset}-end`,
                                        ),
                                    },
                                    {
                                        value: "space-between",
                                        label: __(
                                            "Space Between",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                        icon: renderCustomIcon(
                                            `flex-${currentOffset}-space-between`,
                                        ),
                                    },
                                    {
                                        value: "space-around",
                                        label: __(
                                            "Space Around",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                        icon: renderCustomIcon(
                                            `flex-${currentOffset}-space-around`,
                                        ),
                                    },
                                    {
                                        value: "space-evenly",
                                        label: __(
                                            "Space Evenly",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                        icon: renderCustomIcon(
                                            `flex-${currentOffset}-space-evenly`,
                                        ),
                                    },
                                ]}
                                value={alignContent}
                                onChange={(newValue) =>
                                    setAttributes({
                                        alignContent: newValue,
                                    })
                                }
                                label={__(
                                    "Align Content",
                                    "premium-blocks-for-gutenberg",
                                )}
                                showIcons={true}
                            />
                        )}
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"style"}>
                    <AdvancedPanel
                        title={__("Background", "premium-blocks-for-gutenberg")}
                        panelName={"pbg-container-background-style"}
                    >
                        <PBGBackgroundControl
                            value={backgroundOptions}
                            onChange={(value) =>
                                setAttributes({ backgroundOptions: value })
                            }
                            backgroundVideo={true}
                            defaultValue={
                                metadata.attributes.backgroundOptions.default
                            }
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__(
                            "Background Overlay",
                            "premium-blocks-for-gutenberg",
                        )}
                        panelName={"pbg-container-background-overlay-style"}
                    >
                        <InsideTabs>
                            <InsideTab
                                tabTitle={__(
                                    "Normal",
                                    "premium-blocks-for-gutenberg",
                                )}
                            >
                                <PBGBackgroundControl
                                    value={backgroundOverlay}
                                    onChange={(value) =>
                                        setAttributes({
                                            backgroundOverlay: value,
                                        })
                                    }
                                    defaultValue={
                                        metadata.attributes.backgroundOverlay
                                            .default
                                    }
                                />
                                {(backgroundOverlay?.backgroundType ==
                                    "solid" ||
                                    backgroundOverlay?.backgroundType ==
                                        "gradient") && (
                                    <Fragment>
                                        <PBGRangeControl
                                            label={__(
                                                "Opacity",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={overlayOpacity}
                                            min={1}
                                            max={100}
                                            onChange={(newValue) =>
                                                setAttributes({
                                                    overlayOpacity: newValue,
                                                })
                                            }
                                            defaultValue={
                                                metadata.attributes
                                                    .overlayOpacity.default
                                            }
                                        />
                                        <PBGFiltersControl
                                            label={__(
                                                "Overlay Filters",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={overlayFilter}
                                            onChange={(newValue) =>
                                                setAttributes({
                                                    overlayFilter: newValue,
                                                })
                                            }
                                        />
                                        <PBGSelectControl
                                            label={__(
                                                "Blend Mode",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={blend}
                                            onChange={(newSelect) =>
                                                setAttributes({
                                                    blend: newSelect,
                                                })
                                            }
                                            options={BLEND}
                                        />
                                    </Fragment>
                                )}
                            </InsideTab>
                            <InsideTab
                                tabTitle={__(
                                    "Hover",
                                    "premium-blocks-for-gutenberg",
                                )}
                            >
                                <PBGBackgroundControl
                                    value={backgroundOverlayHover}
                                    onChange={(value) =>
                                        setAttributes({
                                            backgroundOverlayHover: value,
                                        })
                                    }
                                    defaultValue={
                                        metadata.attributes
                                            .backgroundOverlayHover.default
                                    }
                                />
                                {(backgroundOverlay?.backgroundType ==
                                    "solid" ||
                                    backgroundOverlay?.backgroundType ==
                                        "gradient" ||
                                    backgroundOverlayHover?.backgroundType ==
                                        "solid" ||
                                    backgroundOverlayHover?.backgroundType ==
                                        "gradient") && (
                                    <Fragment>
                                        <PBGRangeControl
                                            label={__(
                                                "Opacity",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={hoverOverlayOpacity}
                                            min={1}
                                            max={100}
                                            onChange={(newValue) =>
                                                setAttributes({
                                                    hoverOverlayOpacity:
                                                        newValue,
                                                })
                                            }
                                            defaultValue={
                                                metadata.attributes
                                                    .hoverOverlayOpacity.default
                                            }
                                        />
                                        <PBGFiltersControl
                                            label={__(
                                                "CSS Filters",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={hoverOverlayFilter}
                                            onChange={(newValue) =>
                                                setAttributes({
                                                    hoverOverlayFilter:
                                                        newValue,
                                                })
                                            }
                                        />
                                        <PBGRangeControl
                                            label={__(
                                                "Transition Duration",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={transition}
                                            min={0}
                                            max={3}
                                            step={0.1}
                                            onChange={(newValue) =>
                                                setAttributes({
                                                    transition: newValue,
                                                })
                                            }
                                            defaultValue={
                                                metadata.attributes.transition
                                                    .default
                                            }
                                        />
                                    </Fragment>
                                )}
                            </InsideTab>
                        </InsideTabs>
                    </AdvancedPanel>
                    <AdvancedPanel
                        panelName={"pbg-container-border-style"}
                        title={__("Border", "premium-blocks-for-gutenberg")}
                    >
                        <InsideTabs>
                            <InsideTab
                                tabTitle={__(
                                    "Normal",
                                    "premium-blocks-for-gutenberg",
                                )}
                            >
                                <PBGBorderControl
                                    value={border}
                                    onChange={(value) =>
                                        setAttributes({ border: value })
                                    }
                                    defaultValue={
                                        metadata.attributes.border.default
                                    }
                                />
                                <PBGShadowControl
                                    value={boxShadow}
                                    onChange={(value) =>
                                        setAttributes({
                                            boxShadow: value,
                                        })
                                    }
                                    boxShadow={true}
                                />
                            </InsideTab>
                            <InsideTab
                                tabTitle={__(
                                    "Hover",
                                    "premium-blocks-for-gutenberg",
                                )}
                            >
                                <PBGBorderControl
                                    value={borderHover}
                                    onChange={(value) =>
                                        setAttributes({
                                            borderHover: value,
                                        })
                                    }
                                    defaultValue={
                                        metadata.attributes.borderHover.default
                                    }
                                />
                                <PBGShadowControl
                                    label={__(
                                        "Hover Box Shadow",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={boxShadowHover}
                                    onChange={(value) =>
                                        setAttributes({
                                            boxShadowHover: value,
                                        })
                                    }
                                    boxShadow={true}
                                />
                            </InsideTab>
                        </InsideTabs>
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__("Spacing", "premium-blocks-for-gutenberg")}
                        panelName={"pbg-container-spacing-style"}
                    >
                        {currentDirection === "row" && (
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Column Gap",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={columnGutter}
                                min={0}
                                max={100}
                                onChange={(newValue) =>
                                    setAttributes({
                                        columnGutter: newValue,
                                    })
                                }
                                showUnit={true}
                                defaultValue={
                                    metadata.attributes.columnGutter.default
                                }
                            />
                        )}
                        {(currentDirection === "column" ||
                            wrapItems?.[deviceType] === "wrap") && (
                            <PBGResponsiveRangeControl
                                label={__(
                                    "Row Gap",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={rowGutter}
                                min={0}
                                max={100}
                                onChange={(newValue) =>
                                    setAttributes({ rowGutter: newValue })
                                }
                                showUnit={true}
                                defaultValue={
                                    metadata.attributes.rowGutter.default
                                }
                            />
                        )}
                        {isBlockRootParent && (
                            <Fragment>
                                <PBGResponsiveRangeControl
                                    label={__(
                                        "Margin Top",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={rootMarginTop}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            rootMarginTop: newValue,
                                        })
                                    }
                                    min={-100}
                                    max={1000}
                                    showUnit={true}
                                    defaultValue={
                                        metadata.attributes.rootMarginTop
                                            .default
                                    }
                                />
                                <PBGResponsiveRangeControl
                                    label={__(
                                        "Margin Bottom",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={rootMarginBottom}
                                    onChange={(newValue) =>
                                        setAttributes({
                                            rootMarginBottom: newValue,
                                        })
                                    }
                                    min={-100}
                                    max={1000}
                                    showUnit={true}
                                    defaultValue={
                                        metadata.attributes.rootMarginBottom
                                            .default
                                    }
                                />
                            </Fragment>
                        )}
                        {!isBlockRootParent && (
                            <PBGSpacingControl
                                label={__(
                                    "Margin",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={margin}
                                onChange={(value) =>
                                    setAttributes({ margin: value })
                                }
                                showUnits={true}
                                responsive={true}
                            />
                        )}
                        <PBGSpacingControl
                            label={__(
                                "Padding",
                                "premium-blocks-for-gutenberg",
                            )}
                            value={padding}
                            onChange={(value) =>
                                setAttributes({ padding: value })
                            }
                            showUnits={true}
                            responsive={true}
                        />
                    </AdvancedPanel>
                    <AdvancedPanel
                        title={__(
                            "Shape Divider",
                            "premium-blocks-for-gutenberg",
                        )}
                        panelName={"pbg-container-shape-style"}
                    >
                        <InsideTabs>
                            <InsideTab
                                tabTitle={__(
                                    "Top Shape",
                                    "premium-blocks-for-gutenberg",
                                )}
                            >
                                <PBGShapeControl
                                    value={shapeTop}
                                    onChange={(val) =>
                                        setAttributes({ shapeTop: val })
                                    }
                                    shapeType="top"
                                    defaultValue={
                                        metadata.attributes.shapeTop.default
                                    }
                                />
                            </InsideTab>
                            <InsideTab
                                tabTitle={__(
                                    "Bottom Shape",
                                    "premium-blocks-for-gutenberg",
                                )}
                            >
                                <PBGShapeControl
                                    shapeType="bottom"
                                    value={shapeBottom}
                                    onChange={(val) =>
                                        setAttributes({ shapeBottom: val })
                                    }
                                    defaultValue={
                                        metadata.attributes.shapeBottom.default
                                    }
                                />
                            </InsideTab>
                        </InsideTabs>
                    </AdvancedPanel>
                </InspectorTab>
                <InspectorTab key={"advance"}>
                    {enableEqualHeight && (
                        <AdvancedPanel
                            title={__(
                                "Equal Height",
                                "premium-blocks-for-gutenberg",
                            )}
                            panelName={"pbg-container-equal-height"}
                        >
                            <PBGToggleControl
                                label={__(
                                    "Enable Equal Height",
                                    "premium-blocks-for-gutenberg",
                                )}
                                checked={equalHeight}
                                onChange={(newValue) =>
                                    setAttributes({ equalHeight: newValue })
                                }
                            />
                            {equalHeight && (
                                <Fragment>
                                    <PBGAdvancedSelectControl
                                        label={__(
                                            "Blocks",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={equalHeightBlocks}
                                        options={innerBlocksOptions}
                                        isMulti={true}
                                        isResponsive={false}
                                        onChange={(option) =>
                                            setAttributes({
                                                equalHeightBlocks: option,
                                            })
                                        }
                                        components={{
                                            MultiValueRemove: MultiValue,
                                            ClearIndicator: ClearIndicator,
                                        }}
                                    />
                                    <PBGTextControl
                                        label={__(
                                            "Custom Selectors",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={selectorValue}
                                        onChange={handleSelectorChange}
                                        help={__(
                                            "Selectors should be separated with comma and space (', ')",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        placeholder={__(
                                            ".class-1, .class-2 .class-2-inner",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                    />
                                    <PBGAdvancedSelectControl
                                        label={__(
                                            "Enable Equal Height On",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={equalHeightDevices}
                                        options={DEVICES_OPTIONS}
                                        isMulti={true}
                                        isResponsive={false}
                                        onChange={(option) =>
                                            setAttributes({
                                                equalHeightDevices: option,
                                            })
                                        }
                                    />
                                </Fragment>
                            )}
                        </AdvancedPanel>
                    )}
                </InspectorTab>
            </InspectorTabs>
        </InspectorControls>
    );
}

export default memo(Inspector);
