/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * Wordpress dependencies
 */
import { compose } from "@wordpress/compose";
import { __ } from "@wordpress/i18n";
import { Fragment, useRef, useMemo } from "@wordpress/element";
import { useBlockProps, RichText } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import {
    GenIcon,
    FaIco,
    Ico,
    BlockContent,
    addPreviewType,
    PBGCssLoader,
    useBlockId,
} from "@pbg/components";
import { renderSVGIcon } from "@pbg/helpers";
import Inspector from "./inspector";
import LoadStyles from "./styling";

function Edit(props) {
    const {
        attributes,
        setAttributes,
        className,
        clientId,
        deviceType,
    } = props;

    const {
        blockId,
        rateTitle,
        selectedIcon,
        icons,
        rateScale,
        rateValue,
        svgUrl,
        ratingIcon,
        showTitle
    } = attributes;


    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    const SVGIcon = useMemo(() => renderSVGIcon(svgUrl), [svgUrl]);

    useBlockId(props, "premium-star-ratings");

    const RatingStars = ({ }) => {
        const stars = [];

        for (let i = 0; i < rateScale; i++) {
            const fillPercentage = Math.min(Math.max((rateValue - i) * 100, 0), 100);

            stars.push(<div className="premium-star-ratings-icon" key={i}>
                {"icon" === ratingIcon ?
                    <>
                        <GenIcon
                            className={`premium-icon-star-ratings premium-star-ratings-type premium-star-ratings-empty ${selectedIcon}`}
                            name={selectedIcon}
                            icon={
                                "fa" === selectedIcon.substring(0, 2)
                                    ? FaIco[selectedIcon]
                                    : Ico[selectedIcon]
                            }
                            strokeWidth={
                                "fe" === selectedIcon.substring(0, 2)
                                    ? icons[0].width
                                    : undefined
                            }
                        />
                        <GenIcon
                            className={`premium-icon-star-ratings premium-star-ratings-type premium-star-ratings-filled ${selectedIcon}`}
                            name={selectedIcon}
                            icon={
                                "fa" === selectedIcon.substring(0, 2)
                                    ? FaIco[selectedIcon]
                                    : Ico[selectedIcon]
                            }
                            strokeWidth={
                                "fe" === selectedIcon.substring(0, 2)
                                    ? (icons[0]?.width || 2)
                                    : undefined
                            }
                            style={{
                                clipPath: fillPercentage > 0 ? `inset(0 ${100 - fillPercentage}% 0 0)` : 'inset(0 100% 0 0)'
                            }}
                        />
                    </>
                    :
                    <> <div
                        id={`premium-star-ratings-svg-${blockId}`}
                        className="premium-star-ratings-svg-class premium-icon-star-ratings premium-star-ratings-empty"
                        data-src={svgUrl}
                    >
                        {SVGIcon}
                    </div>
                        <div
                            id={`premium-star-ratings-svg-${blockId}`}
                            className="premium-star-ratings-svg-class premium-icon-star-ratings premium-star-ratings-filled"
                            data-src={svgUrl}
                            style={{
                                clipPath: fillPercentage > 0 ? `inset(0 ${100 - fillPercentage}% 0 0)` : 'inset(0 100% 0 0)'
                            }}
                        >
                            {SVGIcon}
                        </div>
                    </>
                }
            </div>);
        }

        return <>{stars}</>;
    };

    return (
        <Fragment>
            <Inspector attributes={attributes} setAttributes={setAttributes} />
            <div
                {...useBlockProps({
                    className: clsx(
                        className,
                        `premium-star-ratings ${blockId}`,
                    ),
                })}
                style={{
                    ...props.style,
                }}
            >
                <PBGCssLoader {...{ blockStyles }} />
                <BlockContent blockProps={props}>
                    <div className="premium-star-ratings-container">
                        {showTitle && (
                            <RichText
                                tagName="span"
                                onChange={(newText) => setAttributes({ rateTitle: newText })}
                                placeholder={__(
                                    "Write a title...",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={rateTitle}
                                className="premium-star-ratings-title"
                            />
                        )}
                        <div className={`premium-star-ratings-icons`}>
                            <RatingStars />
                        </div>
                    </div>
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);