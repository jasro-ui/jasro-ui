import type { CartItem } from "@jasro/blocks/cart.tsx";
import type { Member } from "@jasro/blocks/settings-team.tsx";
import { Skeleton } from "@jasro/skeleton.tsx";
import { type ComponentType, type ReactNode, useState } from "react";

import { findBlock } from "@/pages/blocks/blocks-list.ts";
import {
  ContactCall,
  ContactCards,
  ContactSplit,
  ContactSupport,
  Contact,
  Sidebar01,
  Sidebar02,
  Sidebar03,
  Sidebar04,
  Sidebar05,
  Stats01,
  Stats02,
  Stats03,
  Stats04,
  Stats05,
  Stats06,
  Chart01,
  Chart02,
  Chart03,
  Chart04,
  Chart05,
  Chart06,
  Chart07,
  Chart08,
  Table01,
  Table02,
  Table03,
  Table04,
  Table05,
  Table06,
  Board01,
  Board02,
  Board03,
  Board04,
  Mail01,
  Mail02,
  Mail03,
  Mail04,
  Mail05,
  FaqGrid,
  FaqSearch,
  FaqSplit,
  FaqTopics,
  Faq,
  FooterAction,
  FooterLarge,
  FooterLine,
  FooterSubscribe,
  Footer,
  ForgotPassword04,
  ForgotPassword05,
  ForgotPassword03,
  ForgotPassword02,
  ForgotPassword01,
  Header,
  HeaderCenter,
  HeaderFloating,
  HeaderGroups,
  HeaderShop,
  HeroFeatures,
  HeroForm,
  HeroImage,
  HeroSplit,
  Hero,
  Login04,
  Login03,
  Login06,
  Login02,
  Login05,
  Login01,
  Login07,
  Login08,
  PricingCompare,
  PricingQuestions,
  PricingSingle,
  PricingSlider,
  Pricing,
  ProductCard,
  ProductCardSale,
  ProductCardOptions,
  ProductCardRow,
  ProductCardCover,
  ResetPassword04,
  ResetPassword05,
  ResetPassword02,
  ResetPassword03,
  ResetPassword01,
  SettingsBilling,
  SettingsNotifications,
  SettingsSecurity,
  SettingsTeam,
  Settings,
  Signup05,
  Signup03,
  Signup02,
  Signup04,
  Signup01,
  Signup06,
  Signup07,
  TestimonialsCarousel,
  TestimonialsSingle,
  TestimonialsStory,
  TestimonialsWall,
  Testimonials,
  VerifyCode04,
  VerifyCode05,
  VerifyCode02,
  VerifyCode01,
  VerifyCode03,
  Cart,
  CartSheet,
  CartTable,
  CartPromo,
  CartEmpty,
  Checkout01,
  Checkout02,
  Checkout03,
  Catalog,
  CatalogFilters,
  CatalogTabs,
  CatalogSearch,
  CatalogSections,
  Profile,
  ProfileCover,
  ProfileCard,
  ProfileActivity,
  ProfileWork,
  Blog,
  BlogList,
  BlogFeatured,
  BlogTopics,
  BlogArticle,
} from "@/pages/blocks/lazy-blocks.ts";
import { localizeHref } from "@/paraglide/runtime.js";

/** Вместо сервера: кнопка секунду показывает загрузку. */
const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 1000));
const doNothing = () => {};

/** В примере чата собеседник отвечает сам. */
const answer = async () => {
  await wait();
  return "Sure, I will write to you when the courier leaves.";
};

interface PreviewProps {
  /** Блок открыт на весь экран: и соседние блоки открываем так же. */
  full?: boolean;
}

/** На весь экран открываем первый вариант: у страницы с вариантами своего блока может не быть. */
const linkTo = (id: string, full?: boolean) =>
  localizeHref(full ? `/view/${findBlock(id)?.variants?.[0]?.id ?? id}` : `/blocks/${id}`);

/** Подходит только код 123456, чтобы было видно и ошибку. */
async function checkCode(code: string) {
  await wait();
  if (code !== "123456") throw new Error("Wrong code. Here only 123456 works.");
}

const profile = {
  name: "Aziza Karimova",
  email: "aziza@example.com",
  about: "Designer from Tashkent.",
  news: false,
  security: true,
};

const billing = {
  plan: { title: "Team", price: "$24 a month", nextPayment: "January 12" },
  usage: [
    { title: "People", used: 7, limit: 20 },
    { title: "Storage, GB", used: 82, limit: 100 },
  ],
  card: "Visa, ends with 4242",
  invoices: [
    { id: "3", date: "December 12", total: "$24.00", paid: true, href: "#invoice" },
    { id: "2", date: "November 12", total: "$24.00", paid: true, href: "#invoice" },
    { id: "1", date: "October 12", total: "$24.00", paid: true, href: "#invoice" },
  ],
};

const team: Member[] = [
  { id: "1", name: "Aziza Karimova", email: "aziza@example.com", role: "Owner" },
  { id: "2", name: "Timur Aliev", email: "timur@example.com", role: "Admin" },
  { id: "3", name: "Olga Petrova", email: "olga@example.com", role: "Editor" },
];

const devices = [
  { id: "1", device: "Chrome on Windows", place: "Tashkent, now", current: true },
  { id: "2", device: "Safari on iPhone", place: "Tashkent, 2 hours ago" },
  { id: "3", device: "Firefox on Linux", place: "Samarkand, 5 days ago" },
];

const stock = [
  { name: "Desk lamp", image: "/blocks/lamp.svg", price: 40, left: 34, full: 50, isOnSale: true },
  { name: "Oak chair", image: "/blocks/chair.svg", price: 118, left: 4, full: 20, isOnSale: true },
  { name: "Clay vase", image: "/blocks/vase.svg", price: 32, left: 0, full: 40, isOnSale: false },
  { name: "Morning mug", image: "/blocks/mug.svg", price: 22, left: 96, full: 120, isOnSale: true },
];

const popular = [
  { name: "Desk lamp", image: "/blocks/lamp.svg", sold: 86, total: 3440 },
  { name: "Oak chair", image: "/blocks/chair.svg", sold: 24, total: 2870 },
  { name: "Clay vase", image: "/blocks/vase.svg", sold: 61, total: 1952 },
  { name: "Morning mug", image: "/blocks/mug.svg", sold: 57, total: 1254 },
];

/** Вместо содержимого страницы: у сайдбаров показываем только их самих. */
function PageSkeleton() {
  return (
    <>
      <div className="grid grid-cols-2 gap-4 @5xl:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <Skeleton key={item} animated={false} className="h-24 rounded-(--jasro-radius-xl)" />
        ))}
      </div>
      <Skeleton animated={false} className="h-auto min-h-64 flex-1 rounded-(--jasro-radius-xl)" />
    </>
  );
}

function DocumentSkeleton() {
  return (
    <div className="mx-auto grid w-full max-w-xl gap-3 py-4">
      <Skeleton animated={false} className="mb-3 h-7 w-1/2" />
      {["w-full", "w-11/12", "w-full", "w-2/3"].map((width) => (
        <Skeleton key={width} animated={false} className={width} />
      ))}
      <Skeleton animated={false} className="my-3 h-40 rounded-(--jasro-radius-xl)" />
      {["w-full", "w-5/6", "w-3/4"].map((width) => (
        <Skeleton key={width} animated={false} className={width} />
      ))}
    </div>
  );
}

function ChatSkeleton() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-4">
      <Skeleton animated={false} className="h-12 w-2/3 self-end rounded-(--jasro-radius-xl)" />
      <Skeleton animated={false} className="h-24 w-5/6 rounded-(--jasro-radius-xl)" />
      <Skeleton animated={false} className="h-12 w-1/2 self-end rounded-(--jasro-radius-xl)" />
      <Skeleton animated={false} className="mt-auto h-14 rounded-(--jasro-radius-xl)" />
    </div>
  );
}

function AdminPreview({ full }: { full?: boolean }) {
  const [page, setPage] = useState("Overview");

  return (
    <Sidebar01 page={page} onNavigate={setPage} className={full ? undefined : "h-160"}>
      <PageSkeleton />
    </Sidebar01>
  );
}

function TeamPreview() {
  const [members, setMembers] = useState(team);
  return (
    <SettingsTeam
      members={members}
      onInvite={wait}
      onRoleChange={(id, role) =>
        setMembers((all) => all.map((member) => (member.id === id ? { ...member, role } : member)))
      }
      onRemove={(id) => setMembers((all) => all.filter((member) => member.id !== id))}
    />
  );
}

function SecurityPreview({ full }: PreviewProps) {
  const [sessions, setSessions] = useState(devices);
  const [twoStep, setTwoStep] = useState(true);
  return (
    <SettingsSecurity
      sessions={sessions}
      onSignOut={(id) => setSessions((all) => all.filter((session) => session.id !== id))}
      twoStep={twoStep}
      onTwoStepChange={setTwoStep}
      onPassword={wait}
      forgotHref={linkTo("forgot-password", full)}
    />
  );
}

/** Шапка вместе с началом страницы: так видно, как она на ней стоит. */
function Page({ children }: { children: ReactNode }) {
  return <div className="w-full self-stretch">{children}</div>;
}

const headerLinks = (id: string, full?: boolean) => ({
  // Название ведёт на эту же страницу: своей главной у примера нет
  homeHref: linkTo(id === "header" || full ? id : `header#${id}`, full),
  loginHref: linkTo("login", full),
  startHref: linkTo("signup", full),
});

/** Место для товаров под шапкой магазина. */
function ShopPage() {
  return (
    <div className="@container p-4">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 @3xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index} className="grid gap-3">
            <Skeleton
              animated={false}
              className="aspect-square h-auto w-full rounded-(--jasro-radius-lg)"
            />
            <Skeleton animated={false} className="h-4 w-3/4" />
            <Skeleton animated={false} className="h-4 w-1/3" />
          </div>
        ))}
      </div>
    </div>
  );
}

const products = [
  { title: "Clay mug", price: "$24", image: "/blocks/mug-clay.svg", href: "#mug" },
  { title: "Table lamp", price: "$68", image: "/blocks/lamp.svg", href: "#lamp" },
  { title: "Soft chair", price: "$190", image: "/blocks/chair.svg", href: "#chair" },
  { title: "Tall vase", price: "$42", image: "/blocks/vase.svg", href: "#vase" },
];

const mug = {
  title: "Morning mug",
  text: "Heavy, warm in the hands and fine in a dishwasher.",
  colors: [
    { title: "Milk", color: "#f3ede4", image: "/blocks/mug.svg" },
    { title: "Clay", color: "#c47c5a", image: "/blocks/mug-clay.svg" },
    { title: "Coal", color: "#454140", image: "/blocks/mug-dark.svg" },
  ],
  sizes: [
    { title: "250 ml", price: "$22" },
    { title: "350 ml", price: "$24" },
    { title: "500 ml", price: "$28", soldOut: true },
  ],
};

const marks = [
  { rating: 4.8, reviews: 128 },
  { rating: 4.6, reviews: 41 },
  { rating: 4.9, reviews: 17 },
  { rating: 4.3, reviews: 9 },
];

const catalog = [
  { title: "Clay mug", price: 24, kind: "Kitchen", image: "/blocks/mug-clay.svg", href: "#clay" },
  { title: "Table lamp", price: 68, kind: "Light", image: "/blocks/lamp.svg", href: "#lamp" },
  {
    title: "Soft chair",
    price: 190,
    kind: "Furniture",
    image: "/blocks/chair.svg",
    href: "#chair",
  },
  { title: "Tall vase", price: 42, kind: "Decor", image: "/blocks/vase.svg", href: "#vase" },
  { title: "Milk mug", price: 22, kind: "Kitchen", image: "/blocks/mug.svg", href: "#milk" },
  { title: "Coal mug", price: 26, kind: "Kitchen", image: "/blocks/mug-dark.svg", href: "#coal" },
];

const shopSections = [
  { title: "Light", text: "Lamps for a desk and a bed", image: "/blocks/lamp.svg", href: "#light" },
  { title: "Kitchen", text: "Mugs and plates", image: "/blocks/mug-clay.svg", href: "#kitchen" },
  { title: "Furniture", text: "Chairs and tables", image: "/blocks/chair.svg", href: "#furniture" },
  { title: "Decor", text: "Vases and small things", image: "/blocks/vase.svg", href: "#decor" },
  { title: "Gifts", text: "Ready in a box", image: "/blocks/mug.svg", href: "#gifts" },
];

const cart: CartItem[] = [
  {
    id: "1",
    title: "Clay mug",
    text: "350 ml",
    price: 24,
    count: 2,
    image: "/blocks/mug-clay.svg",
    href: "#clay",
  },
  {
    id: "2",
    title: "Table lamp",
    text: "Warm light",
    price: 68,
    count: 1,
    image: "/blocks/lamp.svg",
    href: "#lamp",
  },
];

const order = async () => {
  await wait();
  return "1024";
};

/** Список корзины живёт в приложении, здесь вместо него состояние. */
function useCart() {
  const [items, setItems] = useState(cart);
  return {
    items,
    onCountChange: (id: string, count: number) =>
      setItems((all) => all.map((item) => (item.id === id ? { ...item, count } : item))),
    onRemove: (id: string) => setItems((all) => all.filter((item) => item.id !== id)),
    checkoutHref: "#checkout",
  };
}

const CartPreview = () => <Cart {...useCart()} />;
const CartSheetPreview = () => <CartSheet {...useCart()} />;
const CartTablePreview = () => <CartTable {...useCart()} />;

function CartPromoPreview() {
  return (
    <CartPromo
      {...useCart()}
      freeFrom={150}
      onPromo={async (code) => {
        await wait();
        if (code.toUpperCase() !== "JASRO") throw new Error("No such code. Here only JASRO works.");
        return 0.1;
      }}
    />
  );
}

const person = {
  name: "Aziza Karimova",
  job: "Designer, Tashkent",
  about: "I draw interfaces that are easy to use and write about how I do it.",
};

const people = [
  person,
  { name: "Timur Aliev", job: "Developer", about: "Builds the server part and keeps it fast." },
  { name: "Olga Petrova", job: "Editor", about: "Makes long texts short and clear." },
];

const numbers = [
  { title: "Works", value: "48" },
  { title: "Followers", value: "1,204" },
  { title: "Follows", value: "86" },
];

const events = [
  {
    id: "1",
    title: "Published a work",
    text: "A calm calendar for a small team.",
    time: "2 hours ago",
  },
  { id: "2", title: "Wrote an article", text: "Why a button needs five sizes.", time: "Yesterday" },
  { id: "3", title: "Started to follow Timur Aliev", time: "Monday" },
  { id: "4", title: "Joined", time: "December 1" },
];

const jobs = [
  {
    years: "2024 — now",
    title: "Lead designer",
    company: "Acme",
    text: "Looks after the design system and a team of three.",
  },
  {
    years: "2021 — 2024",
    title: "Designer",
    company: "Studio North",
    text: "Sites and apps for shops, from the first sketch to the launch.",
  },
];

const posts = [
  {
    title: "Three days without a phone",
    text: "What we noticed when nothing was ringing.",
    topic: "Life",
    date: "2026-12-24",
    image: "/blocks/dunes.svg",
    href: "#phone",
  },
  {
    title: "A lamp instead of an alarm",
    text: "Soft light wakes up better than a loud sound.",
    topic: "Home",
    date: "2026-12-18",
    image: "/blocks/lamp.svg",
    href: "#light-post",
  },
  {
    title: "How to walk at night",
    text: "A short list of things to take to the mountains.",
    topic: "Travel",
    date: "2026-12-10",
    image: "/blocks/mountains.svg",
    href: "#night",
  },
  {
    title: "Dry flowers live for years",
    text: "How to choose them and where to put them.",
    topic: "Home",
    date: "2026-12-02",
    image: "/blocks/vase.svg",
    href: "#flowers",
  },
];

/** Полка магазина: карточки товаров стоят рядом. */
function Shelf({ children }: { children: ReactNode }) {
  return (
    <div className="@container w-full max-w-4xl">
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 @3xl:grid-cols-4">{children}</div>
    </div>
  );
}

/** Блоки без отступов вокруг: они сами занимают всю ширину. */
export const wideBlocks = new Set([
  "login-02",
  "login-03",
  "signup-02",
  "signup-05",
  "verify-code-02",
  "forgot-password-02",
  "reset-password-02",
  "sidebar-01",
  "sidebar-02",
  "sidebar-03",
  "sidebar-04",
  "sidebar-05",
  "table-02",
  "board-01",
  "board-02",
  "mail-01",
  "header",
  "header-center",
  "header-groups",
  "header-shop",
  "header-floating",
  "hero",
  "hero-split",
  "hero-image",
  "hero-form",
  "hero-features",
  "footer",
  "footer-line",
  "footer-subscribe",
  "footer-action",
  "footer-large",
]);

/** Футер стоит внизу карточки и экрана, как на настоящем сайте. */
export const isFooter = (id: string) => id.startsWith("footer");

/** Те же блоки без анимации: у них в шапке карточки появляется переключатель. */
export const stillPreviews: Record<string, ComponentType<PreviewProps>> = {
  "stats-02": () => <Stats02 animated={false} className="max-w-4xl" />,
};

/** Живые блоки. Ссылки внутри ведут к соседним блокам, а если такого блока нет, никуда. */
export const blockPreviews: Record<string, ComponentType<PreviewProps>> = {
  "login-01": ({ full }) => (
    <Login01
      onLogin={wait}
      onGoogle={doNothing}
      forgotHref={linkTo("forgot-password", full)}
      signupHref={linkTo("signup", full)}
    />
  ),
  "login-02": ({ full }) => (
    <Login02
      image="/blocks/haze.webp"
      onLogin={wait}
      onGoogle={doNothing}
      forgotHref={linkTo("forgot-password", full)}
      signupHref={linkTo("signup", full)}
      className={full ? undefined : "min-h-160"}
    />
  ),
  "login-03": ({ full }) => (
    <Login03
      image="/blocks/glow.svg"
      people={[{ name: "Maya Reed" }, { name: "Leo Hart" }, { name: "Nina Cole" }]}
      onLogin={wait}
      onGoogle={doNothing}
      forgotHref={linkTo("forgot-password", full)}
      signupHref={linkTo("signup", full)}
      className={full ? undefined : "min-h-160"}
    />
  ),
  "login-04": () => (
    <Login04 onSend={wait} onVerify={(_, code) => checkCode(code)} onGoogle={doNothing} />
  ),
  "login-05": ({ full }) => (
    <Login05
      onEmail={wait}
      onLogin={wait}
      forgotHref={linkTo("forgot-password", full)}
      signupHref={linkTo("signup", full)}
    />
  ),
  "login-06": ({ full }) => (
    <Login06 onProvider={wait} emailHref={linkTo("login", full)} termsHref="#terms" />
  ),
  "login-07": ({ full }) => (
    <Login07
      image="/blocks/crescent.webp"
      onLogin={wait}
      onProvider={wait}
      forgotHref={linkTo("forgot-password", full)}
      signupHref={linkTo("signup", full)}
      termsHref="#terms"
    />
  ),
  "login-08": ({ full }) => (
    <Login08
      onEmail={wait}
      onGoogle={doNothing}
      onApple={doNothing}
      signupHref={linkTo("signup", full)}
      termsHref="#terms"
    />
  ),
  "signup-01": ({ full }) => (
    <Signup01
      onSignup={wait}
      onGoogle={doNothing}
      termsHref="#terms"
      loginHref={linkTo("login", full)}
    />
  ),
  "signup-02": ({ full }) => (
    <Signup02
      image="/blocks/eclipse.webp"
      onSignup={wait}
      onGoogle={doNothing}
      termsHref="#terms"
      loginHref={linkTo("login", full)}
      className={full ? undefined : "min-h-160"}
    />
  ),
  "signup-03": ({ full }) => (
    <Signup03
      onProvider={wait}
      onSignup={wait}
      termsHref="#terms"
      loginHref={linkTo("login", full)}
    />
  ),
  "signup-04": ({ full }) => <Signup04 onSignup={wait} loginHref={linkTo("login", full)} />,
  "signup-05": ({ full }) => (
    <Signup05
      image="/blocks/horizon.webp"
      onSignup={wait}
      loginHref={linkTo("login", full)}
      className={full ? undefined : "min-h-160"}
    />
  ),
  "signup-06": ({ full }) => (
    <Signup06
      image="/blocks/moons.webp"
      onSignup={wait}
      onProvider={wait}
      loginHref={linkTo("login", full)}
      termsHref="#terms"
    />
  ),
  "signup-07": ({ full }) => (
    <Signup07
      onEmail={wait}
      onGoogle={doNothing}
      onApple={doNothing}
      loginHref={linkTo("login", full)}
      termsHref="#terms"
    />
  ),
  "verify-code-01": () => <VerifyCode01 contact="+998 90 123-45-67" onVerify={checkCode} />,
  "verify-code-02": ({ full }) => (
    <VerifyCode02
      image="/blocks/phases.webp"
      contact="+998 90 123-45-67"
      onVerify={checkCode}
      className={full ? undefined : "min-h-160"}
    />
  ),
  "verify-code-03": ({ full }) => (
    <VerifyCode03 email="aziza@example.com" onResend={wait} changeHref={linkTo("signup", full)} />
  ),
  "verify-code-04": () => (
    <VerifyCode04 onVerify={(code, kind) => (kind === "app" ? checkCode(code) : wait())} />
  ),
  "verify-code-05": () => (
    <VerifyCode05 qr="/blocks/qr.svg" secret="JBSWY3DPEHPK3PXP" onVerify={checkCode} />
  ),
  "forgot-password-01": ({ full }) => (
    <ForgotPassword01 onSend={wait} loginHref={linkTo("login", full)} />
  ),
  "forgot-password-02": ({ full }) => (
    <ForgotPassword02
      image="/blocks/orbit.webp"
      onSend={wait}
      loginHref={linkTo("login", full)}
      className={full ? undefined : "min-h-160"}
    />
  ),
  "forgot-password-03": ({ full }) => (
    <ForgotPassword03 onSend={wait} loginHref={linkTo("login", full)} />
  ),
  "forgot-password-04": ({ full }) => (
    <ForgotPassword04
      onSend={wait}
      onVerify={(_, code) => checkCode(code)}
      onSave={wait}
      loginHref={linkTo("login", full)}
    />
  ),
  "forgot-password-05": () => <ForgotPassword05 variant="outline" onSend={wait} />,
  "reset-password-01": ({ full }) => (
    <ResetPassword01 onSave={wait} loginHref={linkTo("login", full)} />
  ),
  "reset-password-02": ({ full }) => (
    <ResetPassword02
      image="/blocks/flare.webp"
      onSave={wait}
      loginHref={linkTo("login", full)}
      className={full ? undefined : "min-h-160"}
    />
  ),
  "reset-password-03": ({ full }) => (
    <ResetPassword03 onSave={wait} loginHref={linkTo("login", full)} />
  ),
  "reset-password-04": ({ full }) => (
    <ResetPassword04 onSave={wait} forgotHref={linkTo("forgot-password", full)} />
  ),
  "reset-password-05": ({ full }) => (
    <ResetPassword05 onSend={wait} loginHref={linkTo("login", full)} />
  ),
  "sidebar-01": AdminPreview,
  "sidebar-02": ({ full }) => (
    <Sidebar02 className={full ? undefined : "h-160"}>
      <PageSkeleton />
    </Sidebar02>
  ),
  "sidebar-03": ({ full }) => (
    <Sidebar03 className={full ? undefined : "h-160"}>
      <PageSkeleton />
    </Sidebar03>
  ),
  "sidebar-04": ({ full }) => (
    <Sidebar04 className={full ? undefined : "h-160"}>
      <ChatSkeleton />
    </Sidebar04>
  ),
  "sidebar-05": ({ full }) => (
    <Sidebar05 className={full ? undefined : "h-160"}>
      <DocumentSkeleton />
    </Sidebar05>
  ),
  "stats-01": () => <Stats01 className="max-w-5xl" />,
  "stats-02": () => <Stats02 className="max-w-4xl" />,
  "stats-03": ({ full }) => (
    <Stats03 items={popular} allHref={linkTo("catalog", full)} className="max-w-md" />
  ),
  "stats-04": () => <Stats04 className="max-w-4xl" />,
  "stats-05": () => <Stats05 className="max-w-5xl" />,
  "stats-06": () => <Stats06 className="max-w-5xl" />,
  "chart-01": () => <Chart01 className="max-w-3xl" />,
  "chart-02": () => <Chart02 className="max-w-3xl" />,
  "chart-03": () => <Chart03 className="max-w-xl" />,
  "chart-04": () => <Chart04 className="max-w-3xl" />,
  "chart-05": () => <Chart05 className="max-w-xl" />,
  "chart-06": () => <Chart06 className="max-w-3xl" />,
  "chart-07": () => <Chart07 className="max-w-3xl" />,
  "chart-08": () => <Chart08 className="max-w-xl" />,
  "table-01": () => <Table01 className="max-w-4xl" />,
  "table-02": () => <Table02 />,
  "table-03": () => <Table03 className="max-w-3xl" />,
  "table-04": () => <Table04 products={stock} className="max-w-3xl" />,
  "table-05": () => <Table05 className="max-w-3xl" />,
  "table-06": () => <Table06 className="max-w-2xl" />,
  "board-01": () => <Board01 />,
  "board-02": () => <Board02 />,
  "board-03": () => <Board03 className="max-w-md" />,
  "board-04": () => <Board04 className="max-w-4xl" />,
  "mail-01": ({ full }) => <Mail01 onReply={wait} className={full ? undefined : "min-h-160"} />,
  "mail-02": () => <Mail02 onSend={wait} className="max-w-xl" />,
  "mail-03": () => <Mail03 onReply={wait} className="max-w-2xl" />,
  "mail-04": () => (
    // Колокольчик живёт в шапке, поэтому показываем его вместе с ней.
    <div className="flex w-full max-w-3xl flex-col gap-6 self-start">
      <div className="flex items-center gap-3 border-b border-line pb-4">
        <Skeleton animated={false} className="h-6 w-24" />
        <Mail04 className="ml-auto" />
        <Skeleton animated={false} className="size-8 rounded-full" />
      </div>
      <PageSkeleton />
    </div>
  ),
  "mail-05": () => <Mail05 onSend={answer} className="max-w-md" />,
  settings: () => <Settings profile={profile} onSave={wait} onDelete={wait} />,
  "settings-team": TeamPreview,
  "settings-billing": ({ full }) => (
    <SettingsBilling {...billing} planHref={linkTo("pricing", full)} />
  ),
  "settings-notifications": () => (
    <SettingsNotifications
      defaultEnabled={["messages.push", "messages.app", "tasks.app", "payments.email"]}
      onSave={wait}
    />
  ),
  "settings-security": SecurityPreview,
  header: ({ full }) => (
    <Page>
      <Header {...headerLinks("header", full)} />
      <HeroSplit image="/blocks/dunes.svg" startHref={linkTo("signup", full)} />
    </Page>
  ),
  "header-center": ({ full }) => (
    <Page>
      <HeaderCenter {...headerLinks("header-center", full)} />
      <HeroForm onJoin={wait} />
    </Page>
  ),
  "header-groups": ({ full }) => (
    <Page>
      <HeaderGroups {...headerLinks("header-groups", full)} />
      <HeroFeatures startHref={linkTo("signup", full)} />
    </Page>
  ),
  "header-shop": ({ full }) => (
    <Page>
      <HeaderShop
        homeHref="#home"
        loginHref={linkTo("login", full)}
        cartHref="#cart"
        cartCount={2}
        onSearch={doNothing}
      />
      <ShopPage />
    </Page>
  ),
  "header-floating": ({ full }) => (
    <Page>
      <HeaderFloating {...headerLinks("header-floating", full)} />
      <HeroImage
        image="/blocks/mountains.svg"
        startHref={linkTo("signup", full)}
        className={full ? undefined : "min-h-160"}
      />
    </Page>
  ),
  hero: ({ full }) => (
    <Hero startHref={linkTo("signup", full)}>
      {/* Вместо снимка экрана: живая страница из блоков, которую нельзя нажать */}
      <div inert className="h-80 overflow-hidden">
        <Sidebar01 className="h-160">
          <Stats01 />
          <Chart01 />
        </Sidebar01>
      </div>
    </Hero>
  ),
  "hero-split": ({ full }) => (
    <HeroSplit image="/blocks/dunes.svg" startHref={linkTo("signup", full)} />
  ),
  "hero-image": ({ full }) => (
    <HeroImage
      image="/blocks/mountains.svg"
      startHref={linkTo("signup", full)}
      className={full ? undefined : "min-h-160"}
    />
  ),
  "hero-form": () => <HeroForm onJoin={wait} />,
  "hero-features": ({ full }) => <HeroFeatures startHref={linkTo("signup", full)} />,
  pricing: ({ full }) => <Pricing planHref={() => linkTo("signup", full)} />,
  "pricing-compare": ({ full }) => <PricingCompare planHref={() => linkTo("signup", full)} />,
  "pricing-single": ({ full }) => <PricingSingle buyHref={linkTo("signup", full)} />,
  "pricing-slider": ({ full }) => <PricingSlider startHref={() => linkTo("signup", full)} />,
  "pricing-questions": ({ full }) => <PricingQuestions planHref={() => linkTo("signup", full)} />,
  testimonials: () => <Testimonials />,
  "testimonials-single": () => <TestimonialsSingle />,
  "testimonials-carousel": () => <TestimonialsCarousel />,
  "testimonials-wall": () => <TestimonialsWall />,
  "testimonials-story": () => <TestimonialsStory image="/blocks/dunes.svg" storyHref="#story" />,
  faq: () => <Faq />,
  "faq-split": ({ full }) => <FaqSplit contactHref={linkTo("contact", full)} />,
  "faq-grid": () => <FaqGrid />,
  "faq-topics": () => <FaqTopics />,
  "faq-search": ({ full }) => <FaqSearch contactHref={linkTo("contact", full)} />,
  contact: () => <Contact onSend={wait} />,
  "contact-split": () => <ContactSplit onSend={wait} />,
  "contact-cards": () => <ContactCards />,
  "contact-support": () => <ContactSupport onSend={wait} />,
  "contact-call": () => <ContactCall onBook={wait} />,
  footer: () => <Footer />,
  "footer-line": () => <FooterLine />,
  "footer-subscribe": () => <FooterSubscribe onSubscribe={wait} />,
  "footer-action": ({ full }) => <FooterAction startHref={linkTo("signup", full)} />,
  "footer-large": () => <FooterLarge />,
  "product-card": () => (
    <Shelf>
      {products.map((product, index) => (
        <ProductCard key={product.title} {...product} {...marks[index]} onAdd={wait} />
      ))}
    </Shelf>
  ),
  "product-card-sale": () => (
    <Shelf>
      <ProductCardSale
        {...products[0]!}
        {...marks[0]}
        price="$19"
        oldPrice="$24"
        label="−20%"
        onAdd={wait}
      />
      <ProductCardSale
        {...products[1]!}
        {...marks[1]}
        price="$48"
        oldPrice="$68"
        label="−30%"
        left={3}
        defaultLiked
        onAdd={wait}
      />
      <ProductCardSale
        {...products[2]!}
        {...marks[2]}
        price="$152"
        oldPrice="$190"
        label="−20%"
        onAdd={wait}
      />
      <ProductCardSale
        {...products[3]!}
        {...marks[3]}
        price="$21"
        oldPrice="$42"
        label="−50%"
        onAdd={wait}
      />
    </Shelf>
  ),
  "product-card-options": () => <ProductCardOptions {...mug} onAdd={wait} />,
  "product-card-row": () => (
    <div className="grid w-full max-w-2xl gap-6">
      <ProductCardRow {...products[0]!} {...marks[0]} text="350 ml, made by hand" onAdd={wait} />
      <ProductCardRow {...products[1]!} {...marks[1]} text="Warm light, 60 cm" onAdd={wait} />
      <ProductCardRow {...products[3]!} {...marks[3]} text="For dry flowers, 34 cm" onAdd={wait} />
    </div>
  ),
  "product-card-cover": () => (
    <Shelf>
      {products.map((product) => (
        <ProductCardCover key={product.title} {...product} />
      ))}
    </Shelf>
  ),
  catalog: () => <Catalog products={catalog} onAdd={wait} />,
  "catalog-filters": () => <CatalogFilters products={catalog} onAdd={wait} />,
  "catalog-tabs": () => <CatalogTabs products={catalog} onAdd={wait} />,
  "catalog-search": () => <CatalogSearch products={catalog} onAdd={wait} />,
  "catalog-sections": () => <CatalogSections sections={shopSections} />,
  cart: CartPreview,
  "cart-sheet": CartSheetPreview,
  "cart-table": CartTablePreview,
  "cart-promo": CartPromoPreview,
  "cart-empty": () => <CartEmpty shopHref="#shop" products={products} onAdd={wait} />,
  "checkout-01": () => <Checkout01 items={cart} onOrder={order} shopHref="#shop" />,
  "checkout-02": () => <Checkout02 items={cart} onOrder={order} shopHref="#shop" />,
  "checkout-03": () => <Checkout03 items={cart} helpHref="#help" />,
  profile: () => <Profile person={person} numbers={numbers} writeHref="#write" />,
  "profile-cover": () => (
    <ProfileCover
      person={person}
      image="/blocks/dunes.svg"
      numbers={numbers}
      writeHref="#write"
      defaultFollowing
    />
  ),
  "profile-card": () => (
    <div className="@container w-full max-w-4xl">
      <div className="grid gap-4 @3xl:grid-cols-3">
        {people.map((item) => (
          <ProfileCard key={item.name} person={item} href="#person" />
        ))}
      </div>
    </div>
  ),
  "profile-activity": () => <ProfileActivity person={person} numbers={numbers} events={events} />,
  "profile-work": () => (
    <ProfileWork
      person={person}
      email="aziza@example.com"
      jobs={jobs}
      skills={["Interfaces", "Design systems", "Prototypes", "Icons", "Texts"]}
    />
  ),
  blog: () => <Blog posts={posts.slice(0, 3)} />,
  "blog-list": () => <BlogList posts={posts} />,
  "blog-featured": () => <BlogFeatured posts={posts} />,
  "blog-topics": () => <BlogTopics posts={posts} />,
  "blog-article": () => (
    <BlogArticle post={posts[0]!} author={person}>
      <p>
        We left the phones in a box by the door. The first evening was strange: hands went to the
        pocket by themselves.
      </p>
      <h2>The second day</h2>
      <p>Time became longer. We cooked, walked and talked, and nobody was in a hurry.</p>
      <blockquote>It turned out that an evening has four hours in it.</blockquote>
      <p>What helped us:</p>
      <ul>
        <li>a paper map and an ordinary watch;</li>
        <li>one book for everybody;</li>
        <li>a promise to call home on Sunday.</li>
      </ul>
    </BlogArticle>
  ),
};
