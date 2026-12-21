import { filterEmptyAttributes } from "@pbg/helpers";

const attributes = {
    style: {
        type: "string",
        default: "classic",
    },
    variation: {
        type: "object",
        default: {},
    },
    showVariation: {
        type: "boolean",
        default: true,
    },
    plusColor: {
        type: "string",
    },
    borderedColor: {
        type: "string",
    },
    align: {
        type: "object",
        default: {
            Desktop: "left",
            Tablet: "left",
            Mobile: "left",
        },
    },
    blockId: {
        type: "string",
    },
    columns: {
        type: "object",
        default: {
            Desktop: 2,
            Tablet: 2,
            Mobile: 1,
        },
    },
    rowGap: {
        type: "object",
        default: {
            Desktop: "15",
            Tablet: "",
            Mobile: "",
            unit: "px",
        },
    },
    columnGap: {
        type: "object",
        default: {
            Desktop: "15",
            Tablet: "",
            Mobile: "",
            unit: "px",
        },
    },
    newTab: {
        type: "boolean",
        default: false,
    },
    equalHeight: {
        type: "boolean",
        default: false,
    },
    currentPost: {
        type: "boolean",
        default: false,
    },
    query: {
        type: "object",
        default: {
            perPage: 3,
            pages: 0,
            offset: 0,
            postType: "post",
            order: "desc",
            orderBy: "date",

            author: [],
            search: "",
            exclude: [],
            sticky: true,
        },
    },
    categoryFilterRule: {
        type: "string",
        default: "'IN'",
    },
    authorFilterRule: {
        type: "string",
        default: "author__in",
    },
    postFilterRule: {
        type: "string",
        default: "post__not_in",
    },
    categories: {
        type: "array",
        default: [],
    },
    postFilter: {
        type: "string",
        default: "Default",
    },
    ContainerBackground: {
        type: "string",
        default: "",
    },
    boxShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    border: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
            },
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
            },
        },
    },
    margin: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: "px",
        },
    },
    padding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: "px",
        },
    },
    contentBackground: {
        type: "string",
        default: "",
    },
    contentBoxShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    contentBoxMargin: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: "px",
        },
    },
    contentPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: "px",
        },
    },
    displayPostTitle: {
        type: "boolean",
        default: true,
    },
    level: {
        type: "string",
        default: "h2",
    },
    titleTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            textDecoration: "none",
            textTransform: "none",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
        },
    },
    titleColor: {
        type: "string",
    },
    titleHoverColor: {
        type: "string",
    },
    titleBottomSpacing: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
            unit: "px",
        },
    },
    hideDesktop: {
        type: "boolean",
        default: "",
    },
    hideTablet: {
        type: "boolean",
        default: "",
    },
    hideMobile: {
        type: "boolean",
        default: "",
    },
    advancedBorder: {
        type: "boolean",
        default: false,
    },
    advancedBorderValue: {
        type: "string",
    },
    postDisplaytext: {
        type: "string",
        default: "No post found!",
    },
    showAuthor: {
        type: "boolean",
        default: true,
    },
    showDate: {
        type: "boolean",
        default: true,
    },
    showCategories: {
        type: "boolean",
        default: true,
    },
    showComments: {
        type: "boolean",
        default: true,
    },
    metaSeparator: {
        type: "string",
        default: "dot",
    },
    metaTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            textDecoration: "none",
            textTransform: "none",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
        },
    },
    metaColor: {
        type: "string",
    },
    metaHoverColor: {
        type: "string",
    },
    sepColor: {
        type: "string",
    },
    hoverEffect: {
        type: "string",
        default: "zoomin",
    },
    height: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
            unit: "px",
        },
    },
    displayPostImage: {
        type: "boolean",
        default: true,
    },
    thumbnail: {
        type: "string",
        default: "cover",
    },
    imageSize: {
        type: "string",
        default: "large",
    },
    filter: {
        type: "object",
        default: {
            contrast: "100",
            blur: "0",
            bright: "100",
            saturation: "100",
            hue: "0",
        },
    },
    Hoverfilter: {
        type: "object",
        default: {
            contrast: "100",
            blur: "0",
            bright: "100",
            saturation: "100",
            hue: "0",
        },
    },
    colorOverlay: {
        type: "string",
        default: "",
    },
    shapeBottom: {
        type: "object",
        default: {
            openShape: 0,
            color: "",
            shapeType: "bottom",
            width: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "%",
            },
            height: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            flipShapeDivider: false,
            invertShapeDivider: true,
            front: false,
        },
    },
    showContent: {
        type: "boolean",
        default: true,
    },
    displayPostExcerpt: {
        type: "string",
        default: "Post Excerpt",
    },
    excerptType: {
        type: "string",
        default: "Dots",
    },
    excerptLen: {
        type: "number",
        default: 25,
    },
    fullWidth: {
        type: "boolean",
        default: false,
    },
    readMoreText: {
        type: "string",
        default: "Read More",
    },
    contentTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            textDecoration: "none",
            textTransform: "none",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
        },
    },
    color: {
        type: "string",
    },
    contentColor: {
        type: "string",
        default: "",
    },
    btnTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            textDecoration: "none",
            textTransform: "none",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
        },
    },
    buttonSpacing: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
            unit: "px",
        },
    },
    buttonColor: {
        type: "string",
        default: "",
    },
    buttonBackground: {
        type: "string",
    },
    buttonhover: {
        type: "string",
        default: "",
    },
    hoverBackground: {
        type: "string",
    },
    btnBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
            },
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
            },
        },
    },
    btnBorderHover: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
            },
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
            },
        },
    },
    btnPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: "px",
        },
    },
    Autoplay: {
        type: "boolean",
        default: true,
    },
    slideToScroll: {
        type: "number",
        default: "1",
    },
    autoplaySpeed: {
        type: "number",
        default: "2000",
    },
    centerMode: {
        type: "number",
        default: false,
    },
    slideSpacing: {
        type: "number",
        default: "5",
    },
    navigationDots: {
        type: "boolean",
        default: true,
    },
    navigationArrow: {
        type: "boolean",
        default: true,
    },
    arrowPosition: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
        },
    },
    pauseOnHover: {
        type: "boolean",
        default: true,
    },
    infiniteLoop: {
        type: "boolean",
        default: true,
    },
    dotsColor: {
        type: "string",
    },
    dotsActiveColor: {
        type: "string",
    },
    arrowColor: {
        type: "string",
    },
    arrowSize: {
        type: "number",
    },
    arrowBack: {
        type: "string",
    },
    arrowBorderRadius: {
        type: "number",
    },
    arrowPadding: {
        type: "number",
    },
    "pauseOnHover ": {
        type: "boolean",
        default: true,
    },
    verticalAlign: {
        type: "object",
        default: {
            Desktop: "flex-end",
            Tablet: "flex-end",
            Mobile: "flex-end",
        },
    },
    authorImg: {
        type: "boolean",
        default: true,
    },
    authorImgPosition: {
        type: "number",
    },
    overlayEffect: {
        type: "string",
        default: "framed",
    },
    catColor: {
        type: "string",
    },
    hoverCatColor: {
        type: "string",
    },
    backCat: {
        type: "string",
    },
    backHoverCat: {
        type: "string",
    },
    catBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
            },
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
            },
        },
    },
    catTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            textDecoration: "none",
            textTransform: "none",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
        },
    },
    pageLimit: {
        type: "number",
        default: 5,
    },
    showPrevNext: {
        type: "boolean",
        default: true,
    },
    prevString: {
        type: "string",
        default: "Previous Page",
    },
    nextString: {
        type: "string",
        default: "Next Page",
    },
    paginationPosition: {
        type: "object",
        default: {
            Desktop: "left",
            Tablet: "left",
            Mobile: "left",
        },
    },
    paginationTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            textTransform: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            textDecoration: "",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
        },
    },
    paginationColor: {
        type: "string",
        default: "",
    },
    paginationHoverColor: {
        type: "string",
        default: "",
    },
    paginationActiveColor: {
        type: "string",
        default: "",
    },
    paginationBackColor: {
        type: "string",
        default: "",
    },
    paginationHoverback: {
        type: "string",
        default: "",
    },
    paginationActiveBack: {
        type: "string",
        default: "",
    },
    paginationBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
            },
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
            },
        },
    },
    paginationHoverBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
            },
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
            },
        },
    },
    paginationActiveBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
            },
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
            },
        },
    },
    paginationMargin: {
        type: "object",
        default: {
            Desktop: {
                top: "15",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: "px",
        },
    },
    paginationPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: "px",
        },
    },
};

const deprecatedAttributes_2_2_14 = {
    style: {
        type: "string",
        default: "classic",
    },
    cover: {
        type: "string",
        default: "",
    },
    variation: {
        type: "object",
        default: {},
    },
    showVariation: {
        type: "boolean",
        default: true,
    },
    plusColor: {
        type: "string",
        default: "",
    },
    borderedColor: {
        type: "string",
        default: "",
    },
    align: {
        type: "object",
        default: {
            Desktop: "left",
            Tablet: "left",
            Mobile: "left",
        },
    },

    blockId: {
        type: "string",
    },
    columns: {
        type: "object",
        default: {
            Desktop: 2,
            Tablet: 2,
            Mobile: 1,
        },
    },
    rowGap: {
        type: "object",
        default: {
            Desktop: "15",
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },
    columnGap: {
        type: "object",
        default: {
            Desktop: "15",
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },
    newTab: {
        type: "boolean",
        default: false,
    },
    equalHeight: {
        type: "boolean",
        default: false,
    },
    currentPost: {
        type: "boolean",
        default: false,
    },
    metaSeparator: {
        type: "string",
        default: "dot",
    },
    queryId: {
        type: "number",
    },
    query: {
        type: "object",
        default: {
            perPage: 3,
            pages: 0,
            offset: 0,
            postType: "post",
            order: "desc",
            orderBy: "date",
            author: [],
            search: "",
            exclude: [],
            sticky: true,
        },
    },
    categoryFilterRule: {
        type: "string",
        default: "'IN'",
    },
    authorFilterRule: {
        type: "string",
        default: "author__in",
    },
    postFilterRule: {
        type: "string",
        default: "post__not_in",
    },

    categories: {
        type: "array",
        default: [],
    },
    postFilter: {
        type: "string",
        default: "Default",
    },
    ContainerBackground: {
        type: "string",
        default: "",
    },
    boxShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    border: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
        },
    },
    margin: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
    },
    padding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
    },
    contentBackground: {
        type: "string",
        default: "",
    },
    contentBoxShadow: {
        type: "object",
        default: {
            color: "transparent",
            blur: "10",
            horizontal: "0",
            vertical: "0",
            position: "",
        },
    },
    contentBoxMargin: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
    },
    contentPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
    },

    displayPostTitle: {
        type: "boolean",
        default: true,
    },
    level: {
        type: "string",
        default: "h2",
    },
    titleTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            textDecoration: "none",
            textTransform: "none",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
        },
    },

    titleColor: {
        type: "string",
        default: "",
    },
    titleHoverColor: {
        type: "string",
        default: "",
    },
    titleBottomSpacing: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },
    advancedBorder: {
        type: "boolean",
        default: false,
    },
    advancedBorderValue: {
        type: "string",
    },
    postDisplaytext: {
        type: "string",
        default: "No post found!",
    },
    showAuthor: {
        type: "boolean",
        default: true,
    },
    showDate: {
        type: "boolean",
        default: true,
    },
    showCategories: {
        type: "boolean",
        default: true,
    },
    showComments: {
        type: "boolean",
        default: true,
    },

    metaTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            textDecoration: "none",
            textTransform: "none",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
        },
    },
    metaColor: {
        type: "string",
        default: "",
    },
    metaHoverColor: {
        type: "string",
        default: "",
    },
    sepColor: {
        type: "string",
        default: "",
    },
    hoverEffect: {
        type: "string",
        default: "zoomin",
    },
    height: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },
    displayPostImage: {
        type: "boolean",
        default: true,
    },
    thumbnail: {
        type: "string",
        default: "cover",
    },
    imageSize: {
        type: "string",
        default: "large",
    },
    filter: {
        type: "object",
        default: {
            contrast: "100",
            blur: "0",
            bright: "100",
            saturation: "100",
            hue: "0",
        },
    },
    Hoverfilter: {
        type: "object",
        default: {
            contrast: "100",
            blur: "0",
            bright: "100",
            saturation: "100",
            hue: "0",
        },
    },
    colorOverlay: {
        type: "string",
        default: "",
    },
    colorOverlayHover: {
        type: "string",
        default: "",
    },

    shapeBottom: {
        type: "object",
        default: {
            openShape: 0,
            color: "",
            shapeType: "bottom",
            width: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "%",
                    Tablet: "%",
                    Mobile: "%",
                },
            },
            height: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
            flipShapeDivider: false,
            invertShapeDivider: true,
            front: false,
        },
    },
    showContent: {
        type: "boolean",
        default: true,
    },
    displayPostExcerpt: {
        type: "string",
        default: "Post Excerpt",
    },
    excerptType: {
        type: "string",
        default: "Dots",
    },
    excerptTypeLink: {
        type: "boolean",
        default: false,
    },
    excerptLen: {
        type: "number",
        default: 25,
    },
    fullWidth: {
        type: "boolean",
        default: false,
    },
    readMoreText: {
        type: "string",
        default: "Read More",
    },

    contentTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            textDecoration: "none",
            textTransform: "none",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
        },
    },

    color: {
        type: "string",
        default: "",
    },
    contentColor: {
        type: "string",
        default: "",
    },
    btnTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            textDecoration: "none",
            textTransform: "none",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
        },
    },
    buttonSpacing: {
        type: "object",
        default: {
            Desktop: "",
            Tablet: "",
            Mobile: "",
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
        },
    },
    buttonColor: {
        type: "string",
        default: "",
    },
    buttonBackground: {
        type: "string",
    },
    buttonhover: {
        type: "string",
        default: "",
    },
    hoverBackground: {
        type: "string",
    },
    btnBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
        },
    },
    btnBorderHover: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
        },
    },
    btnPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
    },
    Autoplay: {
        type: "boolean",
        default: true,
    },
    slideToScroll: {
        type: "number",
        default: "1",
    },
    autoplaySpeed: {
        type: "number",
        default: "2000",
    },
    centerMode: {
        type: "number",
        default: false,
    },
    slideSpacing: {
        type: "number",
        default: "5",
    },
    navigationDots: {
        type: "boolean",
        default: true,
    },
    navigationArrow: {
        type: "boolean",
        default: true,
    },
    arrowPosition: {
        type: "object",
        default: {
            Desktop: "-20",
            Tablet: "0",
            Mobile: "0",
        },
    },

    pauseOnHover: {
        type: "boolean",
        default: true,
    },
    infiniteLoop: {
        type: "boolean",
        default: true,
    },
    dotsColor: {
        type: "string",
        default: "",
    },
    dotsActiveColor: {
        type: "string",
        default: "",
    },
    arrowColor: {
        type: "string",
        default: "",
    },
    arrowSize: {
        type: "number",
    },
    arrowBack: {
        type: "string",
    },
    arrowBorderRadius: {
        type: "number",
    },
    arrowPadding: {
        type: "number",
    },
    "pauseOnHover ": {
        type: "boolean",
        default: true,
    },
    verticalAlign: {
        type: "object",
        default: {
            Desktop: "flex-end",
            Tablet: "flex-end",
            Mobile: "flex-end",
        },
    },
    authorImg: {
        type: "boolean",
        default: true,
    },
    authorImgPosition: {
        type: "number",
    },
    overlayEffect: {
        type: "string",
        default: "framed",
    },
    catColor: {
        type: "string",
        default: "",
    },
    hoverCatColor: {
        type: "string",
        default: "",
    },
    backCat: {
        type: "string",
        default: "",
    },
    backHoverCat: {
        type: "string",
        default: "",
    },
    catBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
        },
    },
    catTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            textDecoration: "none",
            textTransform: "none",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
        },
    },
    catPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
    },

    pagination: {
        type: "boolean",
        default: false,
    },
    pageLimit: {
        type: "number",
        default: 5,
    },
    showPrevNext: {
        type: "boolean",
        default: true,
    },
    prevString: {
        type: "string",
        default: "Previous Page",
    },
    nextString: {
        type: "string",
        default: "Next Page",
    },
    paginationPosition: {
        type: "object",
        default: {
            Desktop: "left",
            Tablet: "left",
            Mobile: "left",
        },
    },
    paginationTypography: {
        type: "object",
        default: {
            fontWeight: "Default",
            fontStyle: "",
            textTransform: "",
            letterSpacing: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            fontFamily: "Default",
            lineHeight: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: "px",
            },
            textDecoration: "",
            fontSize: {
                Desktop: "",
                Tablet: "",
                Mobile: "",
                unit: {
                    Desktop: "px",
                    Tablet: "px",
                    Mobile: "px",
                },
            },
        },
    },
    paginationColor: {
        type: "string",
        default: "",
    },
    paginationHoverColor: {
        type: "string",
        default: "",
    },
    paginationActiveColor: {
        type: "string",
        default: "",
    },
    paginationBackColor: {
        type: "string",
        default: "",
    },
    paginationHoverback: {
        type: "string",
        default: "",
    },
    paginationActiveBack: {
        type: "string",
        default: "",
    },
    paginationBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
        },
    },
    paginationHoverBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
        },
    },
    paginationActiveBorder: {
        type: "object",
        default: {
            borderColor: "",
            borderType: "none",
            borderRadius: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
            borderWidth: {
                Desktop: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Tablet: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                Mobile: {
                    top: "",
                    right: "",
                    bottom: "",
                    left: "",
                },
                link: true,
            },
        },
    },
    paginationMargin: {
        type: "object",
        default: {
            Desktop: {
                top: "15",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
    },
    paginationPadding: {
        type: "object",
        default: {
            Desktop: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Tablet: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            Mobile: {
                top: "",
                right: "",
                bottom: "",
                left: "",
            },
            unit: {
                Desktop: "px",
                Tablet: "px",
                Mobile: "px",
            },
            link: true,
        },
    },
};

const deprecatedContent = [
    {
        attributes: deprecatedAttributes_2_2_14,
        isEligible: (oldAttributes) => {
            return (
                (!oldAttributes?.query?.taxQuery &&
                    oldAttributes?.categories?.length) ||
                (!oldAttributes?.metaTaxonomies?.length &&
                    oldAttributes?.showCategories === false)
            );
        },
        migrate: (oldAttributes) => {
            const newAttributes = {
                query: {
                    ...oldAttributes.query,
                    taxQuery: {
                        category: {
                            terms: oldAttributes.categories,
                            operator:
                                oldAttributes.categoryFilterRule === "'IN'"
                                    ? "IN"
                                    : oldAttributes.categoryFilterRule,
                        },
                    },
                },
                metaTaxonomies:
                    !oldAttributes?.metaTaxonomies?.length &&
                    oldAttributes?.showCategories === false
                        ? []
                        : ["category"],
            };

            return filterEmptyAttributes(
                Object.assign(oldAttributes, newAttributes),
            );
        },
        save: () => null,
    },
    {
        attributes: attributes,
        isEligible(attributes) {
            const unitValues = [
                attributes?.rowGap?.unit,
                attributes?.columnGap?.unit,
                attributes?.margin?.unit,
                attributes?.padding?.unit,
                attributes?.contentBoxMargin?.unit,
                attributes?.contentPadding?.unit,
                attributes?.titleTypography?.fontSize?.unit,
                attributes?.titleBottomSpacing?.unit,
                attributes?.metaTypography?.fontSize?.unit,
                attributes?.contentTypography?.fontSize?.unit,
                attributes?.btnTypography?.fontSize?.unit,
                attributes?.catTypography?.fontSize?.unit,
                attributes?.height?.unit,
                attributes?.btnPadding?.unit,
                attributes?.shapeBottom?.width?.unit,
                attributes?.shapeBottom?.height?.unit,
                attributes?.paginationTypography?.fontSize?.unit,
                attributes?.paginationMargin?.unit,
                attributes?.paginationPadding?.unit,
            ];

            return unitValues.some((unit) => unit && typeof unit !== "object");
        },
        migrate: (attributes) => {
            let newAttributes = {
                rowGap: {
                    Desktop: attributes?.rowGap?.Desktop,
                    Tablet: attributes?.rowGap?.Tablet,
                    Mobile: attributes?.rowGap?.Mobile,
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                columnGap: {
                    Desktop: attributes?.columnGap?.Desktop,
                    Tablet: attributes?.columnGap?.Tablet,
                    Mobile: attributes?.columnGap?.Mobile,
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                margin: {
                    Desktop: {
                        top: attributes?.margin?.Desktop?.top,
                        right: attributes?.margin?.Desktop?.right,
                        bottom: attributes?.margin?.Desktop?.bottom,
                        left: attributes?.margin?.Desktop?.left,
                    },
                    Tablet: {
                        top: attributes?.margin?.Tablet?.top,
                        right: attributes?.margin?.Tablet?.right,
                        bottom: attributes?.margin?.Tablet?.bottom,
                        left: attributes?.margin?.Tablet?.left,
                    },
                    Mobile: {
                        top: attributes?.margin?.Mobile?.top,
                        right: attributes?.margin?.Mobile?.right,
                        bottom: attributes?.margin?.Mobile?.bottom,
                        left: attributes?.margin?.Mobile?.left,
                    },
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                padding: {
                    Desktop: {
                        top: attributes?.padding?.Desktop?.top,
                        right: attributes?.padding?.Desktop?.right,
                        bottom: attributes?.padding?.Desktop?.bottom,
                        left: attributes?.padding?.Desktop?.left,
                    },
                    Tablet: {
                        top: attributes?.padding?.Tablet?.top,
                        right: attributes?.padding?.Tablet?.right,
                        bottom: attributes?.padding?.Tablet?.bottom,
                        left: attributes?.padding?.Tablet?.left,
                    },
                    Mobile: {
                        top: attributes?.padding?.Mobile?.top,
                        right: attributes?.padding?.Mobile?.right,
                        bottom: attributes?.padding?.Mobile?.bottom,
                        left: attributes?.padding?.Mobile?.left,
                    },
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                contentBoxMargin: {
                    Desktop: {
                        top: attributes?.contentBoxMargin?.Desktop?.top,
                        right: attributes?.contentBoxMargin?.Desktop?.right,
                        bottom: attributes?.contentBoxMargin?.Desktop?.bottom,
                        left: attributes?.contentBoxMargin?.Desktop?.left,
                    },
                    Tablet: {
                        top: attributes?.contentBoxMargin?.Tablet?.top,
                        right: attributes?.contentBoxMargin?.Tablet?.right,
                        bottom: attributes?.contentBoxMargin?.Tablet?.bottom,
                        left: attributes?.contentBoxMargin?.Tablet?.left,
                    },
                    Mobile: {
                        top: attributes?.contentBoxMargin?.Mobile?.top,
                        right: attributes?.contentBoxMargin?.Mobile?.right,
                        bottom: attributes?.contentBoxMargin?.Mobile?.bottom,
                        left: attributes?.contentBoxMargin?.Mobile?.left,
                    },
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                contentPadding: {
                    Desktop: {
                        top: attributes?.contentPadding?.Desktop?.top,
                        right: attributes?.contentPadding?.Desktop?.right,
                        bottom: attributes?.contentPadding?.Desktop?.bottom,
                        left: attributes?.contentPadding?.Desktop?.left,
                    },
                    Tablet: {
                        top: attributes?.contentPadding?.Tablet?.top,
                        right: attributes?.contentPadding?.Tablet?.right,
                        bottom: attributes?.contentPadding?.Tablet?.bottom,
                        left: attributes?.contentPadding?.Tablet?.left,
                    },
                    Mobile: {
                        top: attributes?.contentPadding?.Mobile?.top,
                        right: attributes?.contentPadding?.Mobile?.right,
                        bottom: attributes?.contentPadding?.Mobile?.bottom,
                        left: attributes?.contentPadding?.Mobile?.left,
                    },
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                titleTypography: {
                    fontWeight: attributes?.titleTypography?.fontWeight,
                    fontStyle: attributes?.titleTypography?.fontStyle,
                    letterSpacing: {
                        Desktop:
                            attributes?.titleTypography?.letterSpacing?.Desktop,
                        Tablet: attributes?.titleTypography?.letterSpacing
                            ?.Tablet,
                        Mobile: attributes?.titleTypography?.letterSpacing
                            ?.Mobile,
                        unit: "px",
                    },
                    fontFamily: attributes?.titleTypography?.fontFamily,
                    lineHeight: {
                        Desktop:
                            attributes?.titleTypography?.lineHeight?.Desktop,
                        Tablet: attributes?.titleTypography?.lineHeight?.Tablet,
                        Mobile: attributes?.titleTypography?.lineHeight?.Mobile,
                        unit: "px",
                    },
                    textDecoration: attributes?.titleTypography?.textDecoration,
                    textTransform: attributes?.titleTypography?.textTransform,
                    fontSize: {
                        Desktop: attributes?.titleTypography?.fontSize?.Desktop,
                        Tablet: attributes?.titleTypography?.fontSize?.Tablet,
                        Mobile: attributes?.titleTypography?.fontSize?.Mobile,
                        unit: {
                            Desktop: "px",
                            Tablet: "px",
                            Mobile: "px",
                        },
                    },
                },
                titleBottomSpacing: {
                    Desktop: attributes?.titleBottomSpacing?.Desktop,
                    Tablet: attributes?.titleBottomSpacing?.Tablet,
                    Mobile: attributes?.titleBottomSpacing?.Mobile,
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                metaTypography: {
                    fontWeight: attributes?.metaTypography?.fontWeight,
                    fontStyle: attributes?.metaTypography?.fontStyle,
                    letterSpacing: {
                        Desktop:
                            attributes?.metaTypography?.letterSpacing?.Desktop,
                        Tablet: attributes?.metaTypography?.letterSpacing
                            ?.Tablet,
                        Mobile: attributes?.metaTypography?.letterSpacing
                            ?.Mobile,
                        unit: "px",
                    },
                    fontFamily: attributes?.metaTypography?.fontFamily,
                    lineHeight: {
                        Desktop:
                            attributes?.metaTypography?.lineHeight?.Desktop,
                        Tablet: attributes?.metaTypography?.lineHeight?.Tablet,
                        Mobile: attributes?.metaTypography?.lineHeight?.Mobile,
                        unit: "px",
                    },
                    textDecoration: attributes?.metaTypography?.textDecoration,
                    textTransform: attributes?.metaTypography?.textTransform,
                    fontSize: {
                        Desktop: attributes?.metaTypography?.fontSize?.Desktop,
                        Tablet: attributes?.metaTypography?.fontSize?.Tablet,
                        Mobile: attributes?.metaTypography?.fontSize?.Mobile,
                        unit: {
                            Desktop: "px",
                            Tablet: "px",
                            Mobile: "px",
                        },
                    },
                },
                height: {
                    Desktop: attributes?.height?.Desktop,
                    Tablet: attributes?.height?.Tablet,
                    Mobile: attributes?.height?.Mobile,
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                shapeBottom: {
                    openShape: 0,
                    color: attributes?.shapeBottom?.color,
                    shapeType: "bottom",
                    width: {
                        Desktop: attributes?.shapeBottom?.width?.Desktop,
                        Tablet: attributes?.shapeBottom?.width?.Tablet,
                        Mobile: attributes?.shapeBottom?.width?.Mobile,
                        unit: {
                            Desktop: "%",
                            Tablet: "%",
                            Mobile: "%",
                        },
                    },
                    height: {
                        Desktop: attributes?.shapeBottom?.height?.Desktop,
                        Tablet: attributes?.shapeBottom?.height?.Tablet,
                        Mobile: attributes?.shapeBottom?.height?.Mobile,
                        unit: {
                            Desktop: "px",
                            Tablet: "px",
                            Mobile: "px",
                        },
                    },
                    flipShapeDivider: attributes?.shapeBottom?.flipShapeDivider,
                    invertShapeDivider:
                        attributes?.shapeBottom?.invertShapeDivider,
                    front: attributes?.shapeBottom?.front,
                },
                contentTypography: {
                    fontWeight: attributes?.contentTypography?.fontWeight,
                    fontStyle: attributes?.contentTypography?.fontStyle,
                    letterSpacing: {
                        Desktop:
                            attributes?.contentTypography?.letterSpacing
                                ?.Desktop,
                        Tablet: attributes?.contentTypography?.letterSpacing
                            ?.Tablet,
                        Mobile: attributes?.contentTypography?.letterSpacing
                            ?.Mobile,
                        unit: "px",
                    },
                    fontFamily: attributes?.contentTypography?.fontFamily,
                    lineHeight: {
                        Desktop:
                            attributes?.contentTypography?.lineHeight?.Desktop,
                        Tablet: attributes?.contentTypography?.lineHeight
                            ?.Tablet,
                        Mobile: attributes?.contentTypography?.lineHeight
                            ?.Mobile,
                        unit: "px",
                    },
                    textDecoration:
                        attributes?.contentTypography?.textDecoration,
                    textTransform: attributes?.contentTypography?.textTransform,
                    fontSize: {
                        Desktop:
                            attributes?.contentTypography?.fontSize?.Desktop,
                        Tablet: attributes?.contentTypography?.fontSize?.Tablet,
                        Mobile: attributes?.contentTypography?.fontSize?.Mobile,
                        unit: {
                            Desktop: "px",
                            Tablet: "px",
                            Mobile: "px",
                        },
                    },
                },
                btnTypography: {
                    fontWeight: attributes?.btnTypography?.fontWeight,
                    fontStyle: attributes?.btnTypography?.fontStyle,
                    letterSpacing: {
                        Desktop:
                            attributes?.btnTypography?.letterSpacing?.Desktop,
                        Tablet: attributes?.btnTypography?.letterSpacing
                            ?.Tablet,
                        Mobile: attributes?.btnTypography?.letterSpacing
                            ?.Mobile,
                        unit: "px",
                    },
                    fontFamily: attributes?.btnTypography?.fontFamily,
                    lineHeight: {
                        Desktop: attributes?.btnTypography?.lineHeight?.Desktop,
                        Tablet: attributes?.btnTypography?.lineHeight?.Tablet,
                        Mobile: attributes?.btnTypography?.lineHeight?.Mobile,
                        unit: "px",
                    },
                    textDecoration: attributes?.btnTypography?.textDecoration,
                    textTransform: attributes?.btnTypography?.textTransform,
                    fontSize: {
                        Desktop: attributes?.btnTypography?.fontSize?.Desktop,
                        Tablet: attributes?.btnTypography?.fontSize?.Tablet,
                        Mobile: attributes?.btnTypography?.fontSize?.Mobile,
                        unit: {
                            Desktop: "px",
                            Tablet: "px",
                            Mobile: "px",
                        },
                    },
                },
                titleBottomSpacing: {
                    Desktop: attributes?.titleBottomSpacing?.Desktop,
                    Tablet: attributes?.titleBottomSpacing?.Tablet,
                    Mobile: attributes?.titleBottomSpacing?.Mobile,
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                btnPadding: {
                    Desktop: {
                        top: attributes?.btnPadding?.Desktop?.top,
                        right: attributes?.btnPadding?.Desktop?.right,
                        bottom: attributes?.btnPadding?.Desktop?.bottom,
                        left: attributes?.btnPadding?.Desktop?.left,
                    },
                    Tablet: {
                        top: attributes?.btnPadding?.Tablet?.top,
                        right: attributes?.btnPadding?.Tablet?.right,
                        bottom: attributes?.btnPadding?.Tablet?.bottom,
                        left: attributes?.btnPadding?.Tablet?.left,
                    },
                    Mobile: {
                        top: attributes?.btnPadding?.Mobile?.top,
                        right: attributes?.btnPadding?.Mobile?.right,
                        bottom: attributes?.btnPadding?.Mobile?.bottom,
                        left: attributes?.btnPadding?.Mobile?.left,
                    },
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                catTypography: {
                    fontWeight: attributes?.catTypography?.fontWeight,
                    fontStyle: attributes?.catTypography?.fontStyle,
                    letterSpacing: {
                        Desktop:
                            attributes?.catTypography?.letterSpacing?.Desktop,
                        Tablet: attributes?.catTypography?.letterSpacing
                            ?.Tablet,
                        Mobile: attributes?.catTypography?.letterSpacing
                            ?.Mobile,
                        unit: "px",
                    },
                    fontFamily: attributes?.catTypography?.fontFamily,
                    lineHeight: {
                        Desktop: attributes?.catTypography?.lineHeight?.Desktop,
                        Tablet: attributes?.catTypography?.lineHeight?.Tablet,
                        Mobile: attributes?.catTypography?.lineHeight?.Mobile,
                        unit: "px",
                    },
                    textDecoration: attributes?.catTypography?.textDecoration,
                    textTransform: attributes?.catTypography?.textTransform,
                    fontSize: {
                        Desktop: attributes?.catTypography?.fontSize?.Desktop,
                        Tablet: attributes?.catTypography?.fontSize?.Tablet,
                        Mobile: attributes?.catTypography?.fontSize?.Mobile,
                        unit: {
                            Desktop: "px",
                            Tablet: "px",
                            Mobile: "px",
                        },
                    },
                },
                paginationTypography: {
                    fontWeight: attributes?.paginationTypography?.fontWeight,
                    fontStyle: attributes?.paginationTypography?.fontStyle,
                    letterSpacing: {
                        Desktop:
                            attributes?.paginationTypography?.letterSpacing
                                ?.Desktop,
                        Tablet: attributes?.paginationTypography?.letterSpacing
                            ?.Tablet,
                        Mobile: attributes?.paginationTypography?.letterSpacing
                            ?.Mobile,
                        unit: "px",
                    },
                    fontFamily: attributes?.paginationTypography?.fontFamily,
                    lineHeight: {
                        Desktop:
                            attributes?.paginationTypography?.lineHeight
                                ?.Desktop,
                        Tablet: attributes?.paginationTypography?.lineHeight
                            ?.Tablet,
                        Mobile: attributes?.paginationTypography?.lineHeight
                            ?.Mobile,
                        unit: "px",
                    },
                    textDecoration:
                        attributes?.paginationTypography?.textDecoration,
                    textTransform:
                        attributes?.paginationTypography?.textTransform,
                    fontSize: {
                        Desktop:
                            attributes?.paginationTypography?.fontSize?.Desktop,
                        Tablet: attributes?.paginationTypography?.fontSize
                            ?.Tablet,
                        Mobile: attributes?.paginationTypography?.fontSize
                            ?.Mobile,
                        unit: {
                            Desktop: "px",
                            Tablet: "px",
                            Mobile: "px",
                        },
                    },
                },
                paginationMargin: {
                    Desktop: {
                        top: attributes?.paginationMargin?.Desktop?.top,
                        right: attributes?.paginationMargin?.Desktop?.right,
                        bottom: attributes?.paginationMargin?.Desktop?.bottom,
                        left: attributes?.paginationMargin?.Desktop?.left,
                    },
                    Tablet: {
                        top: attributes?.paginationMargin?.Tablet?.top,
                        right: attributes?.paginationMargin?.Tablet?.right,
                        bottom: attributes?.paginationMargin?.Tablet?.bottom,
                        left: attributes?.paginationMargin?.Tablet?.left,
                    },
                    Mobile: {
                        top: attributes?.paginationMargin?.Mobile?.top,
                        right: attributes?.paginationMargin?.Mobile?.right,
                        bottom: attributes?.paginationMargin?.Mobile?.bottom,
                        left: attributes?.paginationMargin?.Mobile?.left,
                    },
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
                paginationPadding: {
                    Desktop: {
                        top: attributes?.paginationPadding?.Desktop?.top,
                        right: attributes?.paginationPadding?.Desktop?.right,
                        bottom: attributes?.paginationPadding?.Desktop?.bottom,
                        left: attributes?.paginationPadding?.Desktop?.left,
                    },
                    Tablet: {
                        top: attributes?.paginationPadding?.Tablet?.top,
                        right: attributes?.paginationPadding?.Tablet?.right,
                        bottom: attributes?.paginationPadding?.Tablet?.bottom,
                        left: attributes?.paginationPadding?.Tablet?.left,
                    },
                    Mobile: {
                        top: attributes?.paginationPadding?.Mobile?.top,
                        right: attributes?.paginationPadding?.Mobile?.right,
                        bottom: attributes?.paginationPadding?.Mobile?.bottom,
                        left: attributes?.paginationPadding?.Mobile?.left,
                    },
                    unit: {
                        Desktop: "px",
                        Tablet: "px",
                        Mobile: "px",
                    },
                },
            };
            return Object.assign(attributes, newAttributes);
        },
        save: () => {
            return null;
        },
    },
];
export default deprecatedContent;
