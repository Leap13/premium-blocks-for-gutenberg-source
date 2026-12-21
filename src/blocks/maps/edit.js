/**
 * External dependencies
 */
import clsx from "clsx";
import { APIProvider } from "@vis.gl/react-google-maps";
/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { compose } from "@wordpress/compose";
import { Fragment, useMemo } from "@wordpress/element";
import { useBlockProps } from "@wordpress/block-editor";
import { Placeholder, ExternalLink } from "@wordpress/components";

/**
 * Internal dependencies
 */
import { BlockContent, addPreviewType, PBGCssLoader, useBlockId } from "@pbg/components";
import PBG_Block_Icons from "../../../assets/icons/block-icons";
import MapView from "./MapView";
import Inspector from "./inspector";
import LoadStyles from "./styling";

const ADMIN_URL =
    PremiumBlocksSettings.admin_url + "admin.php?page=pb_panel&path=settings";
const API_KEY = PremiumBlocksSettings.googleMaps.apiKey || "";
const USE_JS_API = PremiumBlocksSettings.googleMaps.useJsApi || false;

function Edit(props) {
    const { attributes, setAttributes, className, clientId, deviceType } =
        props;

    const { blockId, centerLat, centerLng, zoom, mapType } = attributes;

    const blockStyles = useMemo(
        () => LoadStyles(attributes, deviceType),
        [attributes, deviceType],
    );

    useBlockId(props, "premium-map");

    const blockProps = useBlockProps({
        className: clsx(className, `premium-maps ${blockId}`),
        draggable: false,
        style: {
            ...props.style,
        },
    });

    const mapEmbedQueryParams = {
        key: API_KEY,
        q: `${parseFloat(centerLat)},${parseFloat(centerLng)}`,
        center: `${parseFloat(centerLat)},${parseFloat(centerLng)}`,
        zoom,
        maptype: mapType,
    };

    if (!API_KEY) {
        return (
            <div {...blockProps}>
                <Placeholder
                    icon={PBG_Block_Icons.maps}
                    label={__("Google Maps", "premium-blocks-for-gutenberg")}
                    className="pbg-placeholder"
                >
                    <div>
                        {__(
                            "Premium Maps requires an API key. Please add your API key from ",
                            "premium-blocks-for-gutenberg",
                        )}
                        <ExternalLink
                            className="pbg-placeholder-link"
                            href={ADMIN_URL}
                            target="_blank"
                        >
                            here
                        </ExternalLink>
                        {"."}
                    </div>
                </Placeholder>
            </div>
        );
    }

    return (
        <Fragment>
            <Inspector attributes={attributes} setAttributes={setAttributes} />
            <div {...blockProps}>
                <PBGCssLoader {...{ blockStyles }} />
                <BlockContent blockProps={props}>
                    <p
                        style={{
                            fontSize: "16px",
                            lineHeight: 1.5,
                            color: "#64748b",
                            textAlign: "center",
                            padding: "10px",
                            backgroundColor: "#f9fafb",
                            border: "2px dashed #e5e7eb",
                            margin: "0",
                            userSelect: "none",
                        }}
                    >
                        Click here to select the block.
                    </p>
                    {USE_JS_API ? (
                        <APIProvider apiKey={API_KEY} version="weekly">
                            <MapView attributes={attributes} />
                        </APIProvider>
                    ) : (
                        <div className="premium-map-container">
                            <iframe
                                loading="lazy"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                src={
                                    `https://www.google.com/maps/embed/v1/place?` +
                                    new URLSearchParams(
                                        mapEmbedQueryParams,
                                    ).toString()
                                }
                            ></iframe>
                        </div>
                    )}
                </BlockContent>
            </div>
        </Fragment>
    );
}
export default compose(addPreviewType)(Edit);
