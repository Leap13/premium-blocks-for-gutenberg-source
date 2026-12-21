import { memo } from "@wordpress/element";

const PBGCssLoader = ({ blockStyles }) => {
    return <style>{blockStyles}</style>;
};

export default memo(PBGCssLoader);
