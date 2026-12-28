import { ContactCall } from "@jasro/blocks/contact-call.tsx";
import { ContactCards } from "@jasro/blocks/contact-cards.tsx";
import { ContactSplit } from "@jasro/blocks/contact-split.tsx";
import { ContactSupport } from "@jasro/blocks/contact-support.tsx";
import { Contact } from "@jasro/blocks/contact.tsx";
import { DashboardAnalytics } from "@jasro/blocks/dashboard-analytics.tsx";
import { DashboardBoard } from "@jasro/blocks/dashboard-board.tsx";
import { DashboardMail } from "@jasro/blocks/dashboard-mail.tsx";
import { DashboardTable } from "@jasro/blocks/dashboard-table.tsx";
import { Dashboard } from "@jasro/blocks/dashboard.tsx";
import { FaqGrid } from "@jasro/blocks/faq-grid.tsx";
import { FaqSearch } from "@jasro/blocks/faq-search.tsx";
import { FaqSplit } from "@jasro/blocks/faq-split.tsx";
import { FaqTopics } from "@jasro/blocks/faq-topics.tsx";
import { Faq } from "@jasro/blocks/faq.tsx";
import { FooterAction } from "@jasro/blocks/footer-action.tsx";
import { FooterLarge } from "@jasro/blocks/footer-large.tsx";
import { FooterLine } from "@jasro/blocks/footer-line.tsx";
import { FooterSubscribe } from "@jasro/blocks/footer-subscribe.tsx";
import { Footer } from "@jasro/blocks/footer.tsx";
import { ForgotPasswordCode } from "@jasro/blocks/forgot-password-code.tsx";
import { ForgotPasswordDialog } from "@jasro/blocks/forgot-password-dialog.tsx";
import { ForgotPasswordPhone } from "@jasro/blocks/forgot-password-phone.tsx";
import { ForgotPasswordSplit } from "@jasro/blocks/forgot-password-split.tsx";
import { ForgotPassword } from "@jasro/blocks/forgot-password.tsx";
import { HeroFeatures } from "@jasro/blocks/hero-features.tsx";
import { HeroForm } from "@jasro/blocks/hero-form.tsx";
import { HeroImage } from "@jasro/blocks/hero-image.tsx";
import { HeroSplit } from "@jasro/blocks/hero-split.tsx";
import { Hero } from "@jasro/blocks/hero.tsx";
import { LoginCode } from "@jasro/blocks/login-code.tsx";
import { LoginSocial } from "@jasro/blocks/login-social.tsx";
import { LoginSplit } from "@jasro/blocks/login-split.tsx";
import { LoginSteps } from "@jasro/blocks/login-steps.tsx";
import { Login } from "@jasro/blocks/login.tsx";
import { PricingCompare } from "@jasro/blocks/pricing-compare.tsx";
import { PricingQuestions } from "@jasro/blocks/pricing-questions.tsx";
import { PricingSingle } from "@jasro/blocks/pricing-single.tsx";
import { PricingSlider } from "@jasro/blocks/pricing-slider.tsx";
import { Pricing } from "@jasro/blocks/pricing.tsx";
import { ResetPasswordCurrent } from "@jasro/blocks/reset-password-current.tsx";
import { ResetPasswordExpired } from "@jasro/blocks/reset-password-expired.tsx";
import { ResetPasswordSplit } from "@jasro/blocks/reset-password-split.tsx";
import { ResetPasswordStrength } from "@jasro/blocks/reset-password-strength.tsx";
import { ResetPassword } from "@jasro/blocks/reset-password.tsx";
import { SettingsBilling } from "@jasro/blocks/settings-billing.tsx";
import { SettingsNotifications } from "@jasro/blocks/settings-notifications.tsx";
import { SettingsSecurity } from "@jasro/blocks/settings-security.tsx";
import { SettingsTeam, type Member } from "@jasro/blocks/settings-team.tsx";
import { Settings } from "@jasro/blocks/settings.tsx";
import { SignupCompany } from "@jasro/blocks/signup-company.tsx";
import { SignupSocial } from "@jasro/blocks/signup-social.tsx";
import { SignupSplit } from "@jasro/blocks/signup-split.tsx";
import { SignupSteps } from "@jasro/blocks/signup-steps.tsx";
import { Signup } from "@jasro/blocks/signup.tsx";
import { TestimonialsCarousel } from "@jasro/blocks/testimonials-carousel.tsx";
import { TestimonialsSingle } from "@jasro/blocks/testimonials-single.tsx";
import { TestimonialsStory } from "@jasro/blocks/testimonials-story.tsx";
import { TestimonialsWall } from "@jasro/blocks/testimonials-wall.tsx";
import { Testimonials } from "@jasro/blocks/testimonials.tsx";
import { VerifyCodeApp } from "@jasro/blocks/verify-code-app.tsx";
import { VerifyCodeSetup } from "@jasro/blocks/verify-code-setup.tsx";
import { VerifyCodeSplit } from "@jasro/blocks/verify-code-split.tsx";
import { VerifyCode } from "@jasro/blocks/verify-code.tsx";
import { VerifyEmail } from "@jasro/blocks/verify-email.tsx";
import { type ComponentType, useState } from "react";

import { localizeHref } from "@/paraglide/runtime.js";

/** Вместо сервера: кнопка секунду показывает загрузку. */
const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 1000));
const doNothing = () => {};

interface PreviewProps {
  /** Блок открыт на весь экран: и соседние блоки открываем так же. */
  full?: boolean;
}

const linkTo = (id: string, full?: boolean) => localizeHref(`/${full ? "view" : "blocks"}/${id}`);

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

/** Блоки без отступов вокруг: они сами занимают всю ширину. */
export const wideBlocks = new Set([
  "login-split",
  "signup-split",
  "verify-code-split",
  "forgot-password-split",
  "reset-password-split",
  "dashboard",
  "dashboard-analytics",
  "dashboard-table",
  "dashboard-board",
  "dashboard-mail",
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

/** Живые блоки. Ссылки внутри ведут к соседним блокам, а если такого блока нет, никуда. */
export const blockPreviews: Record<string, ComponentType<PreviewProps>> = {
  login: ({ full }) => (
    <Login
      onLogin={wait}
      onGoogle={doNothing}
      forgotHref={linkTo("forgot-password", full)}
      signupHref={linkTo("signup", full)}
    />
  ),
  "login-split": ({ full }) => (
    <LoginSplit
      image="/blocks/mountains.svg"
      onLogin={wait}
      onGoogle={doNothing}
      forgotHref={linkTo("forgot-password", full)}
      signupHref={linkTo("signup", full)}
      className={full ? undefined : "min-h-160"}
    />
  ),
  "login-code": () => <LoginCode onSend={wait} onVerify={(_, code) => checkCode(code)} />,
  "login-steps": ({ full }) => (
    <LoginSteps
      onEmail={wait}
      onLogin={wait}
      forgotHref={linkTo("forgot-password", full)}
      signupHref={linkTo("signup", full)}
    />
  ),
  "login-social": ({ full }) => (
    <LoginSocial onProvider={wait} emailHref={linkTo("login", full)} termsHref="#terms" />
  ),
  signup: ({ full }) => (
    <Signup
      onSignup={wait}
      onGoogle={doNothing}
      termsHref="#terms"
      loginHref={linkTo("login", full)}
    />
  ),
  "signup-split": ({ full }) => (
    <SignupSplit
      image="/blocks/dunes.svg"
      onSignup={wait}
      onGoogle={doNothing}
      termsHref="#terms"
      loginHref={linkTo("login", full)}
      className={full ? undefined : "min-h-160"}
    />
  ),
  "signup-social": ({ full }) => (
    <SignupSocial
      onProvider={wait}
      onSignup={wait}
      termsHref="#terms"
      loginHref={linkTo("login", full)}
    />
  ),
  "signup-steps": ({ full }) => <SignupSteps onSignup={wait} loginHref={linkTo("login", full)} />,
  "signup-company": ({ full }) => (
    <SignupCompany onSignup={wait} loginHref={linkTo("login", full)} />
  ),
  "verify-code": () => <VerifyCode contact="+998 90 123-45-67" onVerify={checkCode} />,
  "verify-code-split": ({ full }) => (
    <VerifyCodeSplit
      image="/blocks/mountains.svg"
      contact="+998 90 123-45-67"
      onVerify={checkCode}
      className={full ? undefined : "min-h-160"}
    />
  ),
  "verify-email": ({ full }) => (
    <VerifyEmail email="aziza@example.com" onResend={wait} changeHref={linkTo("signup", full)} />
  ),
  "verify-code-app": () => (
    <VerifyCodeApp onVerify={(code, kind) => (kind === "app" ? checkCode(code) : wait())} />
  ),
  "verify-code-setup": () => (
    <VerifyCodeSetup qr="/blocks/qr.svg" secret="JBSWY3DPEHPK3PXP" onVerify={checkCode} />
  ),
  "forgot-password": ({ full }) => (
    <ForgotPassword onSend={wait} loginHref={linkTo("login", full)} />
  ),
  "forgot-password-split": ({ full }) => (
    <ForgotPasswordSplit
      image="/blocks/dunes.svg"
      onSend={wait}
      loginHref={linkTo("login", full)}
      className={full ? undefined : "min-h-160"}
    />
  ),
  "forgot-password-phone": ({ full }) => (
    <ForgotPasswordPhone onSend={wait} loginHref={linkTo("login", full)} />
  ),
  "forgot-password-code": ({ full }) => (
    <ForgotPasswordCode
      onSend={wait}
      onVerify={(_, code) => checkCode(code)}
      onSave={wait}
      loginHref={linkTo("login", full)}
    />
  ),
  "forgot-password-dialog": () => <ForgotPasswordDialog variant="outline" onSend={wait} />,
  "reset-password": ({ full }) => <ResetPassword onSave={wait} loginHref={linkTo("login", full)} />,
  "reset-password-split": ({ full }) => (
    <ResetPasswordSplit
      image="/blocks/mountains.svg"
      onSave={wait}
      loginHref={linkTo("login", full)}
      className={full ? undefined : "min-h-160"}
    />
  ),
  "reset-password-strength": ({ full }) => (
    <ResetPasswordStrength onSave={wait} loginHref={linkTo("login", full)} />
  ),
  "reset-password-current": ({ full }) => (
    <ResetPasswordCurrent onSave={wait} forgotHref={linkTo("forgot-password", full)} />
  ),
  "reset-password-expired": ({ full }) => (
    <ResetPasswordExpired onSend={wait} loginHref={linkTo("login", full)} />
  ),
  dashboard: ({ full }) => <Dashboard className={full ? undefined : "min-h-160"} />,
  "dashboard-analytics": () => <DashboardAnalytics />,
  "dashboard-table": () => <DashboardTable />,
  "dashboard-board": () => <DashboardBoard />,
  "dashboard-mail": ({ full }) => (
    <DashboardMail onReply={wait} className={full ? undefined : "min-h-160"} />
  ),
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
  hero: ({ full }) => (
    <Hero startHref={linkTo("signup", full)}>
      {/* Вместо снимка экрана: живой дашборд, который нельзя нажать */}
      <div inert className="h-80 overflow-hidden">
        <Dashboard className="min-h-80" />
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
};
