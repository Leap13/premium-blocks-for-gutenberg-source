/**
 * WordPress dependencies
 */
import { __ } from "@wordpress/i18n";
import { decodeEntities } from "@wordpress/html-entities";

function PostTitle({ attributes, post }) {
    const { level: Tag, displayPostTitle } = attributes;

    if (!displayPostTitle || !post?.title?.rendered) {
        return null;
    }

    const renderedTitle = decodeEntities(post.title.rendered?.trim());

    return <Tag className="premium-blog-entry-title">{renderedTitle}</Tag>;
}

export default PostTitle;
