/**
 * External dependencies
 */

/**
 * WordPress dependencies
 */
import { PanelBody } from "@wordpress/components";
import { compose } from "@wordpress/compose";
import { withSelect, withDispatch } from "@wordpress/data";

function PremiumPanelBody({
    children,
    title,
    initialOpen = false,
    isOpened,
    toggleOpened,
    className = "",
    icon,
}) {
    return (
        <PanelBody
            title={title}
            initialOpen={initialOpen}
            onToggle={toggleOpened}
            opened={initialOpen ? true : isOpened}
            className={className}
            icon={icon}
        >
            {children}
        </PanelBody>
    );
}

export default compose([
    withSelect((select, ownProps) => {
        const initialOpen =
            undefined !== ownProps.initialOpen ? ownProps.initialOpen : false;
        const index = ownProps?.index ?? "";
        return {
            isOpened: select("pbg/data").isEditorPanelOpened(
                ownProps.panelName +
                    index +
                    select("core/block-editor").getSelectedBlockClientId()
            ),
        };
    }),
    withDispatch((dispatch, ownProps, { select }) => {
        const { getSelectedBlockClientId } = select("core/block-editor");
        const initialOpen =
            undefined !== ownProps.initialOpen ? ownProps.initialOpen : false;
        const index = ownProps?.index ?? "";

        return {
            toggleOpened: () => {
                dispatch("pbg/data").toggleEditorPanelOpened(
                    ownProps.panelName + index + getSelectedBlockClientId(),
                    initialOpen
                );
            },
        };
    }),
])(PremiumPanelBody);
