import classnames from "classnames";
import { RichText, useBlockProps } from "@wordpress/block-editor";

export default function save(props) {
    const { attributes, className } = props;
    const {
        blockId,
        required,
        label,
        value,
        defaultState,
        style,
        name
    } = attributes;

    const blockProps = useBlockProps.save({
        className: classnames(
            className,
            `premium-form-toggle ${blockId}`,
            {
                "premium-form-field-required": required
            }
        ),
    });

    return (
        <div {...blockProps}>
            <div className="premium-form-toggle-field premium-form-field-wrap">
                <label className="premium-form-switch">
                    <input type="checkbox" value={value} checked={defaultState} name={name} />
                    <span className={
                        classnames(
                            "premium-form-slider",
                            {
                                "rounded": style === "rounded",
                                "square": style === "square",
                            }
                        )
                    }></span>
                </label>
                <RichText.Content
                    tagName="label"
                    value={label}
                    className="premium-form-toggle-label premium-form-input-label"
                    id={name}
                />
            </div>
        </div>
    );
}