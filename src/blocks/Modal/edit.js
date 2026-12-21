/**
 * External dependencies
 */
import { Player } from "@lottiefiles/react-lottie-player";
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose } from "@wordpress/compose";
import {
    Fragment,
    useEffect,
    useState,
    useRef,
    useMemo,
    useCallback,
} from "@wordpress/element";
import {
    InnerBlocks,
    MediaPlaceholder,
    useBlockProps,
} from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import {
    renderSVGIcon,
    filterEmptyAttributes,
} from "@pbg/helpers";
import {
    GenIcon,
    FaIco,
    Ico,
    BlockContent,
    addPreviewType,
    PBGCssLoader,
    useBlockId,
} from "@pbg/components";
import Inspector from "./inspector";
import LoadStyles from "./styling";

const Edit = (props) => {
    const { setAttributes, className, attributes } = props;

    const {
        blockId,
        contentStyles,
        triggerSettings,
        iconTypeSelect,
        imageURL,
        alt,
        svgUrl,
        imgTagWidth,
        imgTagHeight,
        lottieURl,
        loop,
        reversedir,
        selectedIcon,
    } = attributes;

    const [openModal, setOpenModal] = useState(false);
    const lottieplayer = useRef(null);
    const triggerLottiePlayer = useRef(null);
    const containerZIndexMap = useRef(new Map()); // To cache containers and their original z-index values

    const blockRef = useRef(null);

    const currentDevice = props.deviceType;
    const reverse = reversedir ? -1 : 1;

    const SVGIcon = useMemo(() => renderSVGIcon(svgUrl), [svgUrl]);

    const INNER_BLOCKS_TEMPLATE = [
        [
            "premium/text",
            {
                text: contentStyles[0].titleText
                    ? contentStyles[0].titleText
                    : __("Modal Box Content ", "premium-blocks-for-gutenberg"),
                textTag: "h3",
            },
        ],
    ];

    const saveTriggerSettings = useCallback(
        (value) => {
            const newUpdate = [{ ...triggerSettings?.[0], ...value }];

            setAttributes({
                triggerSettings: filterEmptyAttributes(newUpdate),
            });
        },
        [triggerSettings, setAttributes],
    );

    const handleLottieMouseEnter = useCallback(() => {
        triggerLottiePlayer?.current?.play();
    }, []);

    const handleLottieMouseLeave = useCallback(() => {
        triggerLottiePlayer?.current?.pause();
    }, []);

    const blockStyles = useMemo(
        () => LoadStyles(attributes, currentDevice),
        [attributes, currentDevice],
    );

    // Handling backward compatibility for contentAnimation 2_2_11a
    const contentAnimation =
        (typeof contentStyles[0].animationType === "object"
            ? contentStyles[0].animationType?.value
            : contentStyles[0].animationType) || "";

    useBlockId(props, "premium-modal-box");

    useEffect(() => {
        if (triggerSettings[0].triggerPlayLottie) {
            triggerLottiePlayer?.current?.pause();
        } else {
            triggerLottiePlayer?.current?.play();
        }
    }, [triggerSettings[0].triggerPlayLottie]);

    // Cache containers and their original z-index values on mount
    useEffect(() => {
        const doc = blockRef.current?.ownerDocument ?? document;
        const containers = doc.querySelectorAll(
            ".wp-block-premium-container",
        );
        containers.forEach((container) => {
            if (!containerZIndexMap.current.has(container)) {
                const originalZIndex =
                    window.getComputedStyle(container).zIndex;
                const innerWrap = container.querySelector(
                    ".premium-container-inner-blocks-wrap",
                );
                const innerOriginalZIndex = innerWrap
                    ? window.getComputedStyle(innerWrap).zIndex
                    : null;
                const contentWrap = innerWrap
                    ? innerWrap.querySelector(".pbg-content-wrap")
                    : null;
                const contentOriginalZIndex = contentWrap
                    ? window.getComputedStyle(contentWrap).zIndex
                    : null;
                const innerBlocks = contentWrap
                    ? contentWrap.querySelector(".block-editor-inner-blocks")
                    : null;
                const blocksOriginalZIndex = innerBlocks
                    ? window.getComputedStyle(innerBlocks).zIndex
                    : null;
                const appender = innerBlocks
                    ? innerBlocks.querySelector(".block-list-appender")
                    : null;
                const appenderOriginalZIndex = appender
                    ? window.getComputedStyle(appender).zIndex
                    : null;

                containerZIndexMap.current.set(container, {
                    originalZIndex,
                    innerWrap,
                    innerOriginalZIndex,
                    contentWrap,
                    contentOriginalZIndex,
                    innerBlocks,
                    blocksOriginalZIndex,
                    appender,
                    appenderOriginalZIndex,
                });
            }
        });
    }, []);

    useEffect(() => {
        const doc = blockRef.current?.ownerDocument ?? document;
        if (openModal) {
            doc.body?.classList.add("premium-modal-open");

            // Set z-index to 'auto' on cached elements
            containerZIndexMap.current.forEach((styles, container) => {
                container.style.zIndex = "auto";
                if (styles.innerWrap) styles.innerWrap.style.zIndex = "auto";
                if (styles.contentWrap)
                    styles.contentWrap.style.zIndex = "auto";
                if (styles.innerBlocks)
                    styles.innerBlocks.style.zIndex = "auto";
                if (styles.appender) styles.appender.style.zIndex = "auto";
            });
        } else {
            doc.body?.classList.remove("premium-modal-open");

            // Restore original z-index values from the map
            containerZIndexMap.current.forEach((styles, container) => {
                container.style.zIndex = styles.originalZIndex;
                if (styles.innerWrap)
                    styles.innerWrap.style.zIndex = styles.innerOriginalZIndex;
                if (styles.contentWrap)
                    styles.contentWrap.style.zIndex =
                        styles.contentOriginalZIndex;
                if (styles.innerBlocks)
                    styles.innerBlocks.style.zIndex =
                        styles.blocksOriginalZIndex;
                if (styles.appender)
                    styles.appender.style.zIndex =
                        styles.appenderOriginalZIndex;
            });
        }

        return () => {
            doc.body?.classList.remove("premium-modal-open");
        };
    }, [openModal]);

    useEffect(() => {
        if (lottieplayer.current) {
            lottieplayer.current.setPlayerDirection(reverse);
            lottieplayer.current.setLoop(loop);

            if (loop) {
                lottieplayer.current.play();
            }
        }
    }, [reverse, loop]);

    useEffect(() => {
        if (triggerLottiePlayer.current) {
            triggerLottiePlayer.current.setPlayerDirection(
                triggerSettings[0].triggerReverseLottie ? -1 : 1,
            );
            triggerLottiePlayer.current.setLoop(
                triggerSettings[0].triggerLoopLottie,
            );

            if (triggerSettings[0].triggerLoopLottie) {
                triggerLottiePlayer.current.play();
            }
        }
    }, [
        triggerSettings[0].triggerReverseLottie,
        triggerSettings[0].triggerLoopLottie,
    ]);

    return (
        <Fragment>
            <Inspector
                attributes={props.attributes}
                setAttributes={setAttributes}
            />
            <div
                {...useBlockProps({
                    className: clsx(className, `premium-modal-box ${blockId}`),
                    ref: blockRef,
                })}
                style={{
                    ...props.style,
                }}
            >
                <PBGCssLoader {...{ blockStyles }} />
                <BlockContent blockProps={props}>
                    <div className={`premium-modal-trigger-container`}>
                        {(triggerSettings[0].triggerType === "button" ||
                            triggerSettings[0].triggerType === "load") && (
                            <button
                                className={`premium-modal-trigger-btn wp-block-button__link premium-button premium-button__${triggerSettings[0].btnSize} premium-button__${triggerSettings[0].iconPosition}`}
                                onClick={() => setOpenModal(true)}
                            >
                                {triggerSettings[0].showIcon && (
                                    <Fragment>
                                        {"icon" === iconTypeSelect && (
                                            <GenIcon
                                                className={`premium-modal-box-icon ${selectedIcon} ${triggerSettings[0].iconType}`}
                                                name={selectedIcon}
                                                icon={
                                                    "fa" ===
                                                    selectedIcon.substring(0, 2)
                                                        ? FaIco[selectedIcon]
                                                        : Ico[selectedIcon]
                                                }
                                            />
                                        )}
                                        {imageURL &&
                                            "img" === iconTypeSelect && (
                                                <img
                                                    src={imageURL}
                                                    alt={alt}
                                                    loading="lazy"
                                                    width={imgTagWidth}
                                                    height={imgTagHeight}
                                                />
                                            )}
                                        {"svg" === iconTypeSelect && (
                                            <div
                                                id={`premium-modal-svg-${blockId}`}
                                                className="premium-modal-svg-class"
                                                data-src={svgUrl}
                                            >
                                                {SVGIcon}
                                            </div>
                                        )}
                                        {lottieURl &&
                                            "lottie" === iconTypeSelect && (
                                                <span className="premium-lottie-animation">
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
                                <span>{triggerSettings[0].btnText}</span>
                            </button>
                        )}
                        {triggerSettings[0].triggerType === "image" && (
                            <Fragment>
                                {triggerSettings[0].triggerImgURL ? (
                                    <img
                                        alt={triggerSettings[0].triggerImgAlt}
                                        loading="lazy"
                                        width={triggerSettings[0].imgTagWidth}
                                        height={triggerSettings[0].imgTagHeight}
                                        className={`premium-modal-trigger-img`}
                                        onClick={() => setOpenModal(true)}
                                        src={triggerSettings[0].triggerImgURL}
                                        draggable={false}
                                    />
                                ) : (
                                    <MediaPlaceholder
                                        labels={{
                                            title: __(
                                                "Premium Modal",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            instructions: __(
                                                "Upload an image file, pick one from your media library, or add one with a URL.",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        }}
                                        accept={["image"]}
                                        allowedTypes={["image"]}
                                        value={triggerSettings[0].triggerImgURL}
                                        onSelectURL={(value) =>
                                            saveTriggerSettings({
                                                triggerImgURL: value,
                                            })
                                        }
                                        onSelect={(media) => {
                                            saveTriggerSettings({
                                                triggerImgID: media.id,
                                                triggerImgURL: media.url,
                                                triggerImgAlt: media.alt,
                                                imgTagHeight: media.height,
                                                imgTagWidth: media.width,
                                            });
                                        }}
                                    />
                                )}
                            </Fragment>
                        )}
                        {triggerSettings[0].triggerType === "text" && (
                            <span
                                onClick={() => setOpenModal(true)}
                                className={`premium-modal-trigger-text`}
                            >
                                {triggerSettings[0].triggerText}
                            </span>
                        )}
                        {triggerSettings[0].triggerType === "lottie" && (
                            <Fragment>
                                {triggerSettings[0].lottieTriggerURL ? (
                                    <div
                                        onClick={() => setOpenModal(true)}
                                        className={`premium-lottie-animation`}
                                        onMouseEnter={
                                            triggerSettings[0].triggerPlayLottie
                                                ? handleLottieMouseEnter
                                                : () => null
                                        }
                                        onMouseLeave={
                                            triggerSettings[0].triggerPlayLottie
                                                ? handleLottieMouseLeave
                                                : () => null
                                        }
                                    >
                                        <Player
                                            ref={triggerLottiePlayer}
                                            src={
                                                triggerSettings[0]
                                                    .lottieTriggerURL
                                            }
                                            loop={
                                                triggerSettings[0]
                                                    .triggerLoopLottie
                                            }
                                            autoplay={
                                                triggerSettings[0]
                                                    .triggerPlayLottie
                                                    ? false
                                                    : true
                                            }
                                        />
                                    </div>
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
                                        value={
                                            triggerSettings[0].lottieTriggerURL
                                        }
                                        onSelectURL={(value) =>
                                            saveTriggerSettings({
                                                lottieTriggerURL: value,
                                            })
                                        }
                                        onSelect={(media) =>
                                            saveTriggerSettings({
                                                lottieTriggerURL: media.url,
                                            })
                                        }
                                    />
                                )}
                            </Fragment>
                        )}
                    </div>
                </BlockContent>
                {openModal && (
                    <div
                        className="premium-popup__modal_wrap"
                        role="dialog"
                        onClick={() => setOpenModal(false)}
                    >
                        <div
                            role="presentation"
                            className="premium-popup__modal_wrap_overlay"
                        ></div>
                        <div
                            className={`premium-popup__modal_content animated ${contentAnimation} animation-${contentStyles[0].animationSpeed}`}
                            data-delay={triggerSettings[0].delayTime}
                            data-animation={`${contentAnimation} ${contentStyles[0].animationSpeed}`}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className={`premium-modal-box-modal-body`}>
                                <InnerBlocks
                                    template={INNER_BLOCKS_TEMPLATE}
                                    templateLock={false}
                                />
                            </div>
                            <div
                                className="premium-modal-box-close-button-container"
                                onClick={() => setOpenModal(false)}
                            >
                                <button
                                    role="button"
                                    className="premium-modal-box-modal-close close-button"
                                    data-dismiss="premium-modal"
                                >
                                    <svg
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path d="M17.414 6.586a2 2 0 0 0-2.828 0L12 9.172L9.414 6.586a2 2 0 1 0-2.828 2.828L9.171 12l-2.585 2.586a2 2 0 1 0 2.828 2.828L12 14.828l2.586 2.586c.39.391.902.586 1.414.586s1.024-.195 1.414-.586a2 2 0 0 0 0-2.828L14.829 12l2.585-2.586a2 2 0 0 0 0-2.828z"></path>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </Fragment>
    );
};
export default compose(addPreviewType)(Edit);
