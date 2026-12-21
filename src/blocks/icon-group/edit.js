/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { Fragment, useMemo } from "@wordpress/element";
import { useBlockProps, InnerBlocks } from "@wordpress/block-editor";
import { compose } from "@wordpress/compose";
/**
 * Internal dependencies
 */
import { BlockContent, addPreviewType, PBGCssLoader, useBlockId } from "@pbg/components";
import Inspector from "./inspector";
import LoadStyles from "./styling";

function Edit(props) {
    const { attributes, setAttributes, className, clientId, deviceType } =
        props;

    const { blockId, groupAlign } = attributes;

    const INNER_BLOCKS_TEMPLATE = [
        [
            "premium/icon",
            {
                selectedIcon: "fa_facebook-f",
            },
        ],
        [
            "premium/icon",
            {
                selectedIcon: "fa_instagram",
            },
        ],
        [
            "premium/icon",
            {
                selectedIcon: "fa_twitter",
            },
        ],
    ];

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    useBlockId(props, "premium-icon-group");

    return (
        <Fragment>
            <Inspector {...{ attributes, setAttributes }} />
            <div
                {...useBlockProps({
                    className: clsx(className, `premium-icon-group ${blockId}`),
                })}
                style={{
                    ...props.style,
                }}
            >
                <PBGCssLoader {...{ blockStyles }} />
                <BlockContent blockProps={props}>
                    <div
                        className={`premium-icon-group-container premium-icon-group-${groupAlign}`}
                    >
                        <InnerBlocks
                            template={INNER_BLOCKS_TEMPLATE}
                            templateLock={false}
                            allowedBlocks={["premium/icon"]}
                        />
                    </div>
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
