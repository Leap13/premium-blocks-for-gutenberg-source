/**
 * WordPress dependencies
 */
import { Fragment } from "@wordpress/element";
/**
 * Internal dependencies
 */
import { Ico, FaIco, GenIcon } from "@pbg/components";

export const render_image_caption = (item) => {
    if (!item) return null;

    const title =
        item?.getFromMedia && item?.media ? item.media.title : item?.imgTitle;

    const description =
        item?.getFromMedia && item?.media
            ? item.media.description
            : item?.imgDesc;

    if (!title && !description) return null;

    return (
        <div className="premium-gallery-caption">
            {title && <span className="premium-gallery-img-name">{title}</span>}
            {description && (
                <p className="premium-gallery-img-desc">{description}</p>
            )}
        </div>
    );
};

// Helper function to get the appropriate icon
const getIcon = (iconName) => {
    return iconName.startsWith("fa") ? FaIco[iconName] : Ico[iconName];
};

export const render_icons = (
    item,
    enableLightbox,
    lightBoxIcon,
    linksIcon,
    wholeLightbox,
    isEditor,
) => {
    // Early return if no conditions are met
    if (!enableLightbox && (!item?.imageLinkUrl || item?.imageLink)) {
        return null;
    }

    const lightboxProps =
        !isEditor && enableLightbox ? { "data-fslightbox": "gallery" } : {};

    // Render lightbox icon
    const renderLightboxIcon = () => {
        if (!enableLightbox || wholeLightbox) return null;

        return (
            <a
                className="premium-gallery-magnific-image premium-gallery-img-icon"
                {...lightboxProps}
                href={!isEditor ? item?.media?.url : undefined}
                rel="nofollow"
            >
                <GenIcon
                    className={`premium-image-gallery-icon ${lightBoxIcon}`}
                    name={lightBoxIcon}
                    icon={getIcon(lightBoxIcon)}
                />
            </a>
        );
    };

    // Render link icon
    const renderLinkIcon = () => {
        if (!item?.imageLinkUrl || item?.imageLink) return null;

        const relAttributes = isEditor
            ? "noopener noreferrer"
            : `noopener noreferrer${item?.imageLinkFollow ? " nofollow" : ""}`;

        return (
            <a
                className="premium-gallery-img-link premium-gallery-img-icon"
                href={!isEditor ? item.imageLinkUrl : undefined}
                rel={relAttributes}
                target={!isEditor && item?.imageLinkTarget ? "_blank" : "_self"}
            >
                <GenIcon
                    className={`premium-image-gallery-icon ${linksIcon}`}
                    name={linksIcon}
                    icon={getIcon(linksIcon)}
                />
            </a>
        );
    };

    return (
        <Fragment>
            {renderLinkIcon()}
            {renderLightboxIcon()}
        </Fragment>
    );
};
