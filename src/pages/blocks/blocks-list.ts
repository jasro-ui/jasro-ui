import { m } from "@/paraglide/messages.js";

export interface BlockVariant {
  /** Имя в команде установки и в адресе просмотра на весь экран. */
  id: string;
  title: string;
  description: string;
}

export interface BlockItem {
  /** Адрес страницы, а если вариантов нет, то и имя в команде установки. */
  id: string;
  title: string;
  description: string;
  /** Слова, по которым блок находит поиск. */
  words: string;
  /** Разный вид одного блока: все варианты показаны на одной странице. */
  variants?: BlockVariant[];
}

/**
 * Все блоки по разделам: для сайдбара, поиска и самих страниц. Функция, потому что язык у каждого
 * запроса свой.
 */
export const getBlockGroups = (): { title: string; items: BlockItem[] }[] => [
  {
    title: m.blocks_auth(),
    items: [
      {
        id: "login",
        title: m.block_login_title(),
        description: m.block_login_description(),
        words: m.block_login_words(),
        variants: [
          {
            id: "login-01",
            title: m.block_login_01_title(),
            description: m.block_login_01_description(),
          },
          {
            id: "login-02",
            title: m.block_login_02_title(),
            description: m.block_login_02_description(),
          },
          {
            id: "login-03",
            title: m.block_login_03_title(),
            description: m.block_login_03_description(),
          },
          {
            id: "login-04",
            title: m.block_login_04_title(),
            description: m.block_login_04_description(),
          },
          {
            id: "login-05",
            title: m.block_login_05_title(),
            description: m.block_login_05_description(),
          },
          {
            id: "login-06",
            title: m.block_login_06_title(),
            description: m.block_login_06_description(),
          },
          {
            id: "login-07",
            title: m.block_login_07_title(),
            description: m.block_login_07_description(),
          },
          {
            id: "login-08",
            title: m.block_login_08_title(),
            description: m.block_login_08_description(),
          },
        ],
      },
      {
        id: "signup",
        title: m.block_signup_title(),
        description: m.block_signup_description(),
        words: m.block_signup_words(),
        variants: [
          {
            id: "signup-01",
            title: m.block_signup_01_title(),
            description: m.block_signup_01_description(),
          },
          {
            id: "signup-02",
            title: m.block_signup_02_title(),
            description: m.block_signup_02_description(),
          },
          {
            id: "signup-03",
            title: m.block_signup_03_title(),
            description: m.block_signup_03_description(),
          },
          {
            id: "signup-04",
            title: m.block_signup_04_title(),
            description: m.block_signup_04_description(),
          },
          {
            id: "signup-05",
            title: m.block_signup_05_title(),
            description: m.block_signup_05_description(),
          },
          {
            id: "signup-06",
            title: m.block_signup_06_title(),
            description: m.block_signup_06_description(),
          },
          {
            id: "signup-07",
            title: m.block_signup_07_title(),
            description: m.block_signup_07_description(),
          },
        ],
      },
      {
        id: "verify-code",
        title: m.block_verify_code_title(),
        description: m.block_verify_code_description(),
        words: m.block_verify_code_words(),
        variants: [
          {
            id: "verify-code-01",
            title: m.block_verify_code_01_title(),
            description: m.block_verify_code_01_description(),
          },
          {
            id: "verify-code-02",
            title: m.block_verify_code_02_title(),
            description: m.block_verify_code_02_description(),
          },
          {
            id: "verify-code-03",
            title: m.block_verify_code_03_title(),
            description: m.block_verify_code_03_description(),
          },
          {
            id: "verify-code-04",
            title: m.block_verify_code_04_title(),
            description: m.block_verify_code_04_description(),
          },
          {
            id: "verify-code-05",
            title: m.block_verify_code_05_title(),
            description: m.block_verify_code_05_description(),
          },
        ],
      },
      {
        id: "forgot-password",
        title: m.block_forgot_password_title(),
        description: m.block_forgot_password_description(),
        words: m.block_forgot_password_words(),
        variants: [
          {
            id: "forgot-password-01",
            title: m.block_forgot_password_01_title(),
            description: m.block_forgot_password_01_description(),
          },
          {
            id: "forgot-password-02",
            title: m.block_forgot_password_02_title(),
            description: m.block_forgot_password_02_description(),
          },
          {
            id: "forgot-password-03",
            title: m.block_forgot_password_03_title(),
            description: m.block_forgot_password_03_description(),
          },
          {
            id: "forgot-password-04",
            title: m.block_forgot_password_04_title(),
            description: m.block_forgot_password_04_description(),
          },
          {
            id: "forgot-password-05",
            title: m.block_forgot_password_05_title(),
            description: m.block_forgot_password_05_description(),
          },
        ],
      },
      {
        id: "reset-password",
        title: m.block_reset_password_title(),
        description: m.block_reset_password_description(),
        words: m.block_reset_password_words(),
        variants: [
          {
            id: "reset-password-01",
            title: m.block_reset_password_01_title(),
            description: m.block_reset_password_01_description(),
          },
          {
            id: "reset-password-02",
            title: m.block_reset_password_02_title(),
            description: m.block_reset_password_02_description(),
          },
          {
            id: "reset-password-03",
            title: m.block_reset_password_03_title(),
            description: m.block_reset_password_03_description(),
          },
          {
            id: "reset-password-04",
            title: m.block_reset_password_04_title(),
            description: m.block_reset_password_04_description(),
          },
          {
            id: "reset-password-05",
            title: m.block_reset_password_05_title(),
            description: m.block_reset_password_05_description(),
          },
        ],
      },
    ],
  },
  {
    title: m.blocks_app(),
    items: [
      {
        id: "sidebar",
        title: m.block_sidebar_title(),
        description: m.block_sidebar_description(),
        words: m.block_sidebar_words(),
        variants: [
          {
            id: "sidebar-01",
            title: m.block_sidebar_01_title(),
            description: m.block_sidebar_01_description(),
          },
          {
            id: "sidebar-02",
            title: m.block_sidebar_02_title(),
            description: m.block_sidebar_02_description(),
          },
          {
            id: "sidebar-03",
            title: m.block_sidebar_03_title(),
            description: m.block_sidebar_03_description(),
          },
          {
            id: "sidebar-04",
            title: m.block_sidebar_04_title(),
            description: m.block_sidebar_04_description(),
          },
          {
            id: "sidebar-05",
            title: m.block_sidebar_05_title(),
            description: m.block_sidebar_05_description(),
          },
        ],
      },
      {
        id: "stats",
        title: m.block_stats_title(),
        description: m.block_stats_description(),
        words: m.block_stats_words(),
        variants: [
          {
            id: "stats-01",
            title: m.block_stats_01_title(),
            description: m.block_stats_01_description(),
          },
          {
            id: "stats-02",
            title: m.block_stats_02_title(),
            description: m.block_stats_02_description(),
          },
          {
            id: "stats-03",
            title: m.block_stats_03_title(),
            description: m.block_stats_03_description(),
          },
          {
            id: "stats-04",
            title: m.block_stats_04_title(),
            description: m.block_stats_04_description(),
          },
          {
            id: "stats-05",
            title: m.block_stats_05_title(),
            description: m.block_stats_05_description(),
          },
          {
            id: "stats-06",
            title: m.block_stats_06_title(),
            description: m.block_stats_06_description(),
          },
        ],
      },
      {
        id: "chart",
        title: m.block_chart_title(),
        description: m.block_chart_description(),
        words: m.block_chart_words(),
        variants: [
          {
            id: "chart-01",
            title: m.block_chart_01_title(),
            description: m.block_chart_01_description(),
          },
          {
            id: "chart-02",
            title: m.block_chart_02_title(),
            description: m.block_chart_02_description(),
          },
          {
            id: "chart-03",
            title: m.block_chart_03_title(),
            description: m.block_chart_03_description(),
          },
          {
            id: "chart-04",
            title: m.block_chart_04_title(),
            description: m.block_chart_04_description(),
          },
          {
            id: "chart-05",
            title: m.block_chart_05_title(),
            description: m.block_chart_05_description(),
          },
          {
            id: "chart-06",
            title: m.block_chart_06_title(),
            description: m.block_chart_06_description(),
          },
          {
            id: "chart-07",
            title: m.block_chart_07_title(),
            description: m.block_chart_07_description(),
          },
          {
            id: "chart-08",
            title: m.block_chart_08_title(),
            description: m.block_chart_08_description(),
          },
        ],
      },
      {
        id: "table",
        title: m.block_table_title(),
        description: m.block_table_description(),
        words: m.block_table_words(),
        variants: [
          {
            id: "table-01",
            title: m.block_table_01_title(),
            description: m.block_table_01_description(),
          },
          {
            id: "table-02",
            title: m.block_table_02_title(),
            description: m.block_table_02_description(),
          },
          {
            id: "table-03",
            title: m.block_table_03_title(),
            description: m.block_table_03_description(),
          },
          {
            id: "table-04",
            title: m.block_table_04_title(),
            description: m.block_table_04_description(),
          },
          {
            id: "table-05",
            title: m.block_table_05_title(),
            description: m.block_table_05_description(),
          },
          {
            id: "table-06",
            title: m.block_table_06_title(),
            description: m.block_table_06_description(),
          },
        ],
      },
      {
        id: "board",
        title: m.block_board_title(),
        description: m.block_board_description(),
        words: m.block_board_words(),
        variants: [
          {
            id: "board-01",
            title: m.block_board_01_title(),
            description: m.block_board_01_description(),
          },
          {
            id: "board-02",
            title: m.block_board_02_title(),
            description: m.block_board_02_description(),
          },
          {
            id: "board-03",
            title: m.block_board_03_title(),
            description: m.block_board_03_description(),
          },
          {
            id: "board-04",
            title: m.block_board_04_title(),
            description: m.block_board_04_description(),
          },
        ],
      },
      {
        id: "mail",
        title: m.block_mail_title(),
        description: m.block_mail_description(),
        words: m.block_mail_words(),
        variants: [
          {
            id: "mail-01",
            title: m.block_mail_01_title(),
            description: m.block_mail_01_description(),
          },
          {
            id: "mail-02",
            title: m.block_mail_02_title(),
            description: m.block_mail_02_description(),
          },
          {
            id: "mail-03",
            title: m.block_mail_03_title(),
            description: m.block_mail_03_description(),
          },
          {
            id: "mail-04",
            title: m.block_mail_04_title(),
            description: m.block_mail_04_description(),
          },
          {
            id: "mail-05",
            title: m.block_mail_05_title(),
            description: m.block_mail_05_description(),
          },
        ],
      },
      {
        id: "settings",
        title: m.block_settings_title(),
        description: m.block_settings_description(),
        words: m.block_settings_words(),
        variants: [
          {
            id: "settings",
            title: m.block_settings_simple_title(),
            description: m.block_settings_simple_description(),
          },
          {
            id: "settings-team",
            title: m.block_settings_team_title(),
            description: m.block_settings_team_description(),
          },
          {
            id: "settings-billing",
            title: m.block_settings_billing_title(),
            description: m.block_settings_billing_description(),
          },
          {
            id: "settings-notifications",
            title: m.block_settings_notifications_title(),
            description: m.block_settings_notifications_description(),
          },
          {
            id: "settings-security",
            title: m.block_settings_security_title(),
            description: m.block_settings_security_description(),
          },
        ],
      },
      {
        id: "profile",
        title: m.block_profile_title(),
        description: m.block_profile_description(),
        words: m.block_profile_words(),
        variants: [
          {
            id: "profile",
            title: m.block_profile_simple_title(),
            description: m.block_profile_simple_description(),
          },
          {
            id: "profile-cover",
            title: m.block_profile_cover_title(),
            description: m.block_profile_cover_description(),
          },
          {
            id: "profile-card",
            title: m.block_profile_card_title(),
            description: m.block_profile_card_description(),
          },
          {
            id: "profile-activity",
            title: m.block_profile_activity_title(),
            description: m.block_profile_activity_description(),
          },
          {
            id: "profile-work",
            title: m.block_profile_work_title(),
            description: m.block_profile_work_description(),
          },
        ],
      },
    ],
  },
  {
    title: m.blocks_landing(),
    items: [
      {
        id: "header",
        title: m.block_header_title(),
        description: m.block_header_description(),
        words: m.block_header_words(),
        variants: [
          {
            id: "header",
            title: m.block_header_simple_title(),
            description: m.block_header_simple_description(),
          },
          {
            id: "header-center",
            title: m.block_header_center_title(),
            description: m.block_header_center_description(),
          },
          {
            id: "header-groups",
            title: m.block_header_groups_title(),
            description: m.block_header_groups_description(),
          },
          {
            id: "header-shop",
            title: m.block_header_shop_title(),
            description: m.block_header_shop_description(),
          },
          {
            id: "header-floating",
            title: m.block_header_floating_title(),
            description: m.block_header_floating_description(),
          },
        ],
      },
      {
        id: "hero",
        title: m.block_hero_title(),
        description: m.block_hero_description(),
        words: m.block_hero_words(),
        variants: [
          {
            id: "hero",
            title: m.block_hero_simple_title(),
            description: m.block_hero_simple_description(),
          },
          {
            id: "hero-split",
            title: m.block_hero_split_title(),
            description: m.block_hero_split_description(),
          },
          {
            id: "hero-image",
            title: m.block_hero_image_title(),
            description: m.block_hero_image_description(),
          },
          {
            id: "hero-form",
            title: m.block_hero_form_title(),
            description: m.block_hero_form_description(),
          },
          {
            id: "hero-features",
            title: m.block_hero_features_title(),
            description: m.block_hero_features_description(),
          },
        ],
      },
      {
        id: "pricing",
        title: m.block_pricing_title(),
        description: m.block_pricing_description(),
        words: m.block_pricing_words(),
        variants: [
          {
            id: "pricing",
            title: m.block_pricing_simple_title(),
            description: m.block_pricing_simple_description(),
          },
          {
            id: "pricing-compare",
            title: m.block_pricing_compare_title(),
            description: m.block_pricing_compare_description(),
          },
          {
            id: "pricing-single",
            title: m.block_pricing_single_title(),
            description: m.block_pricing_single_description(),
          },
          {
            id: "pricing-slider",
            title: m.block_pricing_slider_title(),
            description: m.block_pricing_slider_description(),
          },
          {
            id: "pricing-questions",
            title: m.block_pricing_questions_title(),
            description: m.block_pricing_questions_description(),
          },
        ],
      },
      {
        id: "testimonials",
        title: m.block_testimonials_title(),
        description: m.block_testimonials_description(),
        words: m.block_testimonials_words(),
        variants: [
          {
            id: "testimonials",
            title: m.block_testimonials_simple_title(),
            description: m.block_testimonials_simple_description(),
          },
          {
            id: "testimonials-single",
            title: m.block_testimonials_single_title(),
            description: m.block_testimonials_single_description(),
          },
          {
            id: "testimonials-carousel",
            title: m.block_testimonials_carousel_title(),
            description: m.block_testimonials_carousel_description(),
          },
          {
            id: "testimonials-wall",
            title: m.block_testimonials_wall_title(),
            description: m.block_testimonials_wall_description(),
          },
          {
            id: "testimonials-story",
            title: m.block_testimonials_story_title(),
            description: m.block_testimonials_story_description(),
          },
        ],
      },
      {
        id: "faq",
        title: m.block_faq_title(),
        description: m.block_faq_description(),
        words: m.block_faq_words(),
        variants: [
          {
            id: "faq",
            title: m.block_faq_simple_title(),
            description: m.block_faq_simple_description(),
          },
          {
            id: "faq-split",
            title: m.block_faq_split_title(),
            description: m.block_faq_split_description(),
          },
          {
            id: "faq-grid",
            title: m.block_faq_grid_title(),
            description: m.block_faq_grid_description(),
          },
          {
            id: "faq-topics",
            title: m.block_faq_topics_title(),
            description: m.block_faq_topics_description(),
          },
          {
            id: "faq-search",
            title: m.block_faq_search_title(),
            description: m.block_faq_search_description(),
          },
        ],
      },
      {
        id: "contact",
        title: m.block_contact_title(),
        description: m.block_contact_description(),
        words: m.block_contact_words(),
        variants: [
          {
            id: "contact",
            title: m.block_contact_simple_title(),
            description: m.block_contact_simple_description(),
          },
          {
            id: "contact-split",
            title: m.block_contact_split_title(),
            description: m.block_contact_split_description(),
          },
          {
            id: "contact-cards",
            title: m.block_contact_cards_title(),
            description: m.block_contact_cards_description(),
          },
          {
            id: "contact-support",
            title: m.block_contact_support_title(),
            description: m.block_contact_support_description(),
          },
          {
            id: "contact-call",
            title: m.block_contact_call_title(),
            description: m.block_contact_call_description(),
          },
        ],
      },
      {
        id: "footer",
        title: m.block_footer_title(),
        description: m.block_footer_description(),
        words: m.block_footer_words(),
        variants: [
          {
            id: "footer",
            title: m.block_footer_simple_title(),
            description: m.block_footer_simple_description(),
          },
          {
            id: "footer-line",
            title: m.block_footer_line_title(),
            description: m.block_footer_line_description(),
          },
          {
            id: "footer-subscribe",
            title: m.block_footer_subscribe_title(),
            description: m.block_footer_subscribe_description(),
          },
          {
            id: "footer-action",
            title: m.block_footer_action_title(),
            description: m.block_footer_action_description(),
          },
          {
            id: "footer-large",
            title: m.block_footer_large_title(),
            description: m.block_footer_large_description(),
          },
        ],
      },
      {
        id: "blog",
        title: m.block_blog_title(),
        description: m.block_blog_description(),
        words: m.block_blog_words(),
        variants: [
          {
            id: "blog",
            title: m.block_blog_simple_title(),
            description: m.block_blog_simple_description(),
          },
          {
            id: "blog-list",
            title: m.block_blog_list_title(),
            description: m.block_blog_list_description(),
          },
          {
            id: "blog-featured",
            title: m.block_blog_featured_title(),
            description: m.block_blog_featured_description(),
          },
          {
            id: "blog-topics",
            title: m.block_blog_topics_title(),
            description: m.block_blog_topics_description(),
          },
          {
            id: "blog-article",
            title: m.block_blog_article_title(),
            description: m.block_blog_article_description(),
          },
        ],
      },
    ],
  },
  {
    title: m.blocks_shop(),
    items: [
      {
        id: "product-card",
        title: m.block_product_title(),
        description: m.block_product_description(),
        words: m.block_product_words(),
        variants: [
          {
            id: "product-card",
            title: m.block_product_simple_title(),
            description: m.block_product_simple_description(),
          },
          {
            id: "product-card-sale",
            title: m.block_product_sale_title(),
            description: m.block_product_sale_description(),
          },
          {
            id: "product-card-options",
            title: m.block_product_options_title(),
            description: m.block_product_options_description(),
          },
          {
            id: "product-card-row",
            title: m.block_product_row_title(),
            description: m.block_product_row_description(),
          },
          {
            id: "product-card-cover",
            title: m.block_product_cover_title(),
            description: m.block_product_cover_description(),
          },
        ],
      },
      {
        id: "catalog",
        title: m.block_catalog_title(),
        description: m.block_catalog_description(),
        words: m.block_catalog_words(),
        variants: [
          {
            id: "catalog",
            title: m.block_catalog_simple_title(),
            description: m.block_catalog_simple_description(),
          },
          {
            id: "catalog-filters",
            title: m.block_catalog_filters_title(),
            description: m.block_catalog_filters_description(),
          },
          {
            id: "catalog-tabs",
            title: m.block_catalog_tabs_title(),
            description: m.block_catalog_tabs_description(),
          },
          {
            id: "catalog-search",
            title: m.block_catalog_search_title(),
            description: m.block_catalog_search_description(),
          },
          {
            id: "catalog-sections",
            title: m.block_catalog_sections_title(),
            description: m.block_catalog_sections_description(),
          },
        ],
      },
      {
        id: "cart",
        title: m.block_cart_title(),
        description: m.block_cart_description(),
        words: m.block_cart_words(),
        variants: [
          {
            id: "cart",
            title: m.block_cart_page_title(),
            description: m.block_cart_page_description(),
          },
          {
            id: "cart-sheet",
            title: m.block_cart_sheet_title(),
            description: m.block_cart_sheet_description(),
          },
          {
            id: "cart-table",
            title: m.block_cart_table_title(),
            description: m.block_cart_table_description(),
          },
          {
            id: "cart-promo",
            title: m.block_cart_promo_title(),
            description: m.block_cart_promo_description(),
          },
          {
            id: "cart-empty",
            title: m.block_cart_empty_title(),
            description: m.block_cart_empty_description(),
          },
        ],
      },
      {
        id: "checkout",
        title: m.block_checkout_title(),
        description: m.block_checkout_description(),
        words: m.block_checkout_words(),
        variants: [
          {
            id: "checkout-01",
            title: m.block_checkout_01_title(),
            description: m.block_checkout_01_description(),
          },
          {
            id: "checkout-02",
            title: m.block_checkout_02_title(),
            description: m.block_checkout_02_description(),
          },
          {
            id: "checkout-03",
            title: m.block_checkout_03_title(),
            description: m.block_checkout_03_description(),
          },
        ],
      },
    ],
  },
];

const getBlocks = () => getBlockGroups().flatMap(({ items }) => items);

export const findBlock = (id: string) => getBlocks().find((block) => block.id === id);

/** Блок, на странице которого показан этот вариант. */
export const findPageOf = (variant: string) =>
  getBlocks().find(
    ({ id, variants }) => variants?.some((item) => item.id === variant) ?? id === variant,
  );

/** Соседние блоки в порядке сайдбара. */
export function getNeighbors(id: string) {
  const blocks = getBlocks();
  const index = blocks.findIndex((block) => block.id === id);
  return { prev: blocks[index - 1], next: blocks[index + 1] };
}
