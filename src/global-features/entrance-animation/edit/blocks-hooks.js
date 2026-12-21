/**
 * Wordpress dependencies
 */
import { createHigherOrderComponent } from "@wordpress/compose";
import { __ } from "@wordpress/i18n";
import { addFilter } from "@wordpress/hooks";
import { Fragment, useEffect } from "@wordpress/element";
import { InspectorControls } from "@wordpress/block-editor";
import { hasBlockSupport } from "@wordpress/blocks";

/**
 * Internal dependencies
 */
import { isPremiumBlock } from "../../helpers/helpers";
import EntranceAnimation, {
    getAnimationClass,
} from "./components/EntranceAnimation";
import { getPreviewDeviceType } from "@pbg/components";

const EntranceAnimationControl = createHigherOrderComponent((BlockEdit) => {
    return (props) => {
        const hasCustomClassName = hasBlockSupport(
            props.name,
            "customClassName",
            true,
        );

        if (
            !PremiumAnimation.allBlocks ||
            isPremiumBlock(props.name) ||
            !hasCustomClassName
        ) {
            return <BlockEdit {...props} />;
        }

        const { attributes, setAttributes, clientId } = props;
        const { entranceAnimation = {} } = attributes;

        const deviceType = getPreviewDeviceType();

        const removeClassName = (blockElement) => {
            if (blockElement?.classList?.length) {
                let classList = [...blockElement.classList];
                classList.forEach((className) => {
                    if (
                        className.startsWith("pbg-") &&
                        !className.startsWith("pbg-animation-")
                    ) {
                        blockElement.classList.remove(className);
                    }
                });
            }
        };

        const addEntranceStyle = (blockElement) => {
            if (!blockElement) return;

            removeClassName(blockElement);

            setTimeout(() => {
                blockElement.classList.add(
                    getAnimationClass(entranceAnimation, deviceType),
                );
            }, 100);

            blockElement.style.animationTimingFunction =
                entranceAnimation.curve;
            blockElement.style.animationDuration = entranceAnimation.duration
                ? `${entranceAnimation.duration}ms`
                : "";
            blockElement.style.animationDelay = entranceAnimation.delay
                ? `${entranceAnimation.delay}ms`
                : "";
        };

        useEffect(() => {
            if (!getAnimationClass(entranceAnimation, deviceType)) return;
            let blockElement = document.querySelector(`#block-${clientId}`);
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
                        `#block-${clientId}`,
                    );
                    addEntranceStyle(blockElement);
                }
            } else {
                interval = setInterval(() => {
                    siteEditorDom = document.querySelector(
                        `iframe[name="editor-canvas"]`,
                    );
                    if (siteEditorDom) {
                        const editorBody = siteEditorDom.contentDocument.body;
                        if (
                            editorBody &&
                            editorBody?.childNodes?.length !== 0
                        ) {
                            clearInterval(interval);
                            blockElement = editorBody.querySelector(
                                `#block-${clientId}`,
                            );
                            addEntranceStyle(blockElement);
                        }
                    }
                }, 200);
            }
        }, [entranceAnimation, deviceType]);

        return (
            <Fragment>
                <BlockEdit {...props} />
                <InspectorControls>
                    <EntranceAnimation
                        value={entranceAnimation}
                        deviceType={deviceType}
                        onChange={(value) =>
                            setAttributes({ entranceAnimation: value })
                        }
                    />
                </InspectorControls>
            </Fragment>
        );
    };
}, "EntranceAnimationControl");

addFilter(
    "editor.BlockEdit",
    "pbg/entrance-animation-attribute",
    EntranceAnimationControl,
    100001
);
