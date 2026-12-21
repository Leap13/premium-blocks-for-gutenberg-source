/** External dependencies */
import clsx from "clsx";

function Button(props) {
    const {
        attributes: { showContent, excerptTypeLink, readMoreText, fullWidth },
    } = props;

    if (!showContent || !excerptTypeLink || !readMoreText) {
        return null;
    }

    return (
        <div className={"premium-blog-excerpt-link-wrap"}>
            <a
                className={clsx(
                    "premium-blog-excerpt-link wp-block-button__link",
                    {
                        "premium-blog-full-link": fullWidth,
                    },
                )}
            >
                {readMoreText}
            </a>
        </div>
    );
}

export default Button;
