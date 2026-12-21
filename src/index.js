import { FontAwesomeEnabled } from "../assets/js/minified/settings.min.js";
import {
    Modal,
    accordion,
    banner,
    heading,
    // button,
    icon,
    lottie,
    maps,
    person,
    container,
    section,
    testimonials,
    bulletList,
    contentSwitcher,
    countUp,
    dualHeading,
    fancyText,
    iconBox,
    imageSeparator,
    pricingTable,
    videoBox,
    buttons,
    instagramFeed,
    postCarousel,
    postGrid,
    svgDraw,
    form,
    text,
    gallery,
    tabs,
    offCanvas,
    onePageScroll,
    starRatings,
    templates,
} from "../assets/js/minified/settings.min.js";
import "./store";
import "./blocks-extra-options";

container ? require("./blocks/container") : "";
dualHeading ? require("./blocks/dual-heading") : "";

accordion ? require("./blocks/accordion") : "";
banner ? require("./blocks/banner") : "";
countUp ? require("./blocks/count-up") : "";
iconBox ? require("./blocks/icon-box") : "";
maps ? require("./blocks/maps") : "";
section || testimonials || person || iconBox ? require("./blocks/section") : "";

pricingTable ? require("./blocks/pricing-table") : "";

testimonials ? require("./blocks/testimonials") : "";
videoBox ? require("./blocks/video-box") : "";
fancyText ? require("./blocks/fancy-text") : "";
postCarousel ? require("./blocks/post/post-carousel") : "";
postGrid ? require("./blocks/post/post-grid") : "";
lottie ? require("./blocks/lottie") : "";
Modal ? require("./blocks/Modal") : "";
imageSeparator ? require("./blocks/image-separator") : "";
person ? require("./blocks/person") : "";
heading ? require("./blocks/heading") : "";
svgDraw ? require("./blocks/svg-draw") : "";
gallery ? require("./blocks/gallery") : "";

import "./blocks/switcher-child";
contentSwitcher ? require("./blocks/content-switcher") : "";
instagramFeed ? require("./blocks/instagram-feed") : "";
instagramFeed ? require("./blocks/instagram-feed-header") : "";
instagramFeed ? require("./blocks/instagram-feed-posts") : "";
offCanvas ? require("./blocks/off-canvas") : "";
starRatings ? require("./blocks/star-ratings") : "";
templates ? require("./blocks/templates") : "";

if (form) {
    require("./blocks/form");
    require("./blocks/form-email");
    require("./blocks/form-name");
    require("./blocks/form-checkbox");
    require("./blocks/form-toggle");
    require("./blocks/form-radio");
    require("./blocks/form-hidden");
    require("./blocks/form-accept");
    require("./blocks/form-phone");
    require("./blocks/form-url");
    require("./blocks/form-date");
    require("./blocks/form-textarea");
    require("./blocks/form-select");
}
if (tabs) {
    require("./blocks/tab-item");
    require("./blocks/tabs");
}

if (onePageScroll) {
    require("./blocks/one-page-scroll");
    require("./blocks/one-page-scroll-item");
}

import "./blocks/accordion-item";
import "./blocks/price";
import "./blocks/badge";
import "./blocks/image";
import "./blocks/icon-group";
import "./blocks/counter";
import "./blocks/button";
import "./blocks/icon";
import "./blocks/text";
import "./blocks/buttons";
import "./blocks/bullet-list";
import "./blocks/list-item";

window.PremiumOptionsSettings = {
    FontAwesomeEnabled,
};
