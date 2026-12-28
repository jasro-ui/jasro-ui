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
      },
      {
        id: "verify-code",
        title: m.block_verify_code_title(),
        description: m.block_verify_code_description(),
        words: m.block_verify_code_words(),
      },
      {
        id: "forgot-password",
        title: m.block_forgot_password_title(),
        description: m.block_forgot_password_description(),
        words: m.block_forgot_password_words(),
      },
      {
        id: "reset-password",
        title: m.block_reset_password_title(),
        description: m.block_reset_password_description(),
        words: m.block_reset_password_words(),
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
      },
      {
        id: "settings",
        title: m.block_settings_title(),
        description: m.block_settings_description(),
        words: m.block_settings_words(),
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
      },
      {
        id: "pricing",
        title: m.block_pricing_title(),
        description: m.block_pricing_description(),
        words: m.block_pricing_words(),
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
