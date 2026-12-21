/**
 * Internal dependencies
 */
import Posts from "./Posts";

const GridPosts = (props) => {
    const { posts, attributes } = props;

    return (
        <div className="pbg-insta-feed-grid">
            <Posts posts={posts} attributes={attributes} />
        </div>
    );
};

export default GridPosts;
