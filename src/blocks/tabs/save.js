/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import {
    RichText,
    useBlockProps,
    useInnerBlocksProps,
} from "@wordpress/block-editor";
import { Fragment } from "@wordpress/element";
/**
 * Internal dependencies
 */
import { renderSVGIcon } from "@pbg/helpers";
import { GenIcon, FaIco, Ico } from "@pbg/components";

export default function save(props) {
    const {
        blockId,
        autoChange,
        delayTime,
        tabActiveFront,
        showTitle,
        showIcon,
        showSubtitle,
        iconPosition,
        titleTabs,
        tabsTypes,
        tabStyle,
        tabsLayout,
        stretchTabs,
        accordionTabs,
        accordionTabsDevices,
        animationTime,
    } = props.attributes;

    let accordionClass = "";

    accordionTabsDevices.map((device) => {
        return (accordionClass = accordionClass.concat(
            ` premium-accordion-tabs-${device}`
        ));
    });
    const blockProps = useBlockProps.save({
        className: clsx(
            blockId,
            `premium-blocks-tabs  premium-tabs-icon-${iconPosition} premium-tabs-style-${tabStyle}`,
            `premium-tabs-${tabsTypes}  ${accordionTabs ? accordionClass : ""}`
        ),
    });
    const innerBlocksProps = useInnerBlocksProps.save({
        className: "premium-tabs-content",
    });

    return (
        <div
            {...blockProps}
            data-autochange={`${autoChange}`}
            data-delaytime={delayTime}
            data-active={tabActiveFront}
            data-duration={animationTime}
        >
            <div className={`premium-tabs-nav ${tabsTypes}`}>
                <ul
                    className={` premium-tabs-nav-list premium-tabs-${tabsTypes}`}
                    style={{
                        flexWrap: tabsLayout,
                    }}
                >
                    {titleTabs.map((_, index) => (
                        <Fragment key={index}>
                            <li
                                key={index}
                                className={`premium-tabs-nav-list-item  ${
                                    index === tabActiveFront
                                        ? "active"
                                        : "inactive"
                                } ${
                                    stretchTabs && tabsTypes === "horizontal"
                                        ? " premium-stretch-tab-item"
                                        : ""
                                } `}
                                id={`premium-tabs__tab${index}`}
                                data-iconType={
                                    titleTabs[index]?.icon?.iconTypeSelect
                                }
                            >
                                <a
                                    className={`premium-tab-link`}
                                    style={{
                                        flexDirection: iconPosition,
                                    }}
                                    href={`#premium-accordion-content-${index}`}
                                    data-tab={index}
                                    role="tab"
                                >
                                    {showIcon && (
                                        <Fragment>
                                            {titleTabs[index]?.icon
                                                ?.iconTypeSelect === "icon" && (
                                                <GenIcon
                                                    className={`premium-icon premium-icon-type ${titleTabs[index]?.icon?.selectedIcon}`}
                                                    name={
                                                        titleTabs[index]?.icon
                                                            ?.selectedIcon
                                                    }
                                                    icon={
                                                        "fa" ===
                                                        titleTabs[
                                                            index
                                                        ]?.icon?.selectedIcon.substring(
                                                            0,
                                                            2
                                                        )
                                                            ? FaIco[
                                                                  titleTabs[
                                                                      index
                                                                  ]?.icon
                                                                      ?.selectedIcon
                                                              ]
                                                            : Ico[
                                                                  titleTabs[
                                                                      index
                                                                  ]?.icon
                                                                      ?.selectedIcon
                                                              ]
                                                    }
                                                />
                                            )}
                                            {titleTabs[index]?.icon
                                                ?.iconTypeSelect == "img" &&
                                                titleTabs[index]?.icon
                                                    ?.imageURL && (
                                                    <img
                                                        src={
                                                            titleTabs[index]
                                                                ?.icon?.imageURL
                                                        }
                                                        className={`wp-image-${titleTabs[index]?.icon?.imageID}`}
                                                        alt={
                                                            titleTabs[index]
                                                                ?.icon?.alt
                                                        }
                                                        width={
                                                            titleTabs[index]
                                                                ?.icon
                                                                ?.imgTagWidth
                                                        }
                                                        height={
                                                            titleTabs[index]
                                                                ?.icon
                                                                ?.imgTagHeight
                                                        }
                                                        loading="lazy"
                                                    />
                                                )}
                                            {titleTabs[index]?.icon
                                                ?.iconTypeSelect === "svg" && (
                                                <div
                                                    id={`premium-tabs-svg-premium-tabs__tab${index}`}
                                                    className="premium-tabs-svg-class"
                                                    data-src={
                                                        titleTabs[index]?.icon
                                                            ?.svgUrl
                                                    }
                                                >
                                                    {renderSVGIcon(
                                                        titleTabs[index]?.icon
                                                            ?.svgUrl
                                                    )}
                                                </div>
                                            )}
                                            {titleTabs[index]?.icon
                                                ?.lottieURl &&
                                                "lottie" ===
                                                    titleTabs[index]?.icon
                                                        ?.iconTypeSelect &&
                                                titleTabs[index]?.icon
                                                    ?.iconTypeSelect ==
                                                    "lottie" && (
                                                    <span
                                                        className="premium-icon premium-lottie-animation"
                                                        data-loop={
                                                            titleTabs[index]
                                                                ?.icon?.loop
                                                        }
                                                        data-lottieurl={`${titleTabs[index]?.icon?.lottieURl}`}
                                                        data-reverse={
                                                            titleTabs[index]
                                                                ?.icon
                                                                ?.reversedir
                                                        }
                                                        data-trigger={"none"}
                                                    ></span>
                                                )}
                                        </Fragment>
                                    )}
                                    <div className="premium-tab-title-container">
                                        {showTitle && (
                                            <RichText.Content
                                                className={`premium-tab-title`}
                                                tagName={"p"}
                                                value={
                                                    titleTabs[index] &&
                                                    titleTabs[index].text
                                                        ? titleTabs[index].text
                                                        : ""
                                                }
                                            />
                                        )}
                                        {showSubtitle && (
                                            <RichText.Content
                                                className={`premium-tab-desc`}
                                                tagName={"p"}
                                                value={
                                                    titleTabs[index] &&
                                                    titleTabs[index].desc
                                                        ? titleTabs[index].desc
                                                        : ""
                                                }
                                            />
                                        )}
                                    </div>
                                </a>
                                <div className={"active-line"}></div>
                            </li>
                            {accordionTabs && (
                                <li
                                    class="premium-accordion-tab-content inactive "
                                    id={`premium-accordion-content-${index}`}
                                ></li>
                            )}
                        </Fragment>
                    ))}
                </ul>
            </div>
            <div className={`premium-content-wrap premium-tabs-${tabsTypes}`}>
                <div {...innerBlocksProps} />
            </div>
        </div>
    );
}
