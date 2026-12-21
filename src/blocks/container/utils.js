/**
 * Batch DOM reads to get the biggest height from elements
 * This prevents layout thrashing by reading all heights at once
 * Internal function - only used by processMultipleElementGroups
 */
const getBiggestHeight = (elements) => {
    if (!elements?.length) return 0;

    let maxHeight = 0;
    const len = elements.length;

    // Batch read all heights first (read phase)
    for (let i = 0; i < len; i++) {
        const elementHeight = elements[i].getBoundingClientRect().height;
        if (elementHeight > maxHeight) {
            maxHeight = elementHeight;
        }
    }
    return maxHeight;
};

/**
 * Set elements height with batched DOM operations
 * Separates read (getBiggestHeight) from write operations
 * Internal function - only used by processMultipleElementGroups
 */
const setElementsHeight = (elements) => {
    if (!elements?.length) return;

    const maxHeight = getBiggestHeight(elements);
    if (maxHeight <= 0) return;

    const heightValue = `${maxHeight}px`;
    const len = elements.length;

    // Batch write all heights (write phase)
    for (let i = 0; i < len; i++) {
        elements[i].style.minHeight = heightValue;
    }
};

/**
 * Reset element heights in batch operation
 */
export const resetHeight = (elements) => {
    if (!elements?.length) return;

    const len = elements.length;
    for (let i = 0; i < len; i++) {
        elements[i].style.removeProperty("min-height");
    }
};

/**
 * Reset heights for a specific block type within a container
 * Used for cleanup when blocks are removed or changed
 */
export const resetBlocksHeight = (block, container) => {
    if (!block || !container) return;

    const blockClass = getBlockClassName(block);
    const allBlocksType = container?.querySelectorAll(`.${blockClass}`) || [];
    resetHeight(allBlocksType);
};

/**
 * Process multiple element groups with batched DOM reads and writes
 * This is the most optimized approach to avoid reflow issues
 */
export const processMultipleElementGroups = (elementGroups) => {
    if (!elementGroups?.length) return;

    // Phase 1: Batch all DOM reads (measurements)
    const heights = elementGroups.map((elements) => {
        if (!elements?.length) return 0;
        return getBiggestHeight(elements);
    });

    // Phase 2: Batch all DOM writes (mutations)
    elementGroups.forEach((elements, index) => {
        const maxHeight = heights[index];
        if (maxHeight > 0 && elements?.length) {
            const heightValue = `${maxHeight}px`;
            const len = elements.length;
            for (let i = 0; i < len; i++) {
                elements[i].style.minHeight = heightValue;
            }
        }
    });
};

/**
 * Reset multiple element groups in batch
 */
export const resetMultipleElementGroups = (elementGroups) => {
    if (!elementGroups?.length) return;

    elementGroups.forEach((elements) => {
        if (elements?.length) {
            const len = elements.length;
            for (let i = 0; i < len; i++) {
                elements[i].style.removeProperty("min-height");
            }
        }
    });
};

/**
 * Check if a CSS selector is valid
 */
export const checkSelector = (selector) => {
    if (!selector || typeof selector !== "string") return false;

    try {
        document.querySelector(selector);
        return true;
    } catch (e) {
        return false;
    }
};

/**
 * Get the CSS class name for a block type
 * Converts block names like 'core/button' to 'wp-block-button'
 */
export const getBlockClassName = (block) => {
    const blockName = block.includes("core")
        ? block.replace("core/", "")
        : block.replaceAll("/", "-");
    const blockClass = `wp-block-${blockName}`;

    return blockClass;
};
