/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * Wordpress dependencies
 */
import { useRef, useEffect, useCallback } from "@wordpress/element";

const DISPLAY = {
    BLOCK: "block",
    FLEX: "flex",
    INLINE_BLOCK: "inline-block",
};

const updateRef = (ref, instance) => {
    if (typeof ref === "function") {
        ref(instance);
    } else if (ref) {
        ref.current = instance;
    }
};

export default function OutsideComponent({
    children,
    disabled = false,
    useCapture = true,
    onOutsideClick,
    additionalRefs = [],
    display = DISPLAY.BLOCK,
    className,
    wrapperProps,
}) {
    const childNode = useRef(null);
    const removeMouseDownRef = useRef(null);
    const removeMouseUpRef = useRef(null);

    const checkIsInside = useCallback(
        (event) => {
            const result = [childNode, ...additionalRefs].reduce(
                (isInside, currentRef) => {
                    if (isInside) {
                        return isInside;
                    }

                    if (!currentRef || !currentRef.current) {
                        return isInside;
                    }

                    return currentRef.current.contains(event.target);
                },
                false,
            );

            return result;
        },
        [additionalRefs],
    );

    const onMouseUp = useCallback(
        (e) => {
            if (removeMouseUpRef.current) {
                removeMouseUpRef.current();
                removeMouseUpRef.current = null;
            }

            if (!checkIsInside(e)) {
                onOutsideClick?.(e);
            }
        },
        [checkIsInside, onOutsideClick],
    );

    const onMouseDown = useCallback(
        (e) => {
            if (!checkIsInside(e)) {
                if (removeMouseUpRef.current) {
                    removeMouseUpRef.current();
                    removeMouseUpRef.current = null;
                }

                document.addEventListener("mouseup", onMouseUp, useCapture);

                removeMouseUpRef.current = () => {
                    document.removeEventListener(
                        "mouseup",
                        onMouseUp,
                        useCapture,
                    );
                };
            }
        },
        [checkIsInside, onMouseUp, useCapture],
    );

    const addMouseDownEventListener = useCallback(
        (capture) => {
            document.addEventListener("mousedown", onMouseDown, capture);

            removeMouseDownRef.current = () => {
                document.removeEventListener("mousedown", onMouseDown, capture);
            };
        },
        [onMouseDown],
    );

    const removeEventListeners = useCallback(() => {
        if (removeMouseDownRef.current) {
            removeMouseDownRef.current();
            removeMouseDownRef.current = null;
        }
        if (removeMouseUpRef.current) {
            removeMouseUpRef.current();
            removeMouseUpRef.current = null;
        }
    }, []);

    const setChildNodeRef = useCallback(
        (ref) => {
            if (wrapperProps?.ref) {
                updateRef(wrapperProps.ref, ref);
            }
            updateRef(childNode, ref);
        },
        [wrapperProps],
    );

    // Handle component mount and disabled prop changes
    useEffect(() => {
        if (!disabled) {
            addMouseDownEventListener(useCapture);
        } else {
            removeEventListeners();
        }

        // Cleanup on unmount or when disabled changes
        return () => {
            removeEventListeners();
        };
    }, [disabled, useCapture, addMouseDownEventListener, removeEventListeners]);

    return (
        <div
            className={clsx(className)}
            {...(wrapperProps || {})}
            ref={setChildNodeRef}
        >
            {children}
        </div>
    );
}
