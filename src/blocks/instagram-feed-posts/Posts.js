/**
 * WordPress dependencies
 */
import { memo } from "@wordpress/element";

/**
 * Internal dependencies
 */
import Post from "./Post";

const Posts = memo((props) => {
    const { posts, attributes } = props;

    return (
        <>
            {posts.length > 0 &&
                posts.map((post, index) => (
                    <Post key={index} post={post} attributes={attributes} />
                ))}
        </>
    );
});

export default Posts;
