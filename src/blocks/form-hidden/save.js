import classnames from "classnames";
import { useBlockProps } from "@wordpress/block-editor";

export default function save(props) {
    const { attributes, className } = props;
    const {
        blockId,
        name,
        value
    } = attributes;

    const blockProps = useBlockProps.save({
        className: classnames(
            className,
            `premium-form-hidden premium-form-hidden-save ${blockId}`
        ),
    });

    return (
        <div {...blockProps}>
            <input
                type="hidden"
                name={name}
                value={value}
            />
        </div>
    );
}