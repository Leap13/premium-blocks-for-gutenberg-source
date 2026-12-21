/**
 * External dependencies
 */
import clsx from "clsx";
/**
 * WordPress dependencies
 */
import { useBlockProps, InnerBlocks } from "@wordpress/block-editor";
/**
 * Internal dependencies
 */
import { Icons } from "@pbg/components";

export default function save({ attributes }) {
    const {
        blockId,
        enableFitToScreen,
        enableFullScreenWidth,
        enableMenu,
        menuItems,
        menuPosition,
        enableDots,
        navDots,
        dotsHorizontalPosition,
        dotsVerticalPosition,
        dotsStyle,
        enableDotsTooltip,
        itemsNumber,
        enableArrows,
        arrowsPosition,
        arrowsIcon,
        scrollEffect,
        navigationEntranceAnimation,
        navigationEntranceAnimationDuration,
        hideDotsOn,
        hideMenuOn,
        hideArrowsOn,
    } = attributes;

    const blockProps = useBlockProps.save({
        className: clsx(blockId, `pbg-one-page-scroll-effect-${scrollEffect}`, {
            alignfull: enableFitToScreen,
            "alignfull alignfull-only":
                !enableFitToScreen && enableFullScreenWidth,
        }),
    });

    const innerData = {};

    if (scrollEffect !== "default") {
        innerData["data-animation"] = scrollEffect;
    }

    return (
        <div {...blockProps}>
            {enableDots && (
                <div
                    className={clsx(
                        "pbg-one-page-scroll-dots",
                        dotsHorizontalPosition,
                        dotsVerticalPosition,
                        dotsStyle,
                        "pbg-one-page-scroll-dots-hide",
                        {
                            "dots-hidden-desktop": hideDotsOn.Desktop,
                            "dots-hidden-tablet": hideDotsOn.Tablet,
                            "dots-hidden-mobile": hideDotsOn.Mobile,
                        },
                    )}
                >
                    <ul
                        className={`pbg-one-page-scroll-dots-list ${navigationEntranceAnimation} animated-${navigationEntranceAnimationDuration}`}
                    >
                        {enableDots &&
                            Array(itemsNumber)
                                .fill()
                                .map((__, index) => (
                                    <li
                                        key={index}
                                        className="pbg-one-page-scroll-dot"
                                        data-menuanchor={`${blockId}-${index}`}
                                    >
                                        <div className="pbg-one-page-scroll-dot__inner">
                                            <span></span>
                                        </div>
                                        {enableDotsTooltip &&
                                            navDots[index]?.tooltip && (
                                                <div className="pbg-one-page-scroll-dot__tooltip">
                                                    {navDots[index]?.tooltip}
                                                </div>
                                            )}
                                    </li>
                                ))}
                    </ul>
                </div>
            )}
            {enableMenu && (
                <ul
                    className={clsx(
                        `pbg-one-page-scroll-menu-list pbg-one-page-scroll-dots-hide ${menuPosition}`,
                        {
                            "menu-hidden-desktop": hideMenuOn.Desktop,
                            "menu-hidden-tablet": hideMenuOn.Tablet,
                            "menu-hidden-mobile": hideMenuOn.Mobile,
                        },
                    )}
                >
                    {menuItems?.map((item, index) => (
                        <li
                            key={index}
                            className="pbg-one-page-scroll-menu-item"
                            data-menuanchor={`${blockId}-${index}`}
                        >
                            {item.label}
                        </li>
                    ))}
                </ul>
            )}
            {enableArrows && (
                <div
                    className={clsx(
                        `pbg-one-page-scroll-arrows pbg-one-page-scroll-dots-hide ${arrowsPosition}`,
                        {
                            "arrows-hidden-desktop": hideArrowsOn.Desktop,
                            "arrows-hidden-tablet": hideArrowsOn.Tablet,
                            "arrows-hidden-mobile": hideArrowsOn.Mobile,
                        },
                    )}
                >
                    <span className="arrow-top">{Icons[arrowsIcon]}</span>
                    <span className="arrow-bottom">
                        {Icons[arrowsIcon.replace("Top", "Bottom")]}
                    </span>
                </div>
            )}
            <div className="pbg-one-page-scroll__inner" {...innerData}>
                <InnerBlocks.Content />
            </div>
        </div>
    );
}
