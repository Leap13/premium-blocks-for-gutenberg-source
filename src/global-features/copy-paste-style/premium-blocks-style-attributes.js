import AccordionJson from "../../../blocks-config/accordion/block.json";
import BannerJson from "../../../blocks-config/banner/block.json";
import BulletListJson from "../../../blocks-config/bullet-list/block.json";
import ButtonsJson from "../../../blocks-config/buttons/block.json";
import ContainerJson from "../../../blocks-config/container/block.json";
import ContentSwitcherJson from "../../../blocks-config/content-switcher/block.json";
import CountUpJson from "../../../blocks-config/count-up/block.json";
import DualHeadingJson from "../../../blocks-config/dual-heading/block.json";
import FancyTextJson from "../../../blocks-config/fancy-text/block.json";
import HeadingJson from "../../../blocks-config/heading/block.json";
import IconJson from "../../../blocks-config/icon/block.json";
import IconBoxJson from "../../../blocks-config/icon-box/block.json";
import ImageSeparatorJson from "../../../blocks-config/image-separator/block.json";
import InstagramFeedHeaderJson from "../../../blocks-config/instagram-feed-header/block.json";
import InstagramFeedPostsJson from "../../../blocks-config/instagram-feed-posts/block.json";
import LottieJson from "../../../blocks-config/lottie/block.json";
import MapsJson from "../../../blocks-config/maps/block.json";
import ModalJson from "../../../blocks-config/Modal/block.json";
import PersonJson from "../../../blocks-config/person/block.json";
import PricingTableJson from "../../../blocks-config/pricing-table/block.json";
import SectionJson from "../../../blocks-config/section/block.json";
import TestimonialsJson from "../../../blocks-config/testimonials/block.json";
import VideoBoxJson from "../../../blocks-config/video-box/block.json";
import ButtonJson from "../../../blocks-config/button/block.json";
import CounterJson from "../../../blocks-config/counter/block.json";
import IconGroupJson from "../../blocks/icon-group/block.json";
import ImageJson from "../../blocks/image/block.json";
import ListItemJson from "../../../blocks-config/list-item/block.json";
import PriceJson from "../../../blocks-config/price/block.json";
import TextJson from "../../../blocks-config/text/block.json";
import SvgDrawJson from "../../../blocks-config/svg-draw/block.json";

const getStyleAttributes = (attributes) => {
    return Object.keys(attributes).reduce((acc, key) => {
        if (attributes[key]?.isStyle) {
            acc[key] = attributes[key];
        }
        return acc;
    }, {});
};

export const allowedToPasteAttributes = {
    "premium/accordion": getStyleAttributes(AccordionJson.attributes),
    "premium/banner": getStyleAttributes(BannerJson.attributes),
    "premium/bullet-list": getStyleAttributes(BulletListJson.attributes),
    "premium/buttons": getStyleAttributes(ButtonsJson.attributes),
    "premium/container": getStyleAttributes(ContainerJson.attributes),
    "premium/content-switcher": getStyleAttributes(
        ContentSwitcherJson.attributes,
    ),
    "premium/count-up": getStyleAttributes(CountUpJson.attributes),
    "premium/dheading-block": getStyleAttributes(DualHeadingJson.attributes),
    "premium/fancy-text": getStyleAttributes(FancyTextJson.attributes),
    "premium/heading": getStyleAttributes(HeadingJson.attributes),
    "premium/icon": getStyleAttributes(IconJson.attributes),
    "premium/icon-box": getStyleAttributes(IconBoxJson.attributes),
    "premium/image-separator": getStyleAttributes(
        ImageSeparatorJson.attributes,
    ),
    "premium/instagram-feed-header": getStyleAttributes(
        InstagramFeedHeaderJson.attributes,
    ),
    "premium/instagram-feed-posts": getStyleAttributes(
        InstagramFeedPostsJson.attributes,
    ),
    "premium/lottie": getStyleAttributes(LottieJson.attributes),
    "premium/maps": getStyleAttributes(MapsJson.attributes),
    "premium/modal": getStyleAttributes(ModalJson.attributes),
    "premium/person": getStyleAttributes(PersonJson.attributes),
    "premium/pricing-table": getStyleAttributes(PricingTableJson.attributes),
    "premium/section": getStyleAttributes(SectionJson.attributes),
    "premium/testimonial": getStyleAttributes(TestimonialsJson.attributes),
    "premium/video-box": getStyleAttributes(VideoBoxJson.attributes),
    "premium/button": getStyleAttributes(ButtonJson.attributes),
    "premium/counter": getStyleAttributes(CounterJson.attributes),
    "premium/icon-group": getStyleAttributes(IconGroupJson.attributes),
    "premium/image": getStyleAttributes(ImageJson.attributes),
    "premium/list-item": getStyleAttributes(ListItemJson.attributes),
    "premium/price": getStyleAttributes(PriceJson.attributes),
    "premium/text": getStyleAttributes(TextJson.attributes),
    "premium/svg-draw": getStyleAttributes(SvgDrawJson.attributes),
};
