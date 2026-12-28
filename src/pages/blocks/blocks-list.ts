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
            id: "login",
            title: m.block_login_simple_title(),
            description: m.block_login_simple_description(),
          },
          {
            id: "login-split",
            title: m.block_login_split_title(),
            description: m.block_login_split_description(),
          },
          {
            id: "login-code",
            title: m.block_login_code_title(),
            description: m.block_login_code_description(),
          },
          {
            id: "login-steps",
            title: m.block_login_steps_title(),
            description: m.block_login_steps_description(),
          },
          {
            id: "login-social",
            title: m.block_login_social_title(),
            description: m.block_login_social_description(),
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
            id: "signup",
            title: m.block_signup_simple_title(),
            description: m.block_signup_simple_description(),
          },
          {
            id: "signup-split",
            title: m.block_signup_split_title(),
            description: m.block_signup_split_description(),
          },
          {
            id: "signup-social",
            title: m.block_signup_social_title(),
            description: m.block_signup_social_description(),
          },
          {
            id: "signup-steps",
            title: m.block_signup_steps_title(),
            description: m.block_signup_steps_description(),
          },
          {
            id: "signup-company",
            title: m.block_signup_company_title(),
            description: m.block_signup_company_description(),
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
            id: "verify-code",
            title: m.block_verify_code_simple_title(),
            description: m.block_verify_code_simple_description(),
          },
          {
            id: "verify-code-split",
            title: m.block_verify_code_split_title(),
            description: m.block_verify_code_split_description(),
          },
          {
            id: "verify-email",
            title: m.block_verify_code_email_title(),
            description: m.block_verify_code_email_description(),
          },
          {
            id: "verify-code-app",
            title: m.block_verify_code_app_title(),
            description: m.block_verify_code_app_description(),
          },
          {
            id: "verify-code-setup",
            title: m.block_verify_code_setup_title(),
            description: m.block_verify_code_setup_description(),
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
            id: "forgot-password",
            title: m.block_forgot_password_simple_title(),
            description: m.block_forgot_password_simple_description(),
          },
          {
            id: "forgot-password-split",
            title: m.block_forgot_password_split_title(),
            description: m.block_forgot_password_split_description(),
          },
          {
            id: "forgot-password-phone",
            title: m.block_forgot_password_phone_title(),
            description: m.block_forgot_password_phone_description(),
          },
          {
            id: "forgot-password-code",
            title: m.block_forgot_password_code_title(),
            description: m.block_forgot_password_code_description(),
          },
          {
            id: "forgot-password-dialog",
            title: m.block_forgot_password_dialog_title(),
            description: m.block_forgot_password_dialog_description(),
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
            id: "reset-password",
            title: m.block_reset_password_simple_title(),
            description: m.block_reset_password_simple_description(),
          },
          {
            id: "reset-password-split",
            title: m.block_reset_password_split_title(),
            description: m.block_reset_password_split_description(),
          },
          {
            id: "reset-password-strength",
            title: m.block_reset_password_strength_title(),
            description: m.block_reset_password_strength_description(),
          },
          {
            id: "reset-password-current",
            title: m.block_reset_password_current_title(),
            description: m.block_reset_password_current_description(),
          },
          {
            id: "reset-password-expired",
            title: m.block_reset_password_expired_title(),
            description: m.block_reset_password_expired_description(),
          },
        ],
      },
    ],
  },
  {
    title: m.blocks_app(),
    items: [
      {
        id: "dashboard",
        title: m.block_dashboard_title(),
        description: m.block_dashboard_description(),
        words: m.block_dashboard_words(),
        variants: [
          {
            id: "dashboard",
            title: m.block_dashboard_simple_title(),
            description: m.block_dashboard_simple_description(),
          },
          {
            id: "dashboard-analytics",
            title: m.block_dashboard_analytics_title(),
            description: m.block_dashboard_analytics_description(),
          },
          {
            id: "dashboard-table",
            title: m.block_dashboard_table_title(),
            description: m.block_dashboard_table_description(),
          },
          {
            id: "dashboard-board",
            title: m.block_dashboard_board_title(),
            description: m.block_dashboard_board_description(),
          },
          {
            id: "dashboard-mail",
            title: m.block_dashboard_mail_title(),
            description: m.block_dashboard_mail_description(),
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
    ],
  },
  {
    title: m.blocks_landing(),
    items: [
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
