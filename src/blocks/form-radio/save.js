import classnames from "classnames";
import { RichText, useBlockProps } from "@wordpress/block-editor";

export default function save(props) {
    const { attributes, className } = props;
    const {
        blockId,
        required,
        label,
        items,
        name
    } = attributes;

    const blockProps = useBlockProps.save({
        className: classnames(
            className,
            `premium-form-radio ${blockId}`,
            {
                "premium-form-field-required": required
            }
        ),
    });

    return (
        <div {...blockProps}>
            <div className="premium-form-field-wrap">
                <RichText.Content
                    tagName="label"
                    value={label}
                    className="premium-form-radio-label premium-form-input-label"
                    id={name}
                />
                <div className="premium-form-radio-items">
                    {items.length > 0 && items.map((item, index) => {
                        return (
                            <div
                                key={index}
                                className="premium-form-radio-item"
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                }}
                            >
                                <div className="premium-radio-item" style={{ display: "flex", alignItems: "center" }}>
                                    <div className="premium-radio-item-input-wrap">
                                        <input
                                            type="radio"
                                            value={item.value}
                                            name={name}
                                        />
                                        <span class="premium-radio-item-input-checkmark" />
                                    </div>
                                    <div className="premium-radio-item-label">
                                        {item.label}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    );
}