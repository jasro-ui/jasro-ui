import { lazyBlock } from "@/pages/blocks/lazy-block.tsx";

/**
 * Каждый блок загружается отдельно, когда открыли его страницу. Имя здесь то же, что у файла:
 * login-02 → Login02, по нему блок находит load-blocks.ts.
 */
export const ContactCall = lazyBlock(() => import("@jasro/blocks/contact-call.tsx"), "ContactCall");
export const ContactCards = lazyBlock(
  () => import("@jasro/blocks/contact-cards.tsx"),
  "ContactCards",
);
export const ContactSplit = lazyBlock(
  () => import("@jasro/blocks/contact-split.tsx"),
  "ContactSplit",
);
export const ContactSupport = lazyBlock(
  () => import("@jasro/blocks/contact-support.tsx"),
  "ContactSupport",
);
export const Contact = lazyBlock(() => import("@jasro/blocks/contact.tsx"), "Contact");
export const FaqGrid = lazyBlock(() => import("@jasro/blocks/faq-grid.tsx"), "FaqGrid");
export const FaqSearch = lazyBlock(() => import("@jasro/blocks/faq-search.tsx"), "FaqSearch");
export const FaqSplit = lazyBlock(() => import("@jasro/blocks/faq-split.tsx"), "FaqSplit");
export const FaqTopics = lazyBlock(() => import("@jasro/blocks/faq-topics.tsx"), "FaqTopics");
export const Faq = lazyBlock(() => import("@jasro/blocks/faq.tsx"), "Faq");
export const FooterAction = lazyBlock(
  () => import("@jasro/blocks/footer-action.tsx"),
  "FooterAction",
);
export const FooterLarge = lazyBlock(() => import("@jasro/blocks/footer-large.tsx"), "FooterLarge");
export const FooterLine = lazyBlock(() => import("@jasro/blocks/footer-line.tsx"), "FooterLine");
export const FooterSubscribe = lazyBlock(
  () => import("@jasro/blocks/footer-subscribe.tsx"),
  "FooterSubscribe",
);
export const Footer = lazyBlock(() => import("@jasro/blocks/footer.tsx"), "Footer");
export const ForgotPassword04 = lazyBlock(
  () => import("@jasro/blocks/forgot-password-04.tsx"),
  "ForgotPassword04",
);
export const ForgotPassword05 = lazyBlock(
  () => import("@jasro/blocks/forgot-password-05.tsx"),
  "ForgotPassword05",
);
export const ForgotPassword03 = lazyBlock(
  () => import("@jasro/blocks/forgot-password-03.tsx"),
  "ForgotPassword03",
);
export const ForgotPassword02 = lazyBlock(
  () => import("@jasro/blocks/forgot-password-02.tsx"),
  "ForgotPassword02",
);
export const ForgotPassword01 = lazyBlock(
  () => import("@jasro/blocks/forgot-password-01.tsx"),
  "ForgotPassword01",
);
export const Header = lazyBlock(() => import("@jasro/blocks/header.tsx"), "Header");
export const HeaderCenter = lazyBlock(
  () => import("@jasro/blocks/header-center.tsx"),
  "HeaderCenter",
);
export const HeaderFloating = lazyBlock(
  () => import("@jasro/blocks/header-floating.tsx"),
  "HeaderFloating",
);
export const HeaderGroups = lazyBlock(
  () => import("@jasro/blocks/header-groups.tsx"),
  "HeaderGroups",
);
export const HeaderShop = lazyBlock(() => import("@jasro/blocks/header-shop.tsx"), "HeaderShop");
export const HeroFeatures = lazyBlock(
  () => import("@jasro/blocks/hero-features.tsx"),
  "HeroFeatures",
);
export const HeroForm = lazyBlock(() => import("@jasro/blocks/hero-form.tsx"), "HeroForm");
export const HeroImage = lazyBlock(() => import("@jasro/blocks/hero-image.tsx"), "HeroImage");
export const HeroSplit = lazyBlock(() => import("@jasro/blocks/hero-split.tsx"), "HeroSplit");
export const Hero = lazyBlock(() => import("@jasro/blocks/hero.tsx"), "Hero");
export const Login04 = lazyBlock(() => import("@jasro/blocks/login-04.tsx"), "Login04");
export const Login03 = lazyBlock(() => import("@jasro/blocks/login-03.tsx"), "Login03");
export const Login06 = lazyBlock(() => import("@jasro/blocks/login-06.tsx"), "Login06");
export const Login07 = lazyBlock(() => import("@jasro/blocks/login-07.tsx"), "Login07");
export const Login08 = lazyBlock(() => import("@jasro/blocks/login-08.tsx"), "Login08");
export const Login02 = lazyBlock(() => import("@jasro/blocks/login-02.tsx"), "Login02");
export const Login05 = lazyBlock(() => import("@jasro/blocks/login-05.tsx"), "Login05");
export const Login01 = lazyBlock(() => import("@jasro/blocks/login-01.tsx"), "Login01");
export const PricingCompare = lazyBlock(
  () => import("@jasro/blocks/pricing-compare.tsx"),
  "PricingCompare",
);
export const PricingQuestions = lazyBlock(
  () => import("@jasro/blocks/pricing-questions.tsx"),
  "PricingQuestions",
);
export const PricingSingle = lazyBlock(
  () => import("@jasro/blocks/pricing-single.tsx"),
  "PricingSingle",
);
export const PricingSlider = lazyBlock(
  () => import("@jasro/blocks/pricing-slider.tsx"),
  "PricingSlider",
);
export const Pricing = lazyBlock(() => import("@jasro/blocks/pricing.tsx"), "Pricing");
export const ProductCard = lazyBlock(() => import("@jasro/blocks/product-card.tsx"), "ProductCard");
export const ProductCardSale = lazyBlock(
  () => import("@jasro/blocks/product-card-sale.tsx"),
  "ProductCardSale",
);
export const ProductCardOptions = lazyBlock(
  () => import("@jasro/blocks/product-card-options.tsx"),
  "ProductCardOptions",
);
export const ProductCardRow = lazyBlock(
  () => import("@jasro/blocks/product-card-row.tsx"),
  "ProductCardRow",
);
export const ProductCardCover = lazyBlock(
  () => import("@jasro/blocks/product-card-cover.tsx"),
  "ProductCardCover",
);
export const ResetPassword04 = lazyBlock(
  () => import("@jasro/blocks/reset-password-04.tsx"),
  "ResetPassword04",
);
export const ResetPassword05 = lazyBlock(
  () => import("@jasro/blocks/reset-password-05.tsx"),
  "ResetPassword05",
);
export const ResetPassword02 = lazyBlock(
  () => import("@jasro/blocks/reset-password-02.tsx"),
  "ResetPassword02",
);
export const ResetPassword03 = lazyBlock(
  () => import("@jasro/blocks/reset-password-03.tsx"),
  "ResetPassword03",
);
export const ResetPassword01 = lazyBlock(
  () => import("@jasro/blocks/reset-password-01.tsx"),
  "ResetPassword01",
);
export const SettingsBilling = lazyBlock(
  () => import("@jasro/blocks/settings-billing.tsx"),
  "SettingsBilling",
);
export const SettingsNotifications = lazyBlock(
  () => import("@jasro/blocks/settings-notifications.tsx"),
  "SettingsNotifications",
);
export const SettingsSecurity = lazyBlock(
  () => import("@jasro/blocks/settings-security.tsx"),
  "SettingsSecurity",
);
export const SettingsTeam = lazyBlock(
  () => import("@jasro/blocks/settings-team.tsx"),
  "SettingsTeam",
);
export const Settings = lazyBlock(() => import("@jasro/blocks/settings.tsx"), "Settings");
export const Signup05 = lazyBlock(() => import("@jasro/blocks/signup-05.tsx"), "Signup05");
export const Signup06 = lazyBlock(() => import("@jasro/blocks/signup-06.tsx"), "Signup06");
export const Signup07 = lazyBlock(() => import("@jasro/blocks/signup-07.tsx"), "Signup07");
export const Signup03 = lazyBlock(() => import("@jasro/blocks/signup-03.tsx"), "Signup03");
export const Signup02 = lazyBlock(() => import("@jasro/blocks/signup-02.tsx"), "Signup02");
export const Signup04 = lazyBlock(() => import("@jasro/blocks/signup-04.tsx"), "Signup04");
export const Signup01 = lazyBlock(() => import("@jasro/blocks/signup-01.tsx"), "Signup01");
export const TestimonialsCarousel = lazyBlock(
  () => import("@jasro/blocks/testimonials-carousel.tsx"),
  "TestimonialsCarousel",
);
export const TestimonialsSingle = lazyBlock(
  () => import("@jasro/blocks/testimonials-single.tsx"),
  "TestimonialsSingle",
);
export const TestimonialsStory = lazyBlock(
  () => import("@jasro/blocks/testimonials-story.tsx"),
  "TestimonialsStory",
);
export const TestimonialsWall = lazyBlock(
  () => import("@jasro/blocks/testimonials-wall.tsx"),
  "TestimonialsWall",
);
export const Testimonials = lazyBlock(
  () => import("@jasro/blocks/testimonials.tsx"),
  "Testimonials",
);
export const VerifyCode04 = lazyBlock(
  () => import("@jasro/blocks/verify-code-04.tsx"),
  "VerifyCode04",
);
export const VerifyCode05 = lazyBlock(
  () => import("@jasro/blocks/verify-code-05.tsx"),
  "VerifyCode05",
);
export const VerifyCode02 = lazyBlock(
  () => import("@jasro/blocks/verify-code-02.tsx"),
  "VerifyCode02",
);
export const VerifyCode01 = lazyBlock(
  () => import("@jasro/blocks/verify-code-01.tsx"),
  "VerifyCode01",
);
export const VerifyCode03 = lazyBlock(
  () => import("@jasro/blocks/verify-code-03.tsx"),
  "VerifyCode03",
);
export const Cart = lazyBlock(() => import("@jasro/blocks/cart.tsx"), "Cart");
export const CartSheet = lazyBlock(() => import("@jasro/blocks/cart-sheet.tsx"), "CartSheet");
export const CartTable = lazyBlock(() => import("@jasro/blocks/cart-table.tsx"), "CartTable");
export const CartPromo = lazyBlock(() => import("@jasro/blocks/cart-promo.tsx"), "CartPromo");
export const CartEmpty = lazyBlock(() => import("@jasro/blocks/cart-empty.tsx"), "CartEmpty");
export const Checkout01 = lazyBlock(() => import("@jasro/blocks/checkout-01.tsx"), "Checkout01");
export const Checkout02 = lazyBlock(() => import("@jasro/blocks/checkout-02.tsx"), "Checkout02");
export const Checkout03 = lazyBlock(() => import("@jasro/blocks/checkout-03.tsx"), "Checkout03");
export const Catalog = lazyBlock(() => import("@jasro/blocks/catalog.tsx"), "Catalog");
export const CatalogFilters = lazyBlock(
  () => import("@jasro/blocks/catalog-filters.tsx"),
  "CatalogFilters",
);
export const CatalogTabs = lazyBlock(() => import("@jasro/blocks/catalog-tabs.tsx"), "CatalogTabs");
export const CatalogSearch = lazyBlock(
  () => import("@jasro/blocks/catalog-search.tsx"),
  "CatalogSearch",
);
export const CatalogSections = lazyBlock(
  () => import("@jasro/blocks/catalog-sections.tsx"),
  "CatalogSections",
);
export const Profile = lazyBlock(() => import("@jasro/blocks/profile.tsx"), "Profile");
export const ProfileCover = lazyBlock(
  () => import("@jasro/blocks/profile-cover.tsx"),
  "ProfileCover",
);
export const ProfileCard = lazyBlock(() => import("@jasro/blocks/profile-card.tsx"), "ProfileCard");
export const ProfileActivity = lazyBlock(
  () => import("@jasro/blocks/profile-activity.tsx"),
  "ProfileActivity",
);
export const ProfileWork = lazyBlock(() => import("@jasro/blocks/profile-work.tsx"), "ProfileWork");
export const Blog = lazyBlock(() => import("@jasro/blocks/blog.tsx"), "Blog");
export const BlogList = lazyBlock(() => import("@jasro/blocks/blog-list.tsx"), "BlogList");
export const BlogFeatured = lazyBlock(
  () => import("@jasro/blocks/blog-featured.tsx"),
  "BlogFeatured",
);
export const BlogTopics = lazyBlock(() => import("@jasro/blocks/blog-topics.tsx"), "BlogTopics");
export const BlogArticle = lazyBlock(() => import("@jasro/blocks/blog-article.tsx"), "BlogArticle");
export const Sidebar01 = lazyBlock(() => import("@jasro/blocks/sidebar-01.tsx"), "Sidebar01");
export const Stats01 = lazyBlock(() => import("@jasro/blocks/stats-01.tsx"), "Stats01");
export const Stats02 = lazyBlock(() => import("@jasro/blocks/stats-02.tsx"), "Stats02");
export const Stats03 = lazyBlock(() => import("@jasro/blocks/stats-03.tsx"), "Stats03");
export const Chart01 = lazyBlock(() => import("@jasro/blocks/chart-01.tsx"), "Chart01");
export const Chart02 = lazyBlock(() => import("@jasro/blocks/chart-02.tsx"), "Chart02");
export const Chart03 = lazyBlock(() => import("@jasro/blocks/chart-03.tsx"), "Chart03");
export const Table01 = lazyBlock(() => import("@jasro/blocks/table-01.tsx"), "Table01");
export const Table02 = lazyBlock(() => import("@jasro/blocks/table-02.tsx"), "Table02");
export const Table03 = lazyBlock(() => import("@jasro/blocks/table-03.tsx"), "Table03");
export const Table04 = lazyBlock(() => import("@jasro/blocks/table-04.tsx"), "Table04");
export const Table05 = lazyBlock(() => import("@jasro/blocks/table-05.tsx"), "Table05");
export const Table06 = lazyBlock(() => import("@jasro/blocks/table-06.tsx"), "Table06");
export const Board01 = lazyBlock(() => import("@jasro/blocks/board-01.tsx"), "Board01");
export const Board02 = lazyBlock(() => import("@jasro/blocks/board-02.tsx"), "Board02");
export const Board03 = lazyBlock(() => import("@jasro/blocks/board-03.tsx"), "Board03");
export const Board04 = lazyBlock(() => import("@jasro/blocks/board-04.tsx"), "Board04");
export const Mail01 = lazyBlock(() => import("@jasro/blocks/mail-01.tsx"), "Mail01");
export const Mail02 = lazyBlock(() => import("@jasro/blocks/mail-02.tsx"), "Mail02");
export const Mail03 = lazyBlock(() => import("@jasro/blocks/mail-03.tsx"), "Mail03");
export const Mail04 = lazyBlock(() => import("@jasro/blocks/mail-04.tsx"), "Mail04");
export const Mail05 = lazyBlock(() => import("@jasro/blocks/mail-05.tsx"), "Mail05");
export const Sidebar02 = lazyBlock(() => import("@jasro/blocks/sidebar-02.tsx"), "Sidebar02");
export const Sidebar03 = lazyBlock(() => import("@jasro/blocks/sidebar-03.tsx"), "Sidebar03");
export const Sidebar04 = lazyBlock(() => import("@jasro/blocks/sidebar-04.tsx"), "Sidebar04");
export const Sidebar05 = lazyBlock(() => import("@jasro/blocks/sidebar-05.tsx"), "Sidebar05");
export const Chart04 = lazyBlock(() => import("@jasro/blocks/chart-04.tsx"), "Chart04");
export const Chart05 = lazyBlock(() => import("@jasro/blocks/chart-05.tsx"), "Chart05");
export const Chart06 = lazyBlock(() => import("@jasro/blocks/chart-06.tsx"), "Chart06");
export const Chart07 = lazyBlock(() => import("@jasro/blocks/chart-07.tsx"), "Chart07");
export const Chart08 = lazyBlock(() => import("@jasro/blocks/chart-08.tsx"), "Chart08");
export const Stats04 = lazyBlock(() => import("@jasro/blocks/stats-04.tsx"), "Stats04");
export const Stats05 = lazyBlock(() => import("@jasro/blocks/stats-05.tsx"), "Stats05");
export const Stats06 = lazyBlock(() => import("@jasro/blocks/stats-06.tsx"), "Stats06");
