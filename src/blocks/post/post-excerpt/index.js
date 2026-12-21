function PostExcerpt({ post, attributes }) {
    const { showContent, displayPostExcerpt, excerptLen } = attributes;

    if (!showContent) {
        return null;
    }

    const getProcessedExcerpt = () => {
        const words = post.pbg_excerpt.split(" ");

        if (excerptLen >= words.length) {
            return post.pbg_excerpt;
        }

        return words.slice(0, excerptLen).join(" ") + " ...";
    };

    if (displayPostExcerpt === "Post Excerpt" && post.pbg_excerpt) {
        return (
            <p
                className="premium-blog-post-content"
                dangerouslySetInnerHTML={{ __html: getProcessedExcerpt() }}
            />
        );
    }

    if (displayPostExcerpt === "Post Full Content") {
        const fullContent = post.content?.rendered?.trim() || "";
        if (fullContent) {
            return (
                <div
                    className="premium-blog-post-content"
                    dangerouslySetInnerHTML={{ __html: fullContent }}
                />
            );
        }
    }
}

export default PostExcerpt;
