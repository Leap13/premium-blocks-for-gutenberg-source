/**
 * External depdencies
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

    const { blockId } = attributes;

    const INNER_BLOCKS_TEMPLATE = [["premium/button", {}]];

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    useBlockId(props, "premium-button-group");

    return (
        <Fragment>
            <Inspector attributes={attributes} setAttributes={setAttributes} />
            <div
                {...useBlockProps({
                    className: clsx(
                        className,
                        `premium-button-group ${blockId}`,
                    ),
                })}
                style={{
                    ...props.style,
                }}
            >
                <PBGCssLoader {...{ blockStyles }} />
                <div className={`premium-button-group_wrap`}>
                    <BlockContent blockProps={props}>
                        <InnerBlocks
                            template={INNER_BLOCKS_TEMPLATE}
                            templateLock={false}
                            allowedBlocks={["premium/button"]}
                        />
                    </BlockContent>
                </div>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
