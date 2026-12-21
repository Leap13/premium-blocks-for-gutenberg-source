/**
 * Wordpress dependencies
 */
import {
    ItemGroup as _ItemGroup,
    __experimentalItemGroup as _ExperimentalItemGroup,
    CardBody,
    Card,
} from "@wordpress/components";
// Stable since WP 6.3; fall back to experimental on older WP6
const ItemGroup = _ItemGroup ?? _ExperimentalItemGroup;
import { __ } from "@wordpress/i18n";
import { color, typography, layout } from "@wordpress/icons";

/**
 * Internal dependencies
 */
import { NavigationButtonAsItem } from "../components/navigation-buttons";

const RootScreen = () => {
    return (
        <Card size="small">
            <CardBody>
                <ItemGroup>
                    <NavigationButtonAsItem
                        path="/colors"
                        aria-label={__(
                            "Colors",
                            "premium-blocks-for-gutenberg",
                        )}
                        icon={color}
                    >
                        {__("Colors", "premium-blocks-for-gutenberg")}
                    </NavigationButtonAsItem>
                    <NavigationButtonAsItem
                        icon={typography}
                        path={"/typography"}
                        aria-label={__(
                            "Typography styles",
                            "premium-blocks-for-gutenberg",
                        )}
                    >
                        {__("Typography", "premium-blocks-for-gutenberg")}
                    </NavigationButtonAsItem>
                    <NavigationButtonAsItem
                        icon={layout}
                        path={"/container-settings"}
                        aria-label={__(
                            "Layout",
                            "premium-blocks-for-gutenberg",
                        )}
                    >
                        {__("Layout", "premium-blocks-for-gutenberg")}
                    </NavigationButtonAsItem>
                </ItemGroup>
            </CardBody>
        </Card>
    );
};

export default RootScreen;
