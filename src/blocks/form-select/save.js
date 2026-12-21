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
            `premium-form-select ${blockId}`,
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
                    className="premium-form-select-label premium-form-input-label"
                    id={name}
                />
                <select name={name} className="premium-form-select-field">
                    {items.length > 0 && items.map((item, index) => {
                        return (
                            <option
                                key={index}
                                value={item.value}
                            >
                                {item.label}
                            </option>
                        );
                    })}
                </select>
            </div>
        </div>
    );
}