/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { RichText, useBlockProps } from "@wordpress/block-editor";

const save = (props) => {
    const { className } = props;
    const {
        blockId,
        increment,
        time,
        delay,
        prefix,
        suffix,
        suffixStyles,
        prefixStyles,
    } = props.attributes;

    const blockProps = useBlockProps.save({
        className: clsx("premium-counter", blockId, className),
    });

    return (
        <div {...blockProps}>
            <div className="premium-countup__desc">
                {prefix && (
                    <RichText.Content
                        className="premium-countup__prefix"
                        tagName="p"
                        value={prefixStyles[0].prefixTxt}
                    />
                )}
                <RichText.Content
                    className="premium-countup__increment"
                    value={`${increment}`}
                    tagName="p"
                    data-interval={time}
                    data-delay={delay}
                    data-target={increment}
                />
                {suffix && (
                    <RichText.Content
                        className="premium-countup__suffix"
                        value={suffixStyles[0].suffixTxt}
                        tagName="p"
                    />
                )}
            </div>
        </div>
    );
};

export default save;
