import { useSelect, dispatch } from "@wordpress/data";

export const getPreviewDeviceType = () => {
    const { deviceType } = useSelect((select) => {
        return {
            deviceType:
                select("core/editor")?.getDeviceType() ||
                // getDeviceType is stable in WP7; fall back to experimental for WP6
                (select("core/edit-post")?.getDeviceType?.() ??
                    select("core/edit-post")?.__experimentalGetPreviewDeviceType?.()) ||
                "Desktop",
        };
    }, []);

    return deviceType;
};

export const setPreviewDeviceType = (newDevice) => {
    // setDeviceType is stable in WP7; fall back to experimental for WP6
    const setDevice =
        dispatch("core/editor")?.setDeviceType ||
        dispatch("core/edit-post")?.setDeviceType ||
        dispatch("core/edit-post")?.__experimentalSetPreviewDeviceType;

    if (!setDevice || typeof setDevice !== "function") return;

    setDevice(newDevice);
};

// HOC it recieve a block and return the same block with deviceType prop
export const addPreviewType = (ChildComponent) => {
    const blockWithPreviewType = (props) => {
        return (
            <ChildComponent {...props} deviceType={getPreviewDeviceType()} />
        );
    };

    return blockWithPreviewType;
};
