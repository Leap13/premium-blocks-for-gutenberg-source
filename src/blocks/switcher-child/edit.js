/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose } from "@wordpress/compose";
import { useSelect } from "@wordpress/data";
import { Fragment } from "@wordpress/element";
import {
    InnerBlocks,
    useBlockProps,
    store as blockEditorStore,
} from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import { addPreviewType, useBlockId } from "@pbg/components";
import { getPaddingCss, getMarginCss } from "@pbg/helpers";
import Inspector from "./inspector";

const CONTENT = [
    [
        "core/paragraph",
        {
            content: __(
                "Donec id elit non mi porta gravida at eget metus. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Cras mattis consectetur purus sit amet fermentum. Nullam id dolor id nibh ultricies vehicula ut id elit. Donec id elit non mi porta gravida at eget metus.",
            ),
        },
    ],
];

function Edit(props) {
    const { attributes, className, setAttributes, clientId, deviceType } =
        props;

    const { blockId, padding, margin } = attributes;

    const hasChildBlocks = useSelect(
        (select) => {
            const { getBlockOrder } = select(blockEditorStore);
            return getBlockOrder(clientId).length > 0;
        },
        [clientId],
    );

    useBlockId(props, "premium-switcher-child");

    return (
        <Fragment>
            <Inspector attributes={attributes} setAttributes={setAttributes} />
            <div
                {...useBlockProps({
                    className: clsx(
                        className,
                        `premium-switcher-child ${blockId}`,
                    ),
                })}
                style={{
                    ...props.style,
                    ...getPaddingCss(padding, deviceType),
                    ...getMarginCss(margin, deviceType),
                }}
            >
                <InnerBlocks
                    template={CONTENT}
                    templateLock={false}
                    renderAppender={
                        hasChildBlocks
                            ? undefined
                            : InnerBlocks.ButtonBlockAppender
                    }
                />
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
