import classnames from "classnames";
import { RichText, useBlockProps, InnerBlocks } from "@wordpress/block-editor";

export default function save(props) {
    const { attributes, className } = props;
    const {
        blockId,
        buttonText,
        buttonSize,
        enableRecaptcha,
        recaptchaVersion,
        recaptchaV2SiteKey,
        recaptchaV3SiteKey,
    } = attributes;

    const siteKey =
        recaptchaVersion === "v2" ? recaptchaV2SiteKey : recaptchaV3SiteKey;
    return (
        <div
            {...useBlockProps.save({
                className: classnames(className, `premium-form ${blockId}`),
            })}
        >
            <form className={`premium-form-container`} data-form-id={blockId}>
                <InnerBlocks.Content />
                {enableRecaptcha && (
                    <div className="premium-form-recaptcha">
                        <div
                            className="g-recaptcha"
                            data-sitekey={siteKey}
                        ></div>
                    </div>
                )}
                <div className="premium-form-submit-wrap">
                    <button
                        className={`premium-button wp-block-button__link premium-button__${buttonSize} premium-form-submit`}
                        type="submit"
                    >
                        <RichText.Content tagName="span" value={buttonText} />
                    </button>
                </div>
            </form>
        </div>
    );
}
