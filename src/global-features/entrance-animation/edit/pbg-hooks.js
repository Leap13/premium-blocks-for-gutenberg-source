/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { addFilter } from "@wordpress/hooks";
import { useEffect, Fragment } from "@wordpress/element";
import { createHigherOrderComponent } from "@wordpress/compose";

/**
 * Internal dependencies
 */
import {
    PBGAdvancedInspectorControls,
    getPreviewDeviceType,
} from "@pbg/components";
import EntranceAnimation, {
    getAnimationClass,
} from "./components/EntranceAnimation";

const EntranceAnimationAdvancedOption = createHigherOrderComponent(
    (BlockAdvancedTab) => {
        return (props) => {
            const { attributes, setAttributes } = props;
            const { entranceAnimation = {} } = attributes;
            const deviceType = getPreviewDeviceType();

            return (
                <Fragment>
                    <BlockAdvancedTab {...props} />
                    <PBGAdvancedInspectorControls>
                        <EntranceAnimation
                            value={entranceAnimation}
                            onChange={(value) =>
                                setAttributes({ entranceAnimation: value })
                            }
                            deviceType={deviceType}
                        />
                    </PBGAdvancedInspectorControls>
                </Fragment>
            );
        };
    },
);

addFilter(
    "Pbg.AdvancedTab",
    "pbg/entrance-animation-option",
    EntranceAnimationAdvancedOption,
    10,
);

const PbgEntranceAnimationContent = createHigherOrderComponent(
    (BlockContent) => {
        return (props) => {
            const { attributes, name } = props.blockProps;
            const { entranceAnimation = {}, blockId } = attributes;
            const deviceType = getPreviewDeviceType();

            const effectiveBlockId =
                name === "premium/container"
                    ? `premium-container-${attributes.block_id}`
                    : blockId;

            const addEntranceStyle = (blockElement) => {
                if (!blockElement) {
                    return;
                }
                removeClassName(blockElement);

                setTimeout(() => {
                    blockElement.classList.add(
                        getAnimationClass(entranceAnimation, deviceType),
                    );
                }, 100);

                blockElement.style.animationTimingFunction =
                    entranceAnimation.curve;
                blockElement.style.animationDuration =
                    entranceAnimation.duration
                        ? `${entranceAnimation.duration}ms`
                        : "";
                blockElement.style.animationDelay = entranceAnimation.delay
                    ? `${entranceAnimation.delay}ms`
                    : "";
            };

            const removeClassName = (blockElement) => {
                if (blockElement?.classList?.length) {
                    let classList = [...blockElement.classList];
                    classList.forEach((className) => {
                        if (
                            className.startsWith("pbg-") &&
                            !className.startsWith("pbg-animation-") &&
                            className !== "pbg-content-wrap"
                        ) {
                            blockElement.classList.remove(className);
                        }
                    });
                }
            };

            useEffect(() => {
                if (!getAnimationClass(entranceAnimation, deviceType)) return;
                let blockElement = document.querySelector(
                    `.${effectiveBlockId} .pbg-content-wrap`,
                );
                let interval = null;
                let siteEditorDom = document.querySelector(
                    `iframe[name="editor-canvas"]`,
                );

                if (blockElement) {
                    addEntranceStyle(blockElement);
                    return;
                }
                if (
                    siteEditorDom &&
                    siteEditorDom.contentDocument?.body?.childNodes?.length
                ) {
                    const editorBody = siteEditorDom.contentDocument.body;
                    if (editorBody && editorBody?.childNodes?.length !== 0) {
                        blockElement = editorBody.querySelector(
                            `.${effectiveBlockId} .pbg-content-wrap`,
                        );
                        addEntranceStyle(blockElement);
                    }
                } else {
                    interval = setInterval(() => {
                        siteEditorDom = document.querySelector(
                            `iframe[name="editor-canvas"]`,
                        );
                        if (siteEditorDom) {
                            const editorBody =
                                siteEditorDom.contentDocument.body;
                            if (
                                editorBody &&
                                editorBody?.childNodes?.length !== 0
                            ) {
                                clearInterval(interval);
                                blockElement = editorBody.querySelector(
                                    `.${effectiveBlockId} .pbg-content-wrap`,
                                );
                                addEntranceStyle(blockElement);
                            }
                        }
                    }, 200);
                }
            }, [entranceAnimation, deviceType]);

            return <BlockContent {...props} />;
        };
    },
);

addFilter(
    "pbg.BlockContent",
    "pbg/entrance-pbg-block-content",
    PbgEntranceAnimationContent,
    100001,
);
