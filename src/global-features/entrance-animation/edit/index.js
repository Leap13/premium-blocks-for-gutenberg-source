/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { addFilter } from "@wordpress/hooks";
import { useEffect, useMemo } from "@wordpress/element";
import { createHigherOrderComponent } from "@wordpress/compose";
import { hasBlockSupport } from "@wordpress/blocks";

/**
 * Internal dependencies
 */
import { getPreviewDeviceType } from "@pbg/components";
import { isPremiumBlock } from "../../helpers/helpers";
import { entranceAnimationDefaults } from "../../helpers/defaults";
import { getAnimationClass } from "./components/EntranceAnimation";
import "./animation.scss";
import "./pbg-hooks";
import "./blocks-hooks";

/**
 * Add the entranceAnimation attribute to blocks.
 */
const addEntranceAnimationAttribute = (settings, name) => {
    if (!PremiumAnimation.allBlocks && !isPremiumBlock(name)) {
        return settings;
    }

    if (typeof settings.attributes !== "undefined") {
        settings.attributes = {
            ...settings.attributes,
            entranceAnimation: {
                type: "object",
                default: entranceAnimationDefaults,
            },
        };
        // Allow additional properties to prevent validation errors
        settings.attributes.additionalProperties = true;
    }

    return settings;
};

addFilter(
    "blocks.registerBlockType",
    "pbg/entrance-animation-attribute",
    addEntranceAnimationAttribute
);

/**
 * HOC to inject entrance animation class and clientId.
 */
const withClientId = createHigherOrderComponent((BlockEdit) => {
    return (props) => {
        const { name, attributes, setAttributes, clientId } = props;
        const { entranceAnimation = {}, className = "" } = attributes;
        const { animation } = entranceAnimation;

        const deviceType = getPreviewDeviceType();
        const hasCustomClassName = hasBlockSupport(
            name,
            "customClassName",
            true
        );
        const isEligible = PremiumAnimation.allBlocks || isPremiumBlock(name);

        // Memoize the computed values
        const entranceAnimationId = useMemo(() => {
            const parts = clientId.split("-");
            return parts.length >= 5 ? parts[4] : clientId; // fallback
        }, [clientId]);

        const animationClass = useMemo(() => {
            return getAnimationClass(entranceAnimation, deviceType);
        }, [entranceAnimation, deviceType]);

        const sanitizedClassName = useMemo(() => {
            return className.replace(/pbg-animation-[a-zA-Z0-9]+/g, "").trim();
        }, [className]);

        const finalClassName = useMemo(() => {
            return sanitizedClassName
                ? `${sanitizedClassName} pbg-animation-${entranceAnimationId}`
                : `pbg-animation-${entranceAnimationId}`;
        }, [sanitizedClassName, entranceAnimationId]);

        useEffect(() => {
            if (!isEligible || !hasCustomClassName) {
                if (className !== sanitizedClassName) {
                    setAttributes({ className: sanitizedClassName });
                }
                return;
            }

            if (!animation || !animationClass) {
                if (className !== sanitizedClassName) {
                    setAttributes({ className: sanitizedClassName });
                }
                return;
            }

            const updates = {};

            if (className !== finalClassName) {
                updates.className = finalClassName;
            }

            if (entranceAnimation.clientId !== entranceAnimationId) {
                updates.entranceAnimation = {
                    ...entranceAnimation,
                    clientId: entranceAnimationId,
                };
            }

            if (Object.keys(updates).length > 0) {
                setAttributes(updates);
            }
        }, [
            animation,
            animationClass,
            entranceAnimationId,
            entranceAnimation.clientId,
            className,
            finalClassName,
            sanitizedClassName,
            isEligible,
            hasCustomClassName,
        ]);

        return <BlockEdit {...props} />;
    };
}, "withClientId");

addFilter(
    "editor.BlockEdit",
    "pbg/entrance-animation-client-id",
    withClientId,
    100001
);
