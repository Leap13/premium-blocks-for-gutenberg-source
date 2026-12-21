/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * Wordpress dependencies
 */
import { useBlockProps, RichText } from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import { filterJsCss } from "@pbg/helpers";
import { GenIcon, FaIco, Ico } from "@pbg/components";

const save = (props) => {
    const { className } = props;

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
    } = props.attributes;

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
                        className={`premium-star-ratings-svg-class-${blockId} premium-icon-star-ratings premium-star-ratings-empty`}
                        data-src={svgUrl}
                    >
                    </div>
                        <div
                            id={`premium-star-ratings-svg-${blockId}`}
                            className={`premium-star-ratings-svg-class-${blockId} premium-icon-star-ratings premium-star-ratings-filled`}
                            data-src={svgUrl}
                            style={{
                                clipPath: fillPercentage > 0 ? `inset(0 ${100 - fillPercentage}% 0 0)` : 'inset(0 100% 0 0)'
                            }}
                        >
                        </div>
                    </>
                }
            </div>);
        }

        return <>{stars}</>;
    };

    return (
        <div
            {...useBlockProps.save({
                className: clsx(
                    className,
                    `premium-star-ratings ${blockId}`,
                ),
            })}
            id={blockId}
            data-ratingIcon={ratingIcon}
        >
            <div className="premium-star-ratings-container">
                {showTitle && (
                    <RichText.Content
                        tagName="span"
                        value={rateTitle}
                        className="premium-star-ratings-title"
                    />
                )}
                <div className={`premium-star-ratings-icons`}>
                    <RatingStars />
                </div>
            </div>
        </div>
    );
};

export default save;