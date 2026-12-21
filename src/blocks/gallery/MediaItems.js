/**
 * WordPress dependencies
 */
import { Fragment, memo } from "@wordpress/element";
/**
 * Internal dependencies
 */
import MediaItem from "./MediaItem";

function MediaItems(props) {
    const { mediaList, attributes, displayedData = [] } = props;

    return (
        <Fragment>
            {mediaList.length > 0 &&
                mediaList.map((post, index) => {
                    const isVisible = displayedData.some(
                        (item) => item?.media?.id === post?.media?.id,
                    );
                    return (
                        <MediaItem
                            key={index}
                            index={index}
                            item={post}
                            attributes={attributes}
                            isVisible={isVisible}
                        />
                    );
                })}
        </Fragment>
    );
}

export default memo(MediaItems);
