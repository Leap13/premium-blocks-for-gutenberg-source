/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { useBlockProps } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import { filterJsCss, renderSVGIcon } from "@pbg/helpers";
import { GenIcon, FaIco, Ico } from "@pbg/components";

const save = (props) => {
    const { className } = props;

    const {
        blockId,
        selectedIcon,
        urlCheck,
        link,
        target,
        containerBorder,
        containerShadow,
        iconTypeSelect,
        svgUrl,
        follow,
    } = props.attributes;

    const renderContent = () => (
        <div className={`premium-icon-content`}>
            {"icon" === iconTypeSelect && (
                <GenIcon
                    className={`premium-icon premium-icon-type ${selectedIcon}`}
                    name={selectedIcon}
                    icon={
                        "fa" === selectedIcon.substring(0, 2)
                            ? FaIco[selectedIcon]
                            : Ico[selectedIcon]
                    }
                    style={filterJsCss({
                        cursor: urlCheck ? "pointer" : "default",
                    })}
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
        </div>
    );

    return (
        <div
            {...useBlockProps.save({
                className: clsx(
                    className,
                    `premium-svg-draw premium-icon__container ${blockId}`,
                ),
            })}
            data-icontype={iconTypeSelect}
            id={blockId}
        >
            <div
                className={`premium-icon-container premium-icon-class-css`}
                style={filterJsCss({
                    borderStyle: containerBorder.borderType,
                    borderColor: containerBorder.borderColor,
                    boxShadow: `${containerShadow.horizontal}px ${containerShadow.vertical}px ${containerShadow.blur}px ${containerShadow.color} ${containerShadow.position}`,
                })}
            >
                {urlCheck && link ? (
                    <a
                        className={`premium-icon__link`}
                        href={urlCheck ? link : ""}
                        rel={`noopener noreferrer ${follow ? "nofollow" : ""}`}
                        target={target ? "_blank" : "_self"}
                    >
                        {renderContent()}
                    </a>
                ) : (
                    renderContent()
                )}
            </div>
        </div>
    );
};

export default save;
