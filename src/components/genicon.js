/**
 * External dependencies
 */
import PropTypes from "prop-types";

/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { createElement } from "@wordpress/element";

/**
 * Internal dependencies
 */
import { FontAwesomeEnabled } from "../../assets/js/minified/settings.min.js";

const walkChildren = (children) => {
    return children.map((child, idx) => {
        const { nE, aBs: attribsMap, children: gchildren = null } = child;

        //fill, stroke
        const attribs = Object.keys(attribsMap)
            .filter(
                (key) =>
                    key !== "fill" &&
                    key !== "stroke" &&
                    attribsMap[key] !== "none",
            )
            .reduce((partial, key) => {
                //partial[camelcase(key)] = attribsMap[key];
                partial[key] = attribsMap[key];
                return partial;
            }, {});
        //special case, it has fill and stroke at the same time
        let merge = {};
        if (attribsMap.fill === "none" && attribsMap.stroke) {
            merge = { fill: "none", stroke: "currentColor" };
        }
        return createElement(
            nE,
            { key: idx, ...attribs, ...merge },
            gchildren === null ? gchildren : walkChildren(gchildren),
        );
    });
};

export const GenIcon = (props) => {
    const { style, className, icon, name, htmltag, onClick, ...others } = props;
    const type = name.substring(0, 2);
    const lineIcon = type && "fe" == type ? true : false;
    const fill = lineIcon ? "none" : "currentColor";
    const strokeWidth = lineIcon ? 2 : undefined;
    const stroke = lineIcon ? "currentColor" : undefined;
    const strokeLinecap = lineIcon ? "round" : undefined;
    const strokeLinejoin = lineIcon ? "round" : undefined;
    const HtmlTagOut = htmltag ? htmltag : "div";
    const setting_url =
        PremiumBlocksSettings.admin_url +
        "admin.php?page=pb_panel&path=settings";

    return (
        <HtmlTagOut
            style={{
                display: "inline-flex",
                justifyContent: "center",
                alignItems: "center",
                ...style,
            }}
            className={`${className} icon-type-${type}`}
            onClick={onClick}
        >
            {(type === "fe" || type === "ic") && 1 != FontAwesomeEnabled ? (
                <p className={`premium-icon__alert`}>
                    {__(
                        "Please Enable Font Awesome Icons from ",
                        "premium-blocks-for-gutenberg",
                    )}{" "}
                    <a target="_blank" href={setting_url}>
                        {__("Plugin settings", "premium-blocks-for-gutenberg")}
                    </a>
                </p>
            ) : (
                <svg
                    style={{ display: "inline-block", verticalAlign: "middle" }}
                    viewBox={!props.icon ? "0 0 24 24" : props.icon.vB}
                    height={props.size ? props.size : "24"}
                    width={props.size ? props.size : "24"}
                    fill={fill}
                    stroke={stroke}
                    xmlns={
                        props.xmlns ? props.xmlns : "http://www.w3.org/2000/svg"
                    }
                    strokeWidth={strokeWidth}
                    strokeLinecap={strokeLinecap}
                    strokeLinejoin={strokeLinejoin}
                >
                    {props.title ? <title>{props.title}</title> : null}
                    {props.icon && walkChildren(props.icon.cD)}
                </svg>
            )}
        </HtmlTagOut>
    );
};

GenIcon.propTypes = {
    icon: PropTypes.object.isRequired,
    size: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    style: PropTypes.object,
    className: PropTypes.string,
};

export default GenIcon;
