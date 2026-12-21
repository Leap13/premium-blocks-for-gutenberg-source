const icons = {};

icons.vertical_top = (
    <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        xmlns="http://www.w3.org/2000/svg"
    >
        <g transform="translate(1)" fill="none">
            <rect className="cls-1" x="4" y="4" width="6" height="12" rx="1" />
            <path
                className="premium-svg-stroke"
                d="M0 1h14"
                strokeWidth="2"
                strokeLinecap="square"
            />
        </g>
    </svg>
);
icons.vertical_middle = (
    <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        xmlns="http://www.w3.org/2000/svg"
    >
        <g fill="none">
            <g transform="translate(1 1)">
                <rect className="cls-1" x="4" width="6" height="14" rx="1" />
                <path
                    d="M0 7h2"
                    className="premium-svg-stroke"
                    strokeWidth="2"
                    strokeLinecap="square"
                />
            </g>
            <path
                d="M13 8h2"
                className="premium-svg-stroke"
                strokeWidth="2"
                strokeLinecap="square"
            />
        </g>
    </svg>
);
icons.vertical_bottom = (
    <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        xmlns="http://www.w3.org/2000/svg"
    >
        <g transform="translate(1)" fill="none">
            <rect className="cls-1" x="4" width="6" height="12" rx="1" />
            <path
                d="M0 15h14"
                className="premium-svg-stroke"
                strokeWidth="2"
                strokeLinecap="square"
            />
        </g>
    </svg>
);

export default icons;
