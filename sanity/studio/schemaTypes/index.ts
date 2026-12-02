import { category } from '../../schemas/category'
import { post } from '../../schemas/post'
import { newsPost } from '../../schemas/newsPost'
import { product } from '../../schemas/product'
import { tag } from '../../schemas/tag'
import { comparisonTable } from '../../schemas/comparisonTable'
import { link } from '../../schemas/objects/link'
import { heroSection } from '../../schemas/landing/sections/heroSection'
import { featureGridSection } from '../../schemas/landing/sections/featureGridSection'
import { imageTextSection } from '../../schemas/landing/sections/imageTextSection'
import { productBoxSection } from '../../schemas/landing/sections/productBoxSection'
import { faqSection } from '../../schemas/landing/sections/faqSection'
import { testimonialSection } from '../../schemas/landing/sections/testimonialSection'
import { ctaBannerSection } from '../../schemas/landing/sections/ctaBannerSection'
import { finalCtaSection } from '../../schemas/landing/sections/finalCtaSection'
import { rawHtmlSection } from '../../schemas/landing/sections/rawHtmlSection'
import { siteSettings } from '../../schemas/siteSettings'

export const schemaTypes = [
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
  rawHtmlSection,
  siteSettings
]