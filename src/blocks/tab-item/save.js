/**
 * WordPress dependencies
 */
import { InnerBlocks } from "@wordpress/block-editor";

export default function save({ attributes }) {
    const { blockId } = attributes;

    return (
        <section className="premium-tabs-content-section inactive">
            <div
                className={`premium-tab-content premium-tab-${blockId}`}
                aria-labelledby={`premium-tabs__tab${blockId}`}
            >
                <InnerBlocks.Content />
            </div>
        </section>
    );
}
