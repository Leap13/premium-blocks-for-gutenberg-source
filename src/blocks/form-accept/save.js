import classnames from "classnames";
import { RichText, useBlockProps } from "@wordpress/block-editor";

export default function save(props) {
    const { attributes, className } = props;
    const {
        blockId,
        required,
        name,
        text,
        enablePrivacy,
        privacyLink,
        privacyLinkText,
        privacyTarget,
        privacyFollow
    } = attributes;

    const blockProps = useBlockProps.save({
        className: classnames(
            className,
            `premium-form-accept ${blockId}`,
            {
                "premium-form-field-required": required
            }
        ),
    });

    return (
        <div {...blockProps}>
            <div className="premium-form-field-wrap">
                {enablePrivacy && (
                    <RichText.Content
                        tagName="a"
                        value={privacyLinkText}
                        href={privacyLink || "#"}
                        target={privacyTarget ? "_blank" : "_self"}
                        className="premium-form-privacy-text"
                        rel={`noopener noreferrer ${privacyFollow ? 'nofollow' : ''}`}
                    />
                )}
                <div className="premium-form-accept-field">
                    <input
                        type="checkbox"
                        name={name}
                        className="premium-form-accept-input"
                    />
                    <RichText.Content
                        tagName="div"
                        value={text}
                        className="premium-form-accept-text premium-form-input-label"
                        id={name}
                    />
                </div>
            </div>
        </div>
    );
}