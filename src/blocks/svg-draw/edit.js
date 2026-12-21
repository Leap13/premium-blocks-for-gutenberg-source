/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useBlockProps } from "@wordpress/block-editor";
import { useMemo, Fragment } from "@wordpress/element";
import { compose } from "@wordpress/compose";
/**
 * Internal dependencies
 */
import {
    GenIcon,
    FaIco,
    Ico,
    BlockContent,
    IconContentWrap,
    addPreviewType,
    PBGCssLoader,
    useBlockId,
} from "@pbg/components";
import { renderSVGIcon } from "@pbg/helpers";
import Inspector from "./inspector";
import LoadStyles from "./styling";

function Edit(props) {
    const { attributes, setAttributes, className, clientId, deviceType } =
        props;

    const { blockId, selectedIcon, svgUrl, iconTypeSelect, svgDraw } =
        attributes;

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    useBlockId(props, "premium-svg-draw");

    return (
        <Fragment>
            <Inspector attributes={attributes} setAttributes={setAttributes} />
            <div
                {...useBlockProps({
                    className: clsx(
                        className,
                        `premium-svg-draw premium-icon__container ${blockId}`,
                    ),
                })}
                style={{
                    ...props.style,
                }}
            >
                <PBGCssLoader blockStyles={blockStyles} />
                <BlockContent blockProps={props}>
                    <div
                        className={clsx(`premium-icon-container pbg-draw-svg`)}
                    >
                        <IconContentWrap
                            attributes={{
                                blockId,
                                svgUrl,
                                svgDraw,
                                iconTypeSelect,
                                selectedIcon,
                            }}
                            deviceType={deviceType}
                        >
                            {"icon" === iconTypeSelect && (
                                <GenIcon
                                    className={`premium-icon premium-icon-type ${selectedIcon}`}
                                    name={selectedIcon}
                                    icon={
                                        "fa" === selectedIcon.substring(0, 2)
                                            ? FaIco[selectedIcon]
                                            : Ico[selectedIcon]
                                    }
                                />
                            )}
                            {"svg" === iconTypeSelect && (
                                <div
                                    id={`premium-icon-svg-${blockId}`}
                                    className="premium-icon-svg-class"
                                    data-src={svgUrl}
                                >
                                    {renderSVGIcon(svgUrl)}
                                </div>
                            )}
                        </IconContentWrap>
                    </div>
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
