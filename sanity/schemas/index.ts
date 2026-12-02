import { post } from "./post";
import { product } from "./product";
import { category } from "./category";
import { tag } from "./tag";
import { comparisonTable } from "./comparisonTable";
import { newsPost } from "./newsPost";
import { link } from "./objects/link";
import { heroSection } from "./landing/sections/heroSection";
import { featureGridSection } from "./landing/sections/featureGridSection";
import { imageTextSection } from "./landing/sections/imageTextSection";
import { productBoxSection } from "./landing/sections/productBoxSection";
import { faqSection } from "./landing/sections/faqSection";
import { testimonialSection } from "./landing/sections/testimonialSection";
import { ctaBannerSection } from "./landing/sections/ctaBannerSection";
import { finalCtaSection } from "./landing/sections/finalCtaSection";
import { rawHtmlSection } from "./landing/sections/rawHtmlSection";

const schemas = [
  link,
  post,
  newsPost,
  product,
  category,
  tag,
  comparisonTable,
  heroSection,
  featureGridSection,
  imageTextSection,
  productBoxSection,
  faqSection,
  testimonialSection,
  ctaBannerSection,
  finalCtaSection,
  rawHtmlSection
];

export default schemas;