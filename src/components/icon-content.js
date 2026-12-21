/**
 * WordPress dependencies
 */
import { useRef, useMemo, useEffect } from "@wordpress/element";
/**
 * Internal dependencies
 */
import { handleResponsiveSingleValue, generateCss } from "./HelperFunction";
import { createSvgDraw } from "./svg-draw/svg-draw";

function IconContent(props) {
    const {
        attributes: { svgDraw, blockId, svgUrl, iconTypeSelect, selectedIcon },
        deviceType,
        children,
    } = props;

    const { strokeWidth, strokeColor } = svgDraw;

    const containerRef = useRef();

    /**
     * Memoized styles for SVG stroke properties.
     */
    const blockStyles = useMemo(() => {
        const styles = {};
        styles[`.${blockId} .premium-icon-content svg *`] = {
            "stroke-width": `${handleResponsiveSingleValue(
                deviceType,
                strokeWidth,
            )}`,
            stroke: `${strokeColor}`,
        };

        return generateCss(styles);
    }, [blockId, deviceType, strokeWidth, strokeColor]);

    /**
     * SVG draw preview, with the same drawing code as the front end. It starts again when the drawing changes:
     * another icon, another uploaded SVG, or a switch between the two.
     */
    useEffect(() => {
        const drawing = createSvgDraw({
            root: containerRef.current,
            trigger: containerRef.current,
            settings: svgDraw,
        });

        if (!drawing) {
            console.warn(`No drawable paths found in SVG: ${blockId}`);
            return;
        }

        return () => drawing.destroy();
    }, [svgUrl, svgDraw, blockId, iconTypeSelect, selectedIcon]);

    return (
        <div className={"premium-icon-content"} ref={containerRef}>
            <style>{blockStyles}</style>
            {children}
        </div>
    );
}

export default IconContent;
