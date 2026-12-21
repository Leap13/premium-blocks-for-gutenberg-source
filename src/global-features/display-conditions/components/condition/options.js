/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';

export let types = [
    {
        label: __('System', 'premium-blocks-for-gutenberg'),
        options: [
            { label: __('Browser', 'premium-blocks-for-gutenberg'), value: 'browser' },
            { label: __('Operating System', 'premium-blocks-for-gutenberg'), value: 'operating_system' },
        ],
    },
    {
        label: __('Date & Time', 'premium-blocks-for-gutenberg'),
        options: [
            { label: __('Day', 'premium-blocks-for-gutenberg'), value: 'day' },
            { label: __('Date', 'premium-blocks-for-gutenberg'), value: 'date' },
            { label: __('Date Range', 'premium-blocks-for-gutenberg'), value: 'date_range' },
            { label: __('Time Range', 'premium-blocks-for-gutenberg'), value: 'time_range' },
        ],
    },
    {
        label: __('User', 'premium-blocks-for-gutenberg'),
        options: [
            { label: __('Location', 'premium-blocks-for-gutenberg'), value: 'ip_location' },
            { label: __('Login Status', 'premium-blocks-for-gutenberg'), value: 'login_status' },
            { label: __('Role', 'premium-blocks-for-gutenberg'), value: 'user_role' },
            { label: __('Returning Visitor', 'premium-blocks-for-gutenberg'), value: 'return_visitor' },
        ],
    },
    {
        label: __('Other', 'premium-blocks-for-gutenberg'),
        options: [
            { label: __('Site Language', 'premium-blocks-for-gutenberg'), value: 'lang' },
        ],
    },
    {
        label: __('Post/Page', 'premium-blocks-for-gutenberg'),
        options: [
            { label: __('Post', 'premium-blocks-for-gutenberg'), value: 'post' },
            { label: __('Post Type', 'premium-blocks-for-gutenberg'), value: 'post_type' },
            { label: __('Post Format', 'premium-blocks-for-gutenberg'), value: 'post_format' },
            { label: __('Page', 'premium-blocks-for-gutenberg'), value: 'page' },
            { label: __('Website Static Pages', 'premium-blocks-for-gutenberg'), value: 'static_page' },
        ],
    }
];


export const getTypeLabel = (type) => {
    const typeOption = types.find((item) => {
        return item.options.find((option) => option.value === type);
    });

    if (!typeOption) {
        return typeOptions[0].options[0].label;
    }

    const option = typeOption.options.find((option) => option.value === type);

    return option.label;
};

export const getTypeOptionItem = (type) => {
    const typeOption = types.find((item) => {
        return item.options.find((option) => option.value === type);
    });

    if (!typeOption) {
        return typeOptions[0].options[0];
    }

    const option = typeOption.options.find((option) => option.value === type);

    return option;
};

const { postTypes, languages, roles: userRoles } = pbgDisplayConditions;

export let typeOptions = {
    browser: [
        { label: __('Opera', 'premium-blocks-for-gutenberg'), value: 'opera' },
        { label: __('Microsoft Edge', 'premium-blocks-for-gutenberg'), value: 'edge' },
        { label: __('Google Chrome', 'premium-blocks-for-gutenberg'), value: 'chrome' },
        { label: __('Safari', 'premium-blocks-for-gutenberg'), value: 'safari' },
        { label: __('Mozilla Firefox', 'premium-blocks-for-gutenberg'), value: 'firefox' }
    ],
    operating_system: [
        { label: __('Windows', 'premium-blocks-for-gutenberg'), value: 'windows' },
        { label: __('Mac OS', 'premium-blocks-for-gutenberg'), value: 'mac_os' },
        { label: __('Linux', 'premium-blocks-for-gutenberg'), value: 'linux' },
        { label: __('iPhone', 'premium-blocks-for-gutenberg'), value: 'iphone' },
        { label: __('iPad', 'premium-blocks-for-gutenberg'), value: 'ipad' },
        { label: __('Android', 'premium-blocks-for-gutenberg'), value: 'android' },
        { label: __('OpenBSD', 'premium-blocks-for-gutenberg'), value: 'open_bsd' },
        { label: __('QNX', 'premium-blocks-for-gutenberg'), value: 'qnx' },
    ],
    day: [
        { label: __('Monday', 'premium-blocks-for-gutenberg'), value: 'monday' },
        { label: __('Tuesday', 'premium-blocks-for-gutenberg'), value: 'tuesday' },
        { label: __('Wednesday', 'premium-blocks-for-gutenberg'), value: 'wednesday' },
        { label: __('Thursday', 'premium-blocks-for-gutenberg'), value: 'thursday' },
        { label: __('Friday', 'premium-blocks-for-gutenberg'), value: 'friday' },
        { label: __('Saturday', 'premium-blocks-for-gutenberg'), value: 'saturday' },
        { label: __('Sunday', 'premium-blocks-for-gutenberg'), value: 'sunday' },
    ],
    login_status: [
        { label: __('Logged In', 'premium-blocks-for-gutenberg'), value: 'logged_in' },
    ],
    return_visitor: [
        { label: __('Returning Visitor', 'premium-blocks-for-gutenberg'), value: 'returning_visitor' },
    ],
    post_format: [
        { label: __('Standard', 'premium-blocks-for-gutenberg'), value: 'standard' },
        { label: __('Aside', 'premium-blocks-for-gutenberg'), value: 'aside' },
        { label: __('Chat', 'premium-blocks-for-gutenberg'), value: 'chat' },
        { label: __('Gallery', 'premium-blocks-for-gutenberg'), value: 'gallery' },
        { label: __('Link', 'premium-blocks-for-gutenberg'), value: 'link' },
        { label: __('Image', 'premium-blocks-for-gutenberg'), value: 'image' },
        { label: __('Quote', 'premium-blocks-for-gutenberg'), value: 'quote' },
        { label: __('Status', 'premium-blocks-for-gutenberg'), value: 'status' },
        { label: __('Video', 'premium-blocks-for-gutenberg'), value: 'video' },
        { label: __('Audio', 'premium-blocks-for-gutenberg'), value: 'audio' },
    ],
    static_page: [
        { label: __('Home', 'premium-blocks-for-gutenberg'), value: 'home' },
        { label: __('Front Page', 'premium-blocks-for-gutenberg'), value: 'front_page' },
        { label: __('Blog Page', 'premium-blocks-for-gutenberg'), value: 'blog_page' },
        { label: __('Search Page', 'premium-blocks-for-gutenberg'), value: 'search_page' },
        { label: __('404 Page', 'premium-blocks-for-gutenberg'), value: '404_page' },
    ],
    post_type: [...postTypes],
    time_zone: [
        { label: __('Local Time', 'premium-blocks-for-gutenberg'), value: 'local' },
        { label: __('Server Timezone', 'premium-blocks-for-gutenberg'), value: 'server' },
    ],
    lang: [...languages],
    user_role: [...userRoles],
}