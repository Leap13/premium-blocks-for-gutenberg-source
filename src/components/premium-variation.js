/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { Placeholder, Button } from "@wordpress/components";

// Create our own variation picker
const PremiumVariation = (props) => {
    const {
        icon,
        name,
        label = __(`${name} Variations`), // Dev note: no text domain here since this will use WP's translation.
        instructions = __(
            `Variations mean different layouts for the ${name}. Select the one that suits you.`,
        ), // Dev note: no text domain here since this will use WP's translation.
        variations,
        onSelect,
        onSelectBack,
        allowSkip,
        value = { name: "" },
    } = props;

    const classes = clsx("block-editor-block-variation-picker", {
        "has-many-variations": variations.length > 4,
    });

    return (
        <div className="premium-variation-picker">
            <Placeholder
                icon={icon}
                label={label}
                instructions={instructions}
                className={classes}
            >
                {/* eslint-disable jsx-a11y/no-redundant-roles */}
                <ul
                    className="block-editor-block-variation-picker__variations"
                    role="list"
                    aria-label={__("Block variations")} // Dev note: no text domain here since this will use WP's translation.
                >
                    {variations.map((variation) => (
                        <li key={variation.name}>
                            <input
                                key={variation.name}
                                className={clsx(
                                    "premium-variation-picker-radio-input",
                                    {
                                        checked: value.name === variation.name,
                                    },
                                )}
                                type="radio"
                                value={variation.name}
                                checked={
                                    value.name === variation.name ? true : false
                                }
                                onChange={() => onSelect(variation)}
                                onClick={() => onSelect(variation)}
                                style={{
                                    display: "none",
                                }}
                            />
                            <Button
                                variant="secondary"
                                icon={variation.pickerIcon || variation.icon}
                                iconSize={48}
                                isSecondary
                                onClick={() => onSelect(variation)}
                                className={clsx(
                                    "block-editor-block-variation-picker__variation",
                                    {
                                        "is-premium": variation.isPremium,
                                    },
                                )}
                                label={
                                    variation.description ||
                                    variation.pickerTitle ||
                                    variation.title
                                }
                            />
                        </li>
                    ))}
                </ul>
                {/* eslint-enable jsx-a11y/no-redundant-roles */}
                {allowSkip && (
                    <div className="block-editor-block-variation-picker__skip">
                        <Button variant="link" onClick={() => onSelectBack()}>
                            {
                                __(
                                    "Close",
                                ) /* Dev note: no text domain here since this will use WP's translation. */
                            }
                        </Button>
                    </div>
                )}
            </Placeholder>
        </div>
    );
};

export default PremiumVariation;
