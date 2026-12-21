/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import apiFetch from '@wordpress/api-fetch';
import { addQueryArgs } from '@wordpress/url';

/**
 * External dependencies
 */
import Async from 'react-select/async';


const PostTypeSelect = ({ postType, value, onChange }) => {
    const loadPosts = async (text) => {
        const type = postType === 'post' ? 'posts' : 'pages';
        const posts = await apiFetch({
            path: addQueryArgs(`/wp/v2/${type}`, {
                search: text,
                per_page: 10,
            }),
        });

        return posts;
    }

    const loadOptions = (searchText) => {
        return loadPosts(searchText).then((posts) => {
            return posts.map((post) => ({
                label: post.title.rendered || post.title.raw,
                value: post.id,
            }));
        });
    };

    return (
        <Async
            isMulti
            defaultOptions
            cacheOptions={false}
            loadOptions={loadOptions}
            placeholder={__('Select posts...', 'premium-blocks-for-gutenberg')}
            onChange={(posts) => {
                onChange(posts);
            }}
            value={value}
        />
    );
};

export default PostTypeSelect;