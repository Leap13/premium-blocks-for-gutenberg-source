/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";

/**
 * Internal dependencies
 */
import {
    AdvancedPanel,
    PBGAdvancedSelectControl,
    PBGSelectControl,
    PBGRangeControl,
} from "@pbg/components";
import { filterEmptyAttributes } from "@pbg/helpers";
import { entranceAnimationDefaults } from "../../../helpers/defaults";

export const getAnimationClass = (entranceAnimation, deviceType) => {
    const animation = entranceAnimation?.animation;

    if (animation?.[deviceType] === "none") {
        return "";
    }

    if (!animation?.[deviceType] || animation?.[deviceType] === "") {
        return (
            (deviceType === "Mobile" &&
                (animation?.Tablet || animation?.Desktop)) ||
            (deviceType === "Tablet" && animation?.Desktop) ||
            animation?.Desktop ||
            ""
        );
    }
    return animation?.[deviceType] || "";
};

const EntranceAnimation = ({ value, onChange, deviceType }) => {
    const { animation, duration, delay, curve } = value;

    const changeHandler = (newVal) => {
        const newValue = { ...value, ...newVal };
        let filteredValue = filterEmptyAttributes(newValue);
        if (!filteredValue.hasOwnProperty("animation"))
            filteredValue = entranceAnimationDefaults;
        onChange(filteredValue);
    };

    const options = [
        {
            label: "None",
            value: "none",
        },
        {
            label: "Fading",
            options: [
                { label: "Fade In", value: "pbg-fade-in" },
                { label: "Fade In Down", value: "pbg-fade-in-down" },
                { label: "Fade In Left", value: "pbg-fade-in-left" },
                { label: "Fade In Right", value: "pbg-fade-in-right" },
                { label: "Fade In Up", value: "pbg-fade-in-up" },
            ],
        },
        {
            label: "Zooming",
            options: [
                { label: "Zoom In", value: "pbg-zoom-in" },
                { label: "Zoom In Down", value: "pbg-zoom-in-down" },
                { label: "Zoom In Left", value: "pbg-zoom-in-left" },
                { label: "Zoom In Right", value: "pbg-zoom-in-right" },
                { label: "Zoom In Up", value: "pbg-zoom-in-up" },
            ],
        },
        {
            label: "Bouncing",
            options: [
                { label: "Bounce In", value: "pbg-bounce-in" },
                { label: "Bounce In Down", value: "pbg-bounce-in-down" },
                { label: "Bounce In Left", value: "pbg-bounce-in-left" },
                { label: "Bounce In Right", value: "pbg-bounce-in-right" },
                { label: "Bounce In Up", value: "pbg-bounce-in-up" },
            ],
        },
        {
            label: "Sliding",
            options: [
                { label: "Slide In Down", value: "pbg-slide-in-down" },
                { label: "Slide In Left", value: "pbg-slide-in-left" },
                { label: "Slide In Right", value: "pbg-slide-in-right" },
                { label: "Slide In Up", value: "pbg-slide-in-up" },
            ],
        },
        {
            label: "Rotating",
            options: [
                { label: "Rotate In", value: "pbg-rotate-in" },
                {
                    label: "Rotate In Down Left",
                    value: "pbg-rotate-in-down-left",
                },
                {
                    label: "Rotate In Down Right",
                    value: "pbg-rotate-in-down-right",
                },
                { label: "Rotate In Up Left", value: "pbg-rotate-in-up-left" },
                {
                    label: "Rotate In Up Right",
                    value: "pbg-rotate-in-up-right",
                },
            ],
        },
        {
            label: "Attention Seekers",
            options: [
                { label: "Bounce", value: "pbg-bounce" },
                { label: "Flash", value: "pbg-flash" },
                { label: "Pulse", value: "pbg-pulse" },
                { label: "Rubber Band", value: "pbg-rubber-band" },
                { label: "Shake", value: "pbg-shake" },
                { label: "Head Shake", value: "pbg-head-shake" },
                { label: "Swing", value: "pbg-swing" },
                { label: "Tada", value: "pbg-tada" },
                { label: "Wobble", value: "pbg-wobble" },
                { label: "Jello", value: "pbg-jello" },
            ],
        },
        {
            label: "Light Speed",
            options: [{ label: "Light Speed In", value: "pbg-light-speed-in" }],
        },
        {
            label: "Specials",
            options: [{ label: "Roll In", value: "pbg-roll-in" }],
        },
    ];
    return (
        <AdvancedPanel
            title={__("Entrance Animation", "premium-blocks-for-gutenberg")}
            className="premium-panel-body"
            panelName={"pbg-animation-general"}
        >
            <PBGAdvancedSelectControl
                value={animation}
                label={__("Animation", "premium-blocks-for-gutenberg")}
                options={options}
                onChange={(option) => changeHandler({ animation: option })}
            />
            {animation?.[deviceType] && animation?.[deviceType] !== "none" && (
                <>
                    <PBGSelectControl
                        label={__("Easing", "premium-blocks-for-gutenberg")}
                        value={curve}
                        onChange={(newValue) =>
                            changeHandler({ curve: newValue })
                        }
                        options={[
                            { value: "ease-in-out", label: "ease-in-out" },
                            { value: "ease", label: "ease" },
                            { value: "ease-in", label: "ease-in" },
                            { value: "ease-out", label: "ease-out" },
                            { value: "linear", label: "linear" },
                        ]}
                    />
                    <PBGRangeControl
                        label={__("Duration", "premium-blocks-for-gutenberg")}
                        value={duration}
                        onChange={(newValue) =>
                            changeHandler({ duration: newValue })
                        }
                        defaultValue={1000}
                        max={10000}
                        step={1}
                    />
                    <PBGRangeControl
                        label={__("Delay", "premium-blocks-for-gutenberg")}
                        value={delay}
                        onChange={(newValue) =>
                            changeHandler({ delay: newValue })
                        }
                        max={10000}
                        step={1}
                    />
                </>
            )}
        </AdvancedPanel>
    );
};

export default EntranceAnimation;
