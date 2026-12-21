import {
    checkSelector,
    processMultipleElementGroups,
    resetMultipleElementGroups,
    getBlockClassName as getBlockClassNameOriginal,
} from "./utils";

const selectorCache = new Map();
const blockClassCache = new Map();

const getBlockClassName = (block) => {
    if (blockClassCache.has(block)) {
        return blockClassCache.get(block);
    }

    const blockClass = getBlockClassNameOriginal(block);

    blockClassCache.set(block, blockClass);
    return blockClass;
};

/**
 * Optimized blocks height handler that batches DOM operations
 * Collects all element groups first, then processes them together
 */
const blocksHeightHandler = (blocks, containerBlock, type = "set") => {
    if (!blocks?.length || !containerBlock) return;

    const elementsToProcess = [];

    // Collect all element groups (DOM read phase)
    const len = blocks.length;
    for (let i = 0; i < len; i++) {
        const blockClass = getBlockClassName(blocks[i]);
        const elements = containerBlock.querySelectorAll(`.${blockClass}`);
        if (elements.length) {
            elementsToProcess.push(elements);
        }
    }

    // Process all groups together (batched DOM read/write)
    if (elementsToProcess.length) {
        if (type === "set") {
            processMultipleElementGroups(elementsToProcess);
        } else {
            resetMultipleElementGroups(elementsToProcess);
        }
    }
};

/**
 * Optimized custom selectors height handler with batched operations
 */
const blocksElementsHeightHandler = (
    selectors,
    containerBlock,
    type = "set",
) => {
    if (!selectors?.length || !containerBlock) return;

    const elementsToProcess = [];

    // Collect all element groups (DOM read phase)
    const len = selectors.length;
    for (let i = 0; i < len; i++) {
        const selector = selectors[i];
        let isValidSelector = selectorCache.get(selector);

        if (isValidSelector === undefined) {
            isValidSelector = checkSelector(selector);
            selectorCache.set(selector, isValidSelector);
        }

        if (isValidSelector) {
            const elements = containerBlock.querySelectorAll(selector);
            if (elements.length) {
                elementsToProcess.push(elements);
            }
        }
    }

    // Process all groups together (batched DOM read/write)
    if (elementsToProcess.length) {
        if (type === "set") {
            processMultipleElementGroups(elementsToProcess);
        } else {
            resetMultipleElementGroups(elementsToProcess);
        }
    }
};

let currentDevice = null;

const detectDevice = (breakPoints) => {
    if (window.matchMedia(breakPoints.mobile).matches) {
        return "mobile";
    } else if (window.matchMedia(breakPoints.tablet).matches) {
        return "tablet";
    } else {
        return "desktop";
    }
};

/**
 * Process all containers in a single batch operation
 * This is more efficient than processing them one by one
 */
const processAllContainersHeight = (equalHeightData, device) => {
    if (!equalHeightData || !device) return;

    // Collect all container data first
    const containersToProcess = [];

    Object.entries(equalHeightData).forEach(([id, data]) => {
        if (!data?.attributes) return;

        const containerBlock = document.querySelector(
            `.premium-container-${id}`,
        );
        if (!containerBlock) return;

        const { customSelectors, equalHeightBlocks, equalHeightDevices } =
            data.attributes;

        if (equalHeightDevices.includes(device)) {
            containersToProcess.push({
                containerBlock,
                equalHeightBlocks,
                customSelectors,
            });
        } else {
            // Just reset if device doesn't match
            blocksHeightHandler(equalHeightBlocks, containerBlock, "reset");
            blocksElementsHeightHandler(
                customSelectors,
                containerBlock,
                "reset",
            );
        }
    });

    // Process all containers that need height applied
    if (containersToProcess.length) {
        requestAnimationFrame(() => {
            containersToProcess.forEach(
                ({ containerBlock, equalHeightBlocks, customSelectors }) => {
                    blocksHeightHandler(equalHeightBlocks, containerBlock);
                    blocksElementsHeightHandler(
                        customSelectors,
                        containerBlock,
                    );
                },
            );
        });
    }
};

/**
 * Optimized equal height application with batched processing
 * Only updates when device changes or force update is requested
 */
const applyEqualHeight = (forceUpdate = false) => {
    if (
        !window.PBG_EqualHeight ||
        !Object.keys(window.PBG_EqualHeight).length
    ) {
        return;
    }

    const { breakPoints, ...equalHeightData } = window.PBG_EqualHeight;
    if (!breakPoints) return;

    const newDevice = detectDevice(breakPoints);

    // Only process if device changed or forced
    if (currentDevice !== newDevice || forceUpdate === "force") {
        currentDevice = newDevice;

        // Use batched processing for all containers
        processAllContainersHeight(equalHeightData, newDevice);
    }
};

/**
 * Debounce utility for performance optimization
 */
function debounce(func, delay) {
    let timeoutId;

    return function (...args) {
        const context = this;

        if (timeoutId) {
            clearTimeout(timeoutId);
        }

        timeoutId = setTimeout(() => {
            func.apply(context, args);
        }, delay);
    };
}

const debouncedApplyEqualHeightResize = debounce(applyEqualHeight, 150);
const debouncedApplyEqualHeightLoad = debounce(
    () => applyEqualHeight("force"),
    100,
);

let resizeObserver = null;

const setupResizeObserver = () => {
    if (typeof ResizeObserver === "undefined") {
        // Fallback to resize event if ResizeObserver not supported
        window.addEventListener("resize", debouncedApplyEqualHeightResize, {
            passive: true,
        });
        return;
    }

    resizeObserver = new ResizeObserver(
        debounce((entries) => {
            // Only trigger if window size actually changed
            const windowResized = entries.some(
                (entry) => entry.target === document.documentElement,
            );
            if (windowResized) {
                applyEqualHeight();
            }
        }, 150),
    );

    // Observe document element for window resize
    resizeObserver.observe(document.documentElement);
};

// Initialize on load
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
        applyEqualHeight("force");
        setupResizeObserver();
    });
} else {
    requestAnimationFrame(() => {
        applyEqualHeight("force");
        setupResizeObserver();
    });
}

// Cleanup on unload
window.addEventListener("beforeunload", () => {
    if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
    }
});

// Legacy load event for compatibility
window.addEventListener("load", debouncedApplyEqualHeightLoad, {
    passive: true,
});
