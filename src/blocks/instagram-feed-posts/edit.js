/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose } from "@wordpress/compose";
import { useMemo, Fragment } from "@wordpress/element";
import { useBlockProps } from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import { addPreviewType, PBGCssLoader, useBlockId } from "@pbg/components";
import Render from "./Render";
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

    const blockProps = useBlockProps({
        className: clsx(blockId, className),
    });

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    useBlockId(props, "premium-instagram-feed-posts");

    return (
        <Fragment>
            <Inspector attributes={attributes} setAttributes={setAttributes} />
            <div
                {...blockProps}
                style={{
                    ...props.style,
                }}
            >
                <PBGCssLoader {...{ blockStyles }} />
                <Render
                    attributes={attributes}
                    deviceType={deviceType}
                    posts={posts}
                />
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
