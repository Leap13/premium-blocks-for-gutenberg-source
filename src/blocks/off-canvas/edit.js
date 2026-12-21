/**
 * External dependencies
 */
import { Player } from "@lottiefiles/react-lottie-player";
import clsx from "clsx";

/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose } from "@wordpress/compose";
import { useSelect, useDispatch } from "@wordpress/data";
import { store as blocksStore } from "@wordpress/blocks";
import {
    useEffect,
    useState,
    useRef,
    Fragment,
    useMemo,
    useCallback,
} from "@wordpress/element";
import {
    InnerBlocks,
    useBlockProps,
    MediaPlaceholder,
    useInnerBlocksProps,
    store as blockEditorStore,
    ButtonBlockAppender,
} from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import {
    BlockContent,
    GenIcon,
    FaIco,
    Ico,
    Icons,
    addPreviewType,
    PBGCssLoader,
    useBlockId,
} from "@pbg/components";
import {
    handleResponsiveSingleValue,
    renderSVGIcon,
} from "@pbg/helpers";
import Inspector from "./inspector";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import LoadStyles from "./styling";

function Edit(props) {
    const [isOffCanvasOpen, setIsOffCanvasOpen] = useState(false);
    const [renderInnerBlocks, setRenderInnerBlocks] = useState(isOffCanvasOpen);

    const offCanvasContent = useRef(null);
    const animationRef = useRef(null);
    const offCanvasBlock = useRef(null);
    const panelWrapper = useRef(null);
    const lottieplayer = useRef(null);

    const { clientId, attributes, setAttributes, deviceType, className } =
        props;
    const {
        blockId,
        triggerSettings,
        showIcon,
        iconPosition,
        contentStyles,
        contentWidth,
        contentHeight,
        contentEntranceAnimation,
        closeIcon,
        closePosition,
        closeOnESC,
        closeOnClickOutside,
        icons,
        iconTypeSelect,
        selectedIcon,
        imageURL,
        imageAlt,
        imgWidth,
        svgUrl,
        lottieURl,
        loop,
        reversedir,
        effect,
        effectDir,
    } = attributes;

    const { contentAnimation } = contentEntranceAnimation;

    const reverse = reversedir ? -1 : 1;

    const editorCanvas = document.querySelector('[name="editor-canvas"]');
    const visualEditor = document.querySelector(".editor-visual-editor");


    const {
        isSidebarOpened,
        isListViewOpened,
        isInserterOpened,
        innerBlocksLength,
        isAnyChildSelected,
    } = useSelect(
        (select) => {
            const { getSelectedBlockClientId, getBlockParents, getBlock } =
                select("core/block-editor");
            const selectedBlockClientId = getSelectedBlockClientId();

            const selectedBlock = getBlock(clientId);

            const innerBlocksLength = selectedBlock?.innerBlocks?.length || 0;

            let isAnyChildSelected = false;

            if (selectedBlockClientId) {
                const parents = getBlockParents(selectedBlockClientId);
                isAnyChildSelected = parents.includes(clientId);
            }

            let isSidebarOpened = false;
            let isListViewOpened = false;
            let isInserterOpened = false;

            if (!editorCanvas) {
                const { getActiveGeneralSidebarName } =
                    select("core/edit-post");

                const {
                    isListViewOpened: listViewOpened,
                    isInserterOpened: inserterOpened,
                } = select("core/editor");

                isSidebarOpened = getActiveGeneralSidebarName
                    ? getActiveGeneralSidebarName()
                    : null;
                isListViewOpened = listViewOpened ? listViewOpened() : null;
                isInserterOpened = inserterOpened ? inserterOpened() : null;
            }

            return {
                isSidebarOpened,
                isListViewOpened,
                isInserterOpened,
                innerBlocksLength,
                isAnyChildSelected,
            };
        },
        [clientId],
    );

    const { blockTypes } = useSelect((select) => {
        const blockTypes = select(blocksStore).getBlockTypes();

        return {
            blockTypes,
        };
    }, []);

    const ALLOWED_BLOCKS = useMemo(
        () =>
            blockTypes
                .filter((blockType) => !blockType.parent)
                .map((blockType) => blockType.name)
                .filter((blockName) => blockName !== "premium/off-canvas"),
        [],
    );

    const { selectBlock } = useDispatch(blockEditorStore);

    const renderAppender = useMemo(() => {
        return () => (
            <ButtonBlockAppender
                rootClientId={clientId}
                className={clsx("pbg-block-appender", {
                    "has-childs": innerBlocksLength,
                })}
            />
        );
    }, [clientId, innerBlocksLength]);

    const innerBlocksProps = useInnerBlocksProps({
        allowedBlocks: ALLOWED_BLOCKS,
        renderAppender,
    });

    const handleKeyDown = useCallback((event) => {
        if (event.key === "Escape") {
            setIsOffCanvasOpen(false);
        }
    }, []);

    const handleClickOutside = useCallback(
        (event) => {
            if (
                event.target.matches(".premium-off-canvas-content-body") ||
                event.target.matches(
                    ".block-list-appender:has(.pbg-block-appender)",
                )
            ) {
                selectBlock(clientId);
            }

            if (
                !offCanvasContent.current?.contains(event.target) &&
                !event.target.closest(".block-list-appender") &&
                !event.target.closest(".block-editor-block-toolbar")
            ) {
                setIsOffCanvasOpen(false);
            }
        },
        [offCanvasContent],
    );

    const blockStyles = useMemo(
        () =>
            LoadStyles(
                attributes,
                isSidebarOpened,
                isListViewOpened,
                isInserterOpened,
                editorCanvas,
                deviceType,
            ),
        [
            attributes,
            isSidebarOpened,
            isListViewOpened,
            isInserterOpened,
            editorCanvas,
            deviceType,
        ],
    );

    const SVGIcon = useMemo(() => renderSVGIcon(svgUrl), [svgUrl]);

    useBlockId(props, "premium-off-canvas");

    useEffect(() => {
        if (isOffCanvasOpen) {
            setRenderInnerBlocks(true);
        } else {
            const timeout = setTimeout(() => {
                setRenderInnerBlocks(false);
            }, 500);

            return () => clearTimeout(timeout);
        }
    }, [isOffCanvasOpen]);

    useEffect(() => {
        if (!renderInnerBlocks && isAnyChildSelected) {
            selectBlock(clientId);
        }
        const popoverComponent = (
            offCanvasBlock.current?.ownerDocument ?? document
        ).querySelector(
            ".interface-interface-skeleton__content .components-popover",
        );
        if (renderInnerBlocks && !isAnyChildSelected) {
            popoverComponent?.style.setProperty("z-index", -1);
        } else {
            popoverComponent?.style.removeProperty("z-index");
        }
    }, [isAnyChildSelected, renderInnerBlocks]);

    // check if user press on esc key or outside the canvas to close the off-canvas content box
    useEffect(() => {
        if (!isOffCanvasOpen) return;

        const doc = offCanvasBlock.current?.ownerDocument ?? document;
        // WP6 APIv3: target iframe html; WP6 APIv2: target visual editor; WP7: target iframe documentElement
        const target = editorCanvas
            ? editorCanvas.contentDocument?.documentElement
            : (visualEditor ?? doc.documentElement);

        if (closeOnESC) {
            doc.addEventListener("keydown", handleKeyDown);
        }

        if (closeOnClickOutside && target) {
            target.addEventListener("click", handleClickOutside);
        }

        return () => {
            doc.removeEventListener("keydown", handleKeyDown);

            if (target) {
                target.removeEventListener("click", handleClickOutside);
            }
        };
    }, [isOffCanvasOpen]);

    // Ensuring off-canvas panel stay at the top of the document content.
    useEffect(() => {
        const iframe = editorCanvas?.contentDocument?.querySelector(
            ".block-editor-iframe__html",
        );
        const body = offCanvasBlock.current?.ownerDocument?.body ?? document.body;
        const skeletonContent = document.querySelector(
            ".interface-interface-skeleton__content",
        );
        const { offCanvasType, position, transition } = contentStyles;

        const applyClosedStyles = () => {
            if (offCanvasContent.current) {
                setTimeout(() => {
                    offCanvasContent.current.style.opacity = "0";
                    offCanvasContent.current.style.contentVisibility = "hidden";
                }, 500);
            }

            // Reset z-index for slide panel
            if (
                panelWrapper.current &&
                offCanvasType === "slide" &&
                position &&
                transition === "push"
            ) {
                panelWrapper.current.style.zIndex = "";
            }

            // Reset overflow
            if (iframe) {
                iframe.style.overflow = "";
            } else {
                skeletonContent && (skeletonContent.style.overflow = "");
                body.style.overflow = "";
            }
        };

        const applyOpenStyles = () => {
            if (offCanvasContent.current) {
                offCanvasContent.current.style.opacity = "1";
                offCanvasContent.current.style.contentVisibility = "visible";
            }

            // Set z-index for slide panel
            if (
                panelWrapper.current &&
                offCanvasType === "slide" &&
                position &&
                transition === "push"
            ) {
                setTimeout(() => {
                    panelWrapper.current.style.zIndex = "99999";
                }, 500);
            }

            // Prevent scrolling
            if (iframe) {
                iframe.style.overflow = "hidden";
            } else {
                skeletonContent && (skeletonContent.style.overflow = "hidden");
                body.style.overflow = "hidden";
            }
        };

        isOffCanvasOpen ? applyOpenStyles() : applyClosedStyles();
    }, [isOffCanvasOpen]);

    // Handling Content Entrance Animation
    useEffect(() => {
        if (animationRef.current && contentAnimation) {
            const innerBlock = Array.from(animationRef.current.childNodes)[0];
            if (!innerBlock) return;

            if (renderInnerBlocks) {
                innerBlock.style.contentVisibility = "hidden";

                innerBlock.addEventListener("animationstart", (e) => {
                    e.target.style.contentVisibility = "visible";
                });

                innerBlock.classList.forEach((curClass) => {
                    if (curClass.startsWith("pbg-")) {
                        innerBlock.classList.remove(curClass);
                    }
                });

                // Handling backward compatibility for contentAnimation 2_2_11a
                const animation =
                    typeof contentAnimation === "object"
                        ? contentAnimation.value
                        : contentAnimation;

                innerBlock.classList.add(animation);
            } else {
                innerBlock.classList.forEach((curClass) => {
                    if (curClass.startsWith("pbg-")) {
                        innerBlock.classList.remove(curClass);
                    }
                });
            }
        }
    }, [contentAnimation, deviceType, renderInnerBlocks]);

    useEffect(() => {
        const iframe = editorCanvas?.contentDocument;
        const doc = offCanvasBlock.current?.ownerDocument ?? document;

        if (panelWrapper.current) {
            if (iframe) {
                iframe
                    .querySelector(".is-root-container")
                    .appendChild(panelWrapper.current);
            } else {
                doc
                    .querySelector(".is-root-container")
                    .appendChild(panelWrapper.current);
            }
        }
    }, [panelWrapper.current]);

    // Handling Lottie Player direction and loop states
    useEffect(() => {
        if (lottieplayer.current) {
            lottieplayer.current.setPlayerDirection(reverse);
            lottieplayer.current.setLoop(loop);

            if (loop) {
                lottieplayer.current.play();
            }
        }
    }, [reverse, loop]);

    const blockProps = useBlockProps({
        className: clsx(className, `premium-off-canvas ${blockId}`),
        ref: offCanvasBlock,
    });

    return (
        <Fragment>
            <Inspector
                attributes={props.attributes}
                setAttributes={setAttributes}
                setIsOffCanvasOpen={setIsOffCanvasOpen}
                offCanvasContentRef={offCanvasContent}
            />
            <div {...blockProps} style={{ ...props.style }}>
                <PBGCssLoader {...{ blockStyles }} />
                <BlockContent blockProps={props}>
                    <div className={`premium-off-canvas-trigger`}>
                        {triggerSettings.trigger === "button" && (
                            <button
                                className={`premium-off-canvas-trigger-btn premium-button wp-block-button__link premium-button__${triggerSettings.btnSize} premium-button__${effect} premium-button__${effectDir} premium-button__${iconPosition}`}
                                onClick={() => {
                                    setIsOffCanvasOpen((value) => !value);
                                }}
                            >
                                {showIcon && (
                                    <Fragment>
                                        {iconTypeSelect == "icon" && (
                                            <GenIcon
                                                className={`premium-off-canvas-icon ${selectedIcon} ${triggerSettings.iconType}`}
                                                name={selectedIcon}
                                                icon={
                                                    "fa" ===
                                                    selectedIcon.substring(0, 2)
                                                        ? FaIco[selectedIcon]
                                                        : Ico[selectedIcon]
                                                }
                                                strokeWidth={
                                                    "fe" ===
                                                    selectedIcon.substring(0, 2)
                                                        ? icons[0].width
                                                        : undefined
                                                }
                                            />
                                        )}
                                        {iconTypeSelect == "img" && (
                                            <img
                                                src={imageURL}
                                                alt={imageAlt}
                                                loading="lazy"
                                                width={imgWidth}
                                                height={imgWidth}
                                            />
                                        )}
                                        {iconTypeSelect === "svg" && (
                                            <div
                                                id={`premium-off-canvas-svg-${blockId}`}
                                                className="premium-off-canvas-svg-class"
                                                data-src={svgUrl}
                                            >
                                                {SVGIcon}
                                            </div>
                                        )}
                                        {iconTypeSelect == "lottie" &&
                                            lottieURl && (
                                                <span className="premium-off-canvas-lottie-animation">
                                                    <Player
                                                        ref={lottieplayer}
                                                        src={lottieURl}
                                                        loop={loop}
                                                        autoplay={true}
                                                    />
                                                </span>
                                            )}
                                    </Fragment>
                                )}
                                <span>{triggerSettings.btnText}</span>
                            </button>
                        )}
                        {triggerSettings.trigger === "icon" && (
                            <GenIcon
                                className={`premium-off-canvas-trigger-icon ${selectedIcon} ${triggerSettings.iconType}`}
                                name={selectedIcon}
                                icon={
                                    "fa" === selectedIcon.substring(0, 2)
                                        ? FaIco[selectedIcon]
                                        : Ico[selectedIcon]
                                }
                                strokeWidth={
                                    "fe" === selectedIcon.substring(0, 2)
                                        ? icons[0].width
                                        : undefined
                                }
                                onClick={() => setIsOffCanvasOpen(true)}
                            />
                        )}
                        {triggerSettings.trigger === "image" && (
                            <Fragment>
                                {triggerSettings.triggerImgURL ? (
                                    <img
                                        alt={triggerSettings.triggerImgAlt}
                                        loading="lazy"
                                        width={triggerSettings.imgTagWidth}
                                        height={triggerSettings.imgTagHeight}
                                        className={`premium-off-canvas-trigger-img`}
                                        onClick={() => setIsOffCanvasOpen(true)}
                                        src={triggerSettings.triggerImgURL}
                                        draggable={"false"}
                                    />
                                ) : (
                                    <MediaPlaceholder
                                        icon={PBG_Block_Icons?.offCanvas}
                                        labels={{
                                            title: __(
                                                "Premium Off-Canvas ",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            instructions: __(
                                                "Upload an image file, pick one from your media library, or add one with a URL.",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        }}
                                        accept={["image"]}
                                        allowedTypes={["image"]}
                                        value={triggerSettings.triggerImgURL}
                                        onSelectURL={(value) =>
                                            setAttributes({
                                                triggerSettings: {
                                                    ...triggerSettings,
                                                    triggerImgURL: value,
                                                },
                                            })
                                        }
                                        onSelect={(media) => {
                                            setAttributes({
                                                triggerSettings: {
                                                    ...triggerSettings,
                                                    triggerImgID: media.id,
                                                    triggerImgURL: media.url,
                                                    triggerImgAlt: media.alt,
                                                    imgTagHeight: media.height,
                                                    imgTagWidth: media.width,
                                                },
                                            });
                                        }}
                                    />
                                )}
                            </Fragment>
                        )}
                        {triggerSettings.trigger === "svg" && (
                            <div
                                id={`premium-off-canvas-trigger-svg-${blockId}`}
                                className="premium-off-canvas-trigger-svg-class"
                                data-src={svgUrl}
                                onClick={() => setIsOffCanvasOpen(true)}
                            >
                                {SVGIcon}
                            </div>
                        )}
                        {triggerSettings.trigger === "lottie" && (
                            <Fragment>
                                {lottieURl ? (
                                    <span
                                        className="premium-off-canvas-trigger-lottie-animation"
                                        onClick={() => setIsOffCanvasOpen(true)}
                                    >
                                        <Player
                                            ref={lottieplayer}
                                            src={lottieURl}
                                            loop={loop}
                                            autoplay={true}
                                        />
                                    </span>
                                ) : (
                                    <MediaPlaceholder
                                        labels={{
                                            title: __(
                                                "Lottie",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            instructions: __(
                                                "Add Lottie animations and files to your website.",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        }}
                                        accept={["application/json"]}
                                        allowedTypes={["application/json"]}
                                        value={lottieURl}
                                        onSelectURL={(value) =>
                                            setAttributes({ lottieURl: value })
                                        }
                                        onSelect={(media) =>
                                            setAttributes({
                                                lottieURl: media.url,
                                            })
                                        }
                                    />
                                )}
                            </Fragment>
                        )}
                    </div>
                </BlockContent>
                <div
                    className={`${blockId} premium-off-canvas-wrapper`}
                    data-block={clientId}
                    ref={panelWrapper}
                >
                    <div
                        className={clsx(
                            "premium-off-canvas-content",
                            contentStyles.offCanvasType,
                            {
                                [`off-canvas-position-${contentStyles.position}`]:
                                    contentStyles.offCanvasType === "slide" &&
                                    (contentStyles.transition === "overlay" ||
                                        contentStyles.transition === "push"),
                                "off-canvas-overlay":
                                    contentStyles.offCanvasType === "slide" &&
                                    contentStyles.transition === "overlay",
                                "off-canvas-push":
                                    contentStyles.offCanvasType === "slide" &&
                                    contentStyles.transition === "push",
                                "off-canvas-slide":
                                    contentStyles.offCanvasType === "corner" &&
                                    contentStyles.cornerTransition === "slide",
                                "off-canvas-bounce-in":
                                    contentStyles.offCanvasType === "corner" &&
                                    contentStyles.cornerTransition ===
                                        "bounce-in",
                                [contentStyles.cornerPosition]:
                                    contentStyles.offCanvasType === "corner" &&
                                    (contentStyles.cornerTransition ===
                                        "slide" ||
                                        contentStyles.cornerTransition ===
                                            "bounce-in"),
                                "panel-active": isOffCanvasOpen,
                            },
                        )}
                        style={{
                            width:
                                contentStyles.offCanvasType === "slide" &&
                                (contentStyles.position === "left" ||
                                    contentStyles.position === "right")
                                    ? `${handleResponsiveSingleValue(
                                          deviceType,
                                          contentWidth,
                                      )}`
                                    : undefined,
                            height:
                                contentStyles.offCanvasType === "slide" &&
                                (contentStyles.position === "top" ||
                                    contentStyles.position === "bottom")
                                    ? `${handleResponsiveSingleValue(
                                          deviceType,
                                          contentHeight,
                                      )}`
                                    : undefined,
                            ...(contentStyles.offCanvasType === "corner" &&
                                contentStyles.cornerTransition === "slide" && {
                                    width: `${handleResponsiveSingleValue(
                                        deviceType,
                                        contentWidth,
                                    )}`,
                                    height: `${handleResponsiveSingleValue(
                                        deviceType,
                                        contentHeight,
                                    )}`,
                                }),
                        }}
                        ref={offCanvasContent}
                    >
                        <div
                            className="premium-off-canvas-content-body"
                            ref={animationRef}
                        >
                            {renderInnerBlocks && (
                                <InnerBlocks {...innerBlocksProps} />
                            )}
                        </div>
                        {closeIcon !== "none" && (
                            <div
                                className={`premium-off-canvas-content-close-button ${closePosition} `}
                                onClick={() => setIsOffCanvasOpen(false)}
                            >
                                {Icons[closeIcon]}
                            </div>
                        )}
                    </div>
                    <div
                        className={`premium-off-canvas-overlay ${
                            isOffCanvasOpen ? "overlay-active" : ""
                        } ${
                            contentStyles.hasOverlay &&
                            contentStyles.changeOverlayCursor
                                ? "off-canvas-cursor-close"
                                : ""
                        }`}
                    ></div>
                </div>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
