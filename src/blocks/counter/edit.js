/**
 * External dependencies
 */
import clsx from "clsx";
import { CountUp } from "countup.js";

/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose } from "@wordpress/compose";
import { useRef, useEffect, useMemo, useState, useCallback } from "@wordpress/element";
import { useBlockProps, RichText } from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import { BlockContent, addPreviewType, PBGCssLoader, useBlockId } from "@pbg/components";
import Inspector from "./inspector";
import LoadStyles from "./styling";

function Edit(props) {
    const { clientId, attributes, setAttributes, deviceType, className } =
        props;
    const {
        blockId,
        increment,
        prefix,
        suffix,
        suffixStyles,
        prefixStyles,
        time,
        delay,
    } = attributes;

    const counterNodeRef = useRef(null);
    const counterDisplayRef = useRef(null);
    const counterUpRef = useRef(null);
    const observerRef = useRef(null);
    const timeoutIdRef = useRef(null);
    const [isEditing, setIsEditing] = useState(false);

    // Helper function to parse increment value (allows commas, prevents non-numeric input)
    const parseIncrement = useCallback((value) => {
        const cleaned = String(value).replace(/[^0-9.-]/g, '');
        const number = Number(cleaned);
        return isNaN(number) ? null : number;
    }, []);

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    const blockProps = useBlockProps({
        className: clsx("premium-counter", blockId, className),
        style: {
            ...props.style,
        },
    });

    useBlockId(props, "premium-counter");


    // Initialize CountUp on the display element (not RichText)
    useEffect(() => {
        if (isEditing) return; // Don't initialize when editing

        const displayElement = counterDisplayRef.current;
        if (!displayElement) return;

        // Parse increment value (allows commas, prevents non-numeric input)
        const numericIncrement = parseIncrement(increment);
        if (numericIncrement === null) return;

        // Clean up previous instance
        if (counterUpRef.current) {
            try {
                counterUpRef.current.reset();
            } catch (e) {
                // Ignore errors during cleanup
            }
            counterUpRef.current = null;
        }

        // Clean up previous observer and timeout
        if (observerRef.current) {
            observerRef.current.disconnect();
        }
        if (timeoutIdRef.current) {
            clearTimeout(timeoutIdRef.current);
        }

        // Create CountUp instance (CountUp handles initial value display)
        counterUpRef.current = new CountUp(displayElement, numericIncrement, {
            duration: time / 1000,
            useGrouping: true,
            enableScrollSpy: false,
            useEasing: false,
        });

        if (counterUpRef.current.error) {
            console.error("CountUp error:", counterUpRef.current.error);
            return;
        }

        // Create observer for viewport detection
        observerRef.current = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];
                if (!entry?.isIntersecting || entry.target !== displayElement) return;

                // Clear existing timeout
                if (timeoutIdRef.current) {
                    clearTimeout(timeoutIdRef.current);
                }

                // Start counting after delay
                timeoutIdRef.current = setTimeout(() => {
                    if (counterUpRef.current && !counterUpRef.current.error) {
                        counterUpRef.current.start();
                    }
                    observerRef.current?.disconnect();
                }, delay);
            },
            { threshold: 0.1 },
        );

        observerRef.current.observe(displayElement);

        // Cleanup
        return () => {
            if (timeoutIdRef.current) {
                clearTimeout(timeoutIdRef.current);
                timeoutIdRef.current = null;
            }
            if (observerRef.current) {
                observerRef.current.disconnect();
                observerRef.current = null;
            }
            if (counterUpRef.current) {
                try {
                    counterUpRef.current.reset();
                } catch (e) {
                    // Ignore errors
                }
                counterUpRef.current = null;
            }
        };
    }, [increment, time, delay, isEditing, prefix, suffix, parseIncrement]);

    // Handle focus/blur for editing state
    const handleFocus = useCallback(() => {
        setIsEditing(true);
        // Stop CountUp when editing
        if (counterUpRef.current) {
            try {
                counterUpRef.current.reset();
            } catch (e) {
                // Ignore errors
            }
        }
    }, []);

    const handleBlur = useCallback((e) => {
        const wrapper = counterNodeRef.current?.closest('.premium-countup__increment-wrapper');
        if (wrapper && !wrapper.contains(e.relatedTarget)) {
            setIsEditing(false);
        }
    }, []);

    // Add event listeners to detect RichText editing state
    useEffect(() => {
        const richTextElement = counterNodeRef.current;
        if (!richTextElement) return;

        const wrapper = richTextElement.closest('.premium-countup__increment-wrapper');
        if (!wrapper) return;

        // Use focusin/focusout on wrapper for better event capture
        wrapper.addEventListener('focusin', handleFocus, true);
        wrapper.addEventListener('focusout', handleBlur, true);

        return () => {
            wrapper.removeEventListener('focusin', handleFocus, true);
            wrapper.removeEventListener('focusout', handleBlur, true);
        };
    }, [handleFocus, handleBlur]);

    // Handlers for RichText changes
    const handleIncrementChange = useCallback(
        (value) => setAttributes({ increment: value }),
        [setAttributes]
    );

    const handlePrefixChange = useCallback(
        (value) =>
            setAttributes({
                prefixStyles: [
                    {
                        ...prefixStyles?.[0],
                        prefixTxt: value,
                    },
                ],
            }),
        [setAttributes, prefixStyles]
    );

    const handleSuffixChange = useCallback(
        (value) =>
            setAttributes({
                suffixStyles: [
                    {
                        ...suffixStyles?.[0],
                        suffixTxt: value,
                    },
                ],
            }),
        [setAttributes, suffixStyles]
    );

    const handleDisplayClick = useCallback(() => {
        setIsEditing(true);
        // Focus RichText after render
        setTimeout(() => {
            const editableElement = counterNodeRef.current?.querySelector('[contenteditable="true"]');
            if (editableElement) {
                editableElement.focus();
            }
        }, 0);
    }, []);

    return (
        <>
            <PBGCssLoader {...{ blockStyles }} />
            <Inspector attributes={attributes} setAttributes={setAttributes} />
            <div {...blockProps}>
                <BlockContent blockProps={props}>
                    <div className="premium-countup__desc">
                        {prefix && (
                            <RichText
                                className="premium-countup__prefix"
                                value={prefixStyles?.[0]?.prefixTxt}
                                onChange={handlePrefixChange}
                                tagName="p"
                            />
                        )}
                        <div className="premium-countup__increment-wrapper">
                            {/* Display element for CountUp animation */}
                            <p
                                ref={counterDisplayRef}
                                className="premium-countup__increment"
                                aria-hidden={isEditing}
                                style={{
                                    display: isEditing ? 'none' : 'block',
                                }}
                                onClick={handleDisplayClick}
                            >
                                {increment}
                            </p>
                            {/* RichText for editing - always rendered but visually hidden when not editing */}
                            <RichText
                                ref={counterNodeRef}
                                className="premium-countup__increment"
                                value={`${increment}`}
                                onChange={handleIncrementChange}
                                style={{
                                    display: isEditing ? 'block' : 'none',
                                    position: isEditing ? 'relative' : 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    pointerEvents: isEditing ? 'auto' : 'none',
                                }}
                                tagName="p"
                            />
                        </div>
                        {suffix && (
                            <RichText
                                className="premium-countup__suffix"
                                value={suffixStyles?.[0]?.suffixTxt}
                                onChange={handleSuffixChange}
                                tagName="p"
                            />
                        )}
                    </div>
                </BlockContent>
            </div>
        </>
    );
}

export default compose(addPreviewType)(Edit);

