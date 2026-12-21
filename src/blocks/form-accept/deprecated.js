import classnames from "classnames";
import { RichText, useBlockProps } from "@wordpress/block-editor";

const newAttributes_2_1_54 = {
    "blockId": {
        "type": "string"
    },
    "required": {
        "type": "boolean",
        "default": false
    },
    "name": {
        "type": "string"
    },
    "text": {
        "type": "string",
        "default": "I have read and agree to the Privacy Policy."
    },
    "enablePrivacy": {
        "type": "boolean",
        "default": false
    },
    "privacyLink": {
        "type": "string",
        "default": ""
    },
    "privacyLinkText": {
        "type": "string",
        "default": "Privacy Policy"
    },
    "privacyTarget": {
        "type": "boolean",
        "default": false
    },
    "privacyFollow": {
        "type": "boolean",
        "default": false
    }
}
const deprecatedContent = [
    {
        attributes: newAttributes_2_1_54,
        isEligible: (attributes) => {
            return (
                typeof attributes.privacyFollow === "boolean",
                typeof attributes.privacyTarget === "boolean"
            )
        },
        migrate: (attributes) => {
            let newAttributes = {
                privacyFollow: false,
                privacyTarget: attributes?.privacyTarget == '_self' ? false : true
            }
            return Object.assign(attributes, newAttributes)
        },
        save: (props) => {
            const { attributes, className } = props;
            const {
                blockId,
                required,
                name,
                text,
                enablePrivacy,
                privacyLink,
                privacyLinkText,
                privacyTarget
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
                                target={privacyTarget}
                                className="premium-form-privacy-text"
                                rel="noopener noreferrer"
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
    },
];

export default deprecatedContent;