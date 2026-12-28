import dashboard from "@jasro/blocks/dashboard.tsx?raw";
import forgotPassword from "@jasro/blocks/forgot-password.tsx?raw";
import hero from "@jasro/blocks/hero.tsx?raw";
import loginCode from "@jasro/blocks/login-code.tsx?raw";
import loginSocial from "@jasro/blocks/login-social.tsx?raw";
import loginSplit from "@jasro/blocks/login-split.tsx?raw";
import loginSteps from "@jasro/blocks/login-steps.tsx?raw";
import login from "@jasro/blocks/login.tsx?raw";
import pricing from "@jasro/blocks/pricing.tsx?raw";
import resetPassword from "@jasro/blocks/reset-password.tsx?raw";
import settings from "@jasro/blocks/settings.tsx?raw";
import signup from "@jasro/blocks/signup.tsx?raw";
import verifyCode from "@jasro/blocks/verify-code.tsx?raw";

/** Исходники блоков для вкладки «Код». */
export const blockCode: Record<string, string> = {
  login,
  "login-split": loginSplit,
  "login-code": loginCode,
  "login-steps": loginSteps,
  "login-social": loginSocial,
  signup,
  "verify-code": verifyCode,
  "forgot-password": forgotPassword,
  "reset-password": resetPassword,
  dashboard,
  settings,
  hero,
  pricing,
};
