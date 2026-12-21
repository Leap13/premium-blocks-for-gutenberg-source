/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useEffect, useRef, useCallback } from "@wordpress/element";
import { useSelect } from "@wordpress/data";
import { compose } from "@wordpress/compose";
import {
    RichText,
    InnerBlocks,
    useBlockProps,
    store as blockEditorStore,
} from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import { addPreviewType, useBlockId } from "@pbg/components";

function AccordionItemEdit(props) {
    const {
        attributes,
        setAttributes,
        context,
        clientId,
        className,
        style,
    } = props;
    const { blockId, title, description } = attributes;
    const {
        titleTag,
        contentType,
        direction,
        arrowStyles,
        expandFirstItem,
        collapseOthers,
    } = context;

    const descRef = useRef(null);
    const iconRef = useRef(null);
    const accordionContentWrapRef = useRef(null);

    useBlockId(props, "premium-accordion-item");

    // Sync context values to attributes
    useEffect(() => {
        const updates = {};

        if (direction !== attributes.direction) {
            updates.direction = direction;
        }
        if (contentType !== attributes.contentType) {
            updates.contentType = contentType;
        }
        if (titleTag !== attributes.titleTag) {
            updates.titleTag = titleTag;
        }
        if (
            arrowStyles &&
            arrowStyles?.[0]?.arrowPos !== attributes.arrowPosition
        ) {
            updates.arrowPosition = arrowStyles?.[0]?.arrowPos;
        }

        if (Object.keys(updates).length > 0) {
            setAttributes(updates);
        }
    }, [titleTag, contentType, direction, arrowStyles]);

    // Get inner block index and parent block ID
    const { blockIndex, parentBlockId } = useSelect(
        (select) => {
            const { getBlockIndex, getBlockRootClientId, getBlocksByClientId } =
                select(blockEditorStore);

            const rootClientId = getBlockRootClientId(clientId);
            const parentBlocks = rootClientId
                ? getBlocksByClientId(rootClientId)
                : [];
            const parentBlock = parentBlocks[0];

            return {
                blockIndex: getBlockIndex(clientId),
                parentBlockId: parentBlock?.attributes?.blockId || "",
            };
        },
        [clientId],
    );

    // Toggle accordion item open/closed state
    const initToggleBox = useCallback(
        (blockIndex) => {
            if (
                !descRef.current ||
                !iconRef.current ||
                !accordionContentWrapRef.current
            )
                return;

            // Get the correct document context (iframe or main document)
            const targetDoc =
                document.querySelector("iframe[name='editor-canvas']")
                    ?.contentDocument || document;

            // Close other accordion items if collapseOthers is enabled
            if (collapseOthers && parentBlockId) {
                const selector = `.${parentBlockId}`;

                // Query all elements once
                const descWraps = targetDoc.querySelectorAll(
                    `${selector} .premium-accordion__desc_wrap`,
                );
                const icons = targetDoc.querySelectorAll(
                    `${selector} .premium-accordion__icon`,
                );
                const contentWraps = targetDoc.querySelectorAll(
                    `${selector} .premium-accordion__content_wrap`,
                );

                // Close all items except the current one
                descWraps.forEach((element, index) => {
                    if (index !== blockIndex) {
                        element.classList.remove("is-open");
                    }
                });

                icons.forEach((element, index) => {
                    if (index !== blockIndex) {
                        element.classList.add("premium-accordion__closed");
                    }
                });

                contentWraps.forEach((element, index) => {
                    if (index !== blockIndex) {
                        element.classList.remove("is-active");
                    }
                });
            }

            // Toggle current item
            descRef.current.classList.toggle("is-open");
            iconRef.current.classList.toggle("premium-accordion__closed");
            accordionContentWrapRef.current.classList.toggle("is-active");
        },
        [collapseOthers, parentBlockId],
    );

    const blockProps = useBlockProps({
        className: clsx(className, blockId, "premium-accordion__content_wrap", {
            "is-active":
                (expandFirstItem && blockIndex === 0) || !collapseOthers,
        }),
        ref: accordionContentWrapRef,
    });
    return (
        <div
            {...blockProps}
            style={{
                ...style,
            }}
        >
            <div
                className={`premium-accordion__title_wrap premium-accordion__${direction} premium-accordion__${arrowStyles?.[0]?.arrowPos}`}
                onClick={() => initToggleBox(blockIndex)}
            >
                <div className={`premium-accordion__title`}>
                    <RichText
                        tagName={titleTag.toLowerCase()}
                        className={`premium-accordion__title_text`}
                        onChange={(newText) =>
                            setAttributes({ title: newText })
                        }
                        placeholder={__(
                            "Awesome Title",
                            "premium-blocks-for-gutenberg",
                        )}
                        value={title}
                        allowedformats={[]}
                    />
                </div>
                <div className={`premium-accordion__icon_wrap`}>
                    <svg
                        className={clsx(`premium-accordion__icon`, {
                            "premium-accordion__closed":
                                (!expandFirstItem || blockIndex !== 0) &&
                                collapseOthers,
                        })}
                        role="img"
                        focusable="false"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        ref={iconRef}
                    >
                        <polygon points="16.7,3.3 10,10 3.3,3.4 0,6.7 10,16.7 10,16.6 20,6.7 " />
                    </svg>
                </div>
            </div>
            <div
                className={clsx(`premium-accordion__desc_wrap`, {
                    "is-open":
                        (expandFirstItem && blockIndex === 0) ||
                        !collapseOthers,
                })}
                ref={descRef}
            >
                {"text" === contentType && (
                    <RichText
                        tagName="p"
                        className={`premium-accordion__desc`}
                        placeholder={__(
                            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
                            "premium-blocks-for-gutenberg",
                        )}
                        onChange={(newText) =>
                            setAttributes({ description: newText })
                        }
                        value={description}
                        allowedformats={[]}
                    />
                )}
                {"block" === contentType && (
                    <InnerBlocks templateLock={false} />
                )}
            </div>
        </div>
    );
}

export default compose(addPreviewType)(AccordionItemEdit);
