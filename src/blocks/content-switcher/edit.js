/**
 * External dependencies
 */
import clsx from "clsx";
import { Player } from "@lottiefiles/react-lottie-player";

/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose } from "@wordpress/compose";
import { useSelect } from "@wordpress/data";
import {
    useEffect,
    useState,
    useRef,
    Fragment,
    useMemo,
} from "@wordpress/element";
import {
    RichText,
    useBlockProps,
    InnerBlocks,
    store as blockEditorStore,
} from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import {
    BlockContent, addPreviewType, PBGCssLoader, GenIcon,
    FaIco,
    Ico,
    useBlockId,
} from "@pbg/components";
import { renderSVGIcon } from "@pbg/helpers";
import Inspector from "./inspector";
import LoadStyles from "./styling";

function Edit(props) {
    const { attributes, setAttributes, className, clientId, deviceType } =
        props;

    const {
        blockId,
        showLabel,
        firstLabel,
        secondLabel,
        display,
        labelTag,
        switchType,
        firstLabelIcon,
        secondLabelIcon,
        firstLabelIconType,
        firstLabelImageURL,
        firstLabelLottieURl,
        firstLabelLoop,
        firstLabelReversedir,
        firstLabelSvgUrl,
        secondLabelIconType,
        secondLabelImageURL,
        secondLabelLottieURl,
        secondLabelLoop,
        secondLabelReversedir,
        secondLabelSvgUrl,
        firstAlt,
        secondAlt,
        showFirstToggleIcon,
        showSecondToggleIcon,
    } = attributes;

    const [isPrimary, setPrimary] = useState(false);

    const contentRef = useRef(null);
    const firstlottieplayer = useRef(null);
    const secondlottieplayer = useRef(null);

    const firstreverse = firstLabelReversedir ? -1 : 1;
    const secondreverse = secondLabelReversedir ? -1 : 1;
    const FirstSVGIcon = useMemo(() => renderSVGIcon(firstLabelSvgUrl), [firstLabelSvgUrl]);
    const SecondSVGIcon = useMemo(() => renderSVGIcon(secondLabelSvgUrl), [secondLabelSvgUrl]);


    const hasChildBlocks = useSelect(
        (select) => {
            const { getBlockOrder } = select(blockEditorStore);
            return getBlockOrder(clientId).length > 0;
        },
        [clientId]
    );

    /**
     * Toggle between primary and secondary content
     */
    const initToggleBox = () => {
        if (!blockId) return null;
        setPrimary((prev) => !prev);
    };

    /**
     * Hide a DOM node
     *
     * @param {HTMLElement} node - DOM node to hide
     */
    const hideBlock = (node) => (node.style.display = "none");

    /**
     * Show a DOM node
     *
     * @param {HTMLElement} node - DOM node to show
     */
    const showBlock = (node) => (node.style.display = "block");

    /**
     * Memoized block styles
     */
    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType]
    );

    useBlockId(props, "premium-content-switcher");

    /**
     * Effect to handle visibility of child blocks based on primary state
     */
    useEffect(() => {
        if (contentRef.current) {
            let container = contentRef.current.querySelector(
                ".block-editor-block-list__layout"
            );
            if (container && container.children.length >= 2) {
                if (!isPrimary) {
                    hideBlock(container.children[1]);
                    showBlock(container.children[0]);
                } else {
                    hideBlock(container.children[0]);
                    showBlock(container.children[1]);
                }
            }
        }
    }, [isPrimary, hasChildBlocks]);

    const renderLabelIcon = (
        selectedIcon,
        iconType,
        imageURL,
        lottieURl,
        loop,
        svgUrl,
        lottieplayer,
        SVGIcon,
        alt,
        type
    ) => {
        if (!selectedIcon && iconType === "icon") return null;

        switch (iconType) {
            case "icon":
                return (
                    <GenIcon
                        className={`premium-content-switcher-icon premium-content-switcher-icon-${type} ${selectedIcon}`}
                        name={selectedIcon}
                        htmltag={"span"}
                        icon={
                            "fa" === selectedIcon.substring(0, 2)
                                ? FaIco[selectedIcon]
                                : Ico[selectedIcon]
                        }
                    />
                );
            case "img":
                return (
                    <img
                        className={`premium-content-switcher-icon-${type}`}
                        src={imageURL}
                        alt={alt}
                        loading="lazy"
                    />
                );
            case "lottie":
                return lottieURl ? (
                    <span className={`premium-content-switcher-icon-${type} premium-lottie-animation`}>
                        <Player
                            ref={lottieplayer}
                            src={lottieURl}
                            loop={loop}
                            autoplay={true}
                        />
                    </span>
                ) : null;
            case "svg":
                return (
                    <div
                        className={`premium-content-switcher-svg-class premium-content-switcher-icon-${type}`}
                        data-src={svgUrl}
                    >
                        {SVGIcon}
                    </div>
                );
            default:
                return null;
        }
    };

    useEffect(() => {
        if (firstlottieplayer.current) {
            firstlottieplayer.current.setPlayerDirection(firstreverse);
            firstlottieplayer.current.setLoop(firstLabelLoop);

            if (firstLabelLoop) {
                firstlottieplayer.current.play();
            }
        }
    }, [firstreverse, firstLabelLoop]);

    useEffect(() => {
        if (secondlottieplayer.current) {
            secondlottieplayer.current.setPlayerDirection(secondreverse);
            secondlottieplayer.current.setLoop(secondLabelLoop);

            if (secondLabelLoop) {
                secondlottieplayer.current.play();
            }
        }
    }, [secondreverse, secondLabelLoop]);

    return (
        <Fragment>
            <Inspector attributes={attributes} setAttributes={setAttributes} />
            <div
                {...useBlockProps({
                    className: clsx(
                        className,
                        `premium-content-switcher ${blockId}`
                    ),
                })}
                style={{ ...props.style }}
            >
                <PBGCssLoader {...{ blockStyles }} />
                <BlockContent blockProps={props}>
                    <div className={`premium-content-switcher`}>
                        <div
                            className={`premium-content-switcher-toggle-${display}`}
                        >
                            {switchType === "rounded" ? (
                                <>
                                    {showLabel && (
                                        <div className={`premium-content-switcher-first-label ${!isPrimary
                                            ? "premium-content-switcher-first-label-active"
                                            : ""
                                            }`}>
                                            <RichText
                                                tagName={labelTag.toLowerCase()}
                                                className={`premium-content-switcher-${display}-editing`}
                                                onChange={(newValue) =>
                                                    setAttributes({
                                                        firstLabel: newValue,
                                                    })
                                                }
                                                value={firstLabel}
                                                allowedformats={[]}
                                            />
                                        </div>
                                    )}
                                    <div className="premium-content-switcher-toggle-switch">
                                        <label
                                            className={`premium-content-switcher-toggle-switch-label`}
                                        >
                                            <input
                                                onClick={() => initToggleBox()}
                                                type="checkbox"
                                                className={`premium-content-switcher-toggle-switch-input ${clientId}`}
                                            />
                                            <span className={`premium-content-switcher-toggle-switch-slider round premium-icon-type-first-${firstLabelIconType} premium-icon-type-second-${secondLabelIconType}`}>
                                                {showFirstToggleIcon && renderLabelIcon(
                                                    firstLabelIcon,
                                                    firstLabelIconType,
                                                    firstLabelImageURL,
                                                    firstLabelLottieURl,
                                                    firstLabelLoop,
                                                    firstLabelSvgUrl,
                                                    firstlottieplayer,
                                                    FirstSVGIcon,
                                                    firstAlt,
                                                    'first'
                                                )}
                                                {showSecondToggleIcon && renderLabelIcon(
                                                    secondLabelIcon,
                                                    secondLabelIconType,
                                                    secondLabelImageURL,
                                                    secondLabelLottieURl,
                                                    secondLabelLoop,
                                                    secondLabelSvgUrl,
                                                    secondlottieplayer,
                                                    SecondSVGIcon,
                                                    secondAlt,
                                                    'second'
                                                )}
                                            </span>
                                        </label>
                                    </div>
                                    {showLabel && (
                                        <div className={`premium-content-switcher-second-label ${isPrimary
                                            ? "premium-content-switcher-second-label-active"
                                            : ""
                                            }`}>
                                            <RichText
                                                tagName={labelTag.toLowerCase()}
                                                className={`premium-content-switcher-${display}-editing`}
                                                onChange={(newValue) =>
                                                    setAttributes({
                                                        secondLabel: newValue,
                                                    })
                                                }
                                                value={secondLabel}
                                                allowedformats={[]}
                                            />
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="premium-content-switcher-toggle-wrapper">
                                    <button
                                        className={`premium-content-switcher-toggle-btn premium-content-switcher-first-label ${!isPrimary
                                            ? "premium-content-switcher-toggle-btn-active"
                                            : ""
                                            }`}
                                        onClick={() => setPrimary(false)}
                                    >
                                        <RichText
                                            tagName={labelTag.toLowerCase()}
                                            className={`premium-content-switcher-${display}-editing premium-content-switcher-editing`}
                                            onChange={(newValue) =>
                                                setAttributes({
                                                    firstLabel: newValue,
                                                })
                                            }
                                            value={firstLabel}
                                            allowedformats={[]}
                                        />
                                    </button>
                                    <button
                                        className={`premium-content-switcher-toggle-btn premium-content-switcher-second-label ${isPrimary
                                            ? "premium-content-switcher-toggle-btn-active"
                                            : ""
                                            }`}
                                        onClick={() => setPrimary(true)}
                                    >
                                        <RichText
                                            tagName={labelTag.toLowerCase()}
                                            className={`premium-content-switcher-${display}-editing premium-content-switcher-editing`}
                                            onChange={(newValue) =>
                                                setAttributes({
                                                    secondLabel: newValue,
                                                })
                                            }
                                            value={secondLabel}
                                            allowedformats={[]}
                                        />
                                    </button>
                                </div>
                            )}
                        </div>
                        <div className={`premium-content-switcher-list`}>
                            <div
                                className="premium-content-switcher-two-content"
                                ref={contentRef}
                            >
                                <InnerBlocks
                                    template={[
                                        ["premium/switcher-child"],
                                        ["premium/switcher-child"],
                                    ]}
                                    templateLock="all"
                                    renderAppender={false}
                                />
                            </div>
                        </div>
                    </div>
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
