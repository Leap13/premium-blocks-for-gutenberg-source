/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { withFilters } from "@wordpress/components";
import { forwardRef } from "@wordpress/element";

const BlockContent = forwardRef((props, ref) => {
    const { extraContent = [], className, children } = props;
    const classes = clsx("pbg-content-wrap", className, props.className);

    return (
        <div className={classes} ref={ref}>
            {[children, ...extraContent]}
        </div>
    );
});

export default withFilters("pbg.BlockContent")(BlockContent);
