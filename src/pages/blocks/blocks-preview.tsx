import { Dashboard } from "@jasro/blocks/dashboard.tsx";
import { ForgotPassword } from "@jasro/blocks/forgot-password.tsx";
import { Hero } from "@jasro/blocks/hero.tsx";
import { LoginCode } from "@jasro/blocks/login-code.tsx";
import { LoginSocial } from "@jasro/blocks/login-social.tsx";
import { LoginSplit } from "@jasro/blocks/login-split.tsx";
import { LoginSteps } from "@jasro/blocks/login-steps.tsx";
import { Login } from "@jasro/blocks/login.tsx";
import { Pricing } from "@jasro/blocks/pricing.tsx";
import { ResetPassword } from "@jasro/blocks/reset-password.tsx";
import { Settings } from "@jasro/blocks/settings.tsx";
import { Signup } from "@jasro/blocks/signup.tsx";
import { VerifyCode } from "@jasro/blocks/verify-code.tsx";
import type { ComponentType } from "react";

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

/** Блоки без отступов вокруг: они сами занимают всю ширину. */
export const wideBlocks = new Set(["login-split", "dashboard", "hero"]);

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
  "verify-code": () => <VerifyCode contact="+998 90 123-45-67" onVerify={checkCode} />,
  "forgot-password": ({ full }) => (
    <ForgotPassword onSend={wait} loginHref={linkTo("login", full)} />
  ),
  "reset-password": ({ full }) => <ResetPassword onSave={wait} loginHref={linkTo("login", full)} />,
  dashboard: ({ full }) => <Dashboard className={full ? undefined : "min-h-160"} />,
  settings: () => <Settings profile={profile} onSave={wait} onDelete={wait} />,
  hero: ({ full }) => (
    <Hero startHref={linkTo("signup", full)}>
      {/* Вместо снимка экрана: живой дашборд, который нельзя нажать */}
      <div inert className="h-80 overflow-hidden">
        <Dashboard className="min-h-80" />
      </div>
    </Hero>
  ),
  pricing: ({ full }) => <Pricing planHref={() => linkTo("signup", full)} />,
};
