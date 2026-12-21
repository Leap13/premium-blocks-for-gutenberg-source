/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose } from "@wordpress/compose";
import { useEffect, useMemo, Fragment } from "@wordpress/element";
import {
    useBlockProps,
    useInnerBlocksProps,
    store as blockEditorStore,
} from "@wordpress/block-editor";
import { useSelect, useDispatch } from "@wordpress/data";

/**
 * Internal dependencies
 */
import { addPreviewType, PBGCssLoader, useBlockId } from "@pbg/components";
import Inspector from "./inspector";
import LoadStyles from "./styling";

function Edit(props) {
    const {
        attributes,
        setAttributes,
        clientId,
        deviceType,
        context,
        className,
    } = props;
    const { blockId } = attributes;

    const { posts = {} } = context;

    const INNER_BLOCKS_TEMPLATE = [
        [
            "premium/image",
            {
                url: PremiumBlocksSettings.defaultAuthImg,
                disableOptimole: true,
                imageBorder: {
                    borderColor: "var(--pbg-global-color4, #e1e1e1)",
                    borderType: "solid",
                    borderWidth: {
                        Desktop: {
                            top: 2,
                            right: 2,
                            bottom: 2,
                            left: 2,
                        },
                    },
                },
                imgHeight: {
                    Desktop: 50,
                    unit: {
                        Desktop: "px",
                    },
                },
                imgWidth: {
                    Desktop: 50,
                    unit: {
                        Desktop: "px",
                    },
                },
            },
        ],
        [
            "premium/text",
            {
                text: `${posts?.data?.[0]?.username || ""}`,
                margin: {
                    Desktop: {
                        left: "10",
                    },
                    unit: {
                        Desktop: "px",
                    },
                },
            },
        ],
        [
            "premium/button",
            {
                btnLink: `https://instagram.com/${posts?.data?.[0]?.username || ""
                    }`,
                btnText: __("Follow Me", "premium-blocks-for-gutenberg"),
                optionsLock: {
                    link: true,
                    align: true,
                },
            },
        ],
    ];

    const { updateBlockAttributes } = useDispatch(blockEditorStore);

    // Get block clientId and children
    const innerBlockClientIds = useSelect(
        (select) => select(blockEditorStore).getBlockOrder(clientId),
        [clientId],
    );

    const blockProps = useBlockProps({
        className: clsx(blockId, "pbg-insta-feed-header", className),
        style: {
            ...props.style,
        },
    });

    const { children, ...innerBlocksProps } = useInnerBlocksProps(blockProps, {
        template: INNER_BLOCKS_TEMPLATE,
        templateLock: true,
        allowedBlocks: ["premium/image", "premium/button"],
    });

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    useBlockId(props, "premium-instagram-feed-header");

    // Update image, username, and button link in child blocks when posts changes
    useEffect(() => {
        if (!innerBlockClientIds || !Array.isArray(innerBlockClientIds)) return;

        const username = posts?.data?.[0]?.username || posts?.username || "";
        const profilePicture = posts?.profile_picture_url || "";

        // Update the image block (first block) with the account profile picture
        const imageBlockId = innerBlockClientIds[0];
        if (imageBlockId && profilePicture) {
            updateBlockAttributes(imageBlockId, {
                url: profilePicture,
                disableOptimole: true,
            });
        }

        // Find the premium/text block (should be the second block in template)
        const textBlockId = innerBlockClientIds[1];
        if (textBlockId) {
            updateBlockAttributes(textBlockId, { text: username });
        }
        // Also update the button link (third block)
        const buttonBlockId = innerBlockClientIds[2];
        if (buttonBlockId) {
            updateBlockAttributes(buttonBlockId, {
                btnLink: `https://instagram.com/${username}`,
            });
        }
    }, [posts?.profile_picture_url, posts?.data?.[0]?.username, posts?.username, innerBlockClientIds]);


    return (
        <Fragment>
            <Inspector attributes={attributes} setAttributes={setAttributes} />
            <div {...innerBlocksProps}>
                <PBGCssLoader {...{ blockStyles }} />
                {children}
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
