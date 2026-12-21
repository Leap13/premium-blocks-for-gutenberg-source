/**
 * WordPress dependencies
 */
import {
    Item as _Item,
    __experimentalItem as _ExperimentalItem,
    FlexItem,
    HStack as _HStack,
    __experimentalHStack as _ExperimentalHStack,
    Icon,
} from "@wordpress/components";
// Stable since WP 6.2/6.3; fall back to experimental on older WP6
const Item = _Item ?? _ExperimentalItem;
const HStack = _HStack ?? _ExperimentalHStack;

/**
 * Internal dependencies
 */
// Stable since WP 6.8; falls back to the experimental Navigator on 6.5 - 6.7.
import Navigator from "./navigator";

function GenericNavigationButton({ icon, children, ...props }) {
    return (
        <Item {...props}>
            {icon && (
                <HStack justify="flex-start">
                    <Icon
                        icon={icon}
                        size={24}
                        className={"premium-group-item-icon"}
                    />
                    <FlexItem>{children}</FlexItem>
                </HStack>
            )}
            {!icon && children}
        </Item>
    );
}

function NavigationButtonAsItem(props) {
    return <Navigator.Button as={GenericNavigationButton} {...props} />;
}

function NavigationBackButtonAsItem(props) {
    return <Navigator.BackButton as={GenericNavigationButton} {...props} />;
}

export { NavigationButtonAsItem, NavigationBackButtonAsItem };
