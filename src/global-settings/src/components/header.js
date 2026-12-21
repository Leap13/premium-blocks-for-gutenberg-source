/**
 * WordPress dependencies
 */
import {
    HStack as _HStack,
    __experimentalHStack as _ExperimentalHStack,
    VStack as _VStack,
    __experimentalVStack as _ExperimentalVStack,
    Spacer as _Spacer,
    __experimentalSpacer as _ExperimentalSpacer,
    Heading as _Heading,
    __experimentalHeading as _ExperimentalHeading,
    View as _View,
    __experimentalView as _ExperimentalView,
} from "@wordpress/components";
// Stable since WP 6.2; fall back to experimental on older WP6
const HStack = _HStack ?? _ExperimentalHStack;
const VStack = _VStack ?? _ExperimentalVStack;
const Spacer = _Spacer ?? _ExperimentalSpacer;
const Heading = _Heading ?? _ExperimentalHeading;
const View = _View ?? _ExperimentalView;

/**
 * Internal dependencies
 */
// Stable since WP 6.8; falls back to the experimental Navigator on 6.5 - 6.7.
import Navigator from "./navigator";
import { isRTL, __ } from "@wordpress/i18n";
import { chevronRight, chevronLeft } from "@wordpress/icons";

function ScreenHeader({ title, description }) {
    return (
        <VStack spacing={0}>
            <View>
                <Spacer marginBottom={0} paddingX={4} paddingY={3}>
                    <HStack spacing={2}>
                        <Navigator.BackButton
                            style={
                                // TODO: This style override is also used in ToolsPanelHeader.
                                // It should be supported out-of-the-box by Button.
                                { minWidth: 24, padding: 0 }
                            }
                            icon={isRTL() ? chevronRight : chevronLeft}
                            size="small"
                            aria-label={__(
                                "Navigate to the previous view",
                                "premium-blocks-for-gutenberg",
                            )}
                        />
                        <Spacer>
                            <Heading level={5}>{title}</Heading>
                        </Spacer>
                    </HStack>
                </Spacer>
            </View>
            {description && (
                <p className="premium-group-header-description">
                    {description}
                </p>
            )}
        </VStack>
    );
}

export default ScreenHeader;
