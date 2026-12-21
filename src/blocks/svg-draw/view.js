import { createSvgDraw } from "../../components/svg-draw/svg-draw.js";

(() => {
    /**
     * Initializes SVG draw animation for a single block
     *
     * @param {string} blockId - Unique block identifier
     * @param {Object} config - Block animation configuration
     */
    const initializeSvgDrawBlock = (blockId, config) => {
        const blockElement = document.querySelector(`.${blockId}`);

        if (!blockElement) {
            return;
        }

        if (!blockElement.querySelector("svg")) {
            console.warn(`SVG not found in block: ${blockId}`);
            return;
        }

        const drawing = createSvgDraw({
            root: blockElement,
            trigger: blockElement,
            settings: config,
        });

        if (!drawing) {
            console.warn(`No drawable paths found in SVG: ${blockId}`);
        }
    };

    /**
     * Initializes all SVG draw blocks on the page
     */
    const initializeSvgDrawBlocks = () => {
        if (typeof window.PBG_SvgDraw === "undefined" || !window.PBG_SvgDraw) {
            return;
        }

        const blocks = Object.entries(window.PBG_SvgDraw);

        if (blocks.length === 0) {
            return;
        }

        blocks.forEach(([blockId, config]) => {
            try {
                initializeSvgDrawBlock(blockId, config);
            } catch (error) {
                console.error(
                    `Error initializing SVG draw block ${blockId}:`,
                    error,
                );
            }
        });
    };

    window.addEventListener("DOMContentLoaded", initializeSvgDrawBlocks);
})();
