import contactCall from "@jasro/blocks/contact-call.tsx?raw";
import contactCards from "@jasro/blocks/contact-cards.tsx?raw";
import contactSplit from "@jasro/blocks/contact-split.tsx?raw";
import contactSupport from "@jasro/blocks/contact-support.tsx?raw";
import contact from "@jasro/blocks/contact.tsx?raw";
import dashboardAnalytics from "@jasro/blocks/dashboard-analytics.tsx?raw";
import dashboardBoard from "@jasro/blocks/dashboard-board.tsx?raw";
import dashboardMail from "@jasro/blocks/dashboard-mail.tsx?raw";
import dashboardTable from "@jasro/blocks/dashboard-table.tsx?raw";
import dashboard from "@jasro/blocks/dashboard.tsx?raw";
import faqGrid from "@jasro/blocks/faq-grid.tsx?raw";
import faqSearch from "@jasro/blocks/faq-search.tsx?raw";
import faqSplit from "@jasro/blocks/faq-split.tsx?raw";
import faqTopics from "@jasro/blocks/faq-topics.tsx?raw";
import faq from "@jasro/blocks/faq.tsx?raw";
import footerAction from "@jasro/blocks/footer-action.tsx?raw";
import footerLarge from "@jasro/blocks/footer-large.tsx?raw";
import footerLine from "@jasro/blocks/footer-line.tsx?raw";
import footerSubscribe from "@jasro/blocks/footer-subscribe.tsx?raw";
import footer from "@jasro/blocks/footer.tsx?raw";
import forgotPasswordCode from "@jasro/blocks/forgot-password-code.tsx?raw";
import forgotPasswordDialog from "@jasro/blocks/forgot-password-dialog.tsx?raw";
import forgotPasswordPhone from "@jasro/blocks/forgot-password-phone.tsx?raw";
import forgotPasswordSplit from "@jasro/blocks/forgot-password-split.tsx?raw";
import forgotPassword from "@jasro/blocks/forgot-password.tsx?raw";
import heroFeatures from "@jasro/blocks/hero-features.tsx?raw";
import heroForm from "@jasro/blocks/hero-form.tsx?raw";
import heroImage from "@jasro/blocks/hero-image.tsx?raw";
import heroSplit from "@jasro/blocks/hero-split.tsx?raw";
import hero from "@jasro/blocks/hero.tsx?raw";
import loginCode from "@jasro/blocks/login-code.tsx?raw";
import loginSocial from "@jasro/blocks/login-social.tsx?raw";
import loginSplit from "@jasro/blocks/login-split.tsx?raw";
import loginSteps from "@jasro/blocks/login-steps.tsx?raw";
import login from "@jasro/blocks/login.tsx?raw";
import pricingCompare from "@jasro/blocks/pricing-compare.tsx?raw";
import pricingQuestions from "@jasro/blocks/pricing-questions.tsx?raw";
import pricingSingle from "@jasro/blocks/pricing-single.tsx?raw";
import pricingSlider from "@jasro/blocks/pricing-slider.tsx?raw";
import pricing from "@jasro/blocks/pricing.tsx?raw";
import resetPasswordCurrent from "@jasro/blocks/reset-password-current.tsx?raw";
import resetPasswordExpired from "@jasro/blocks/reset-password-expired.tsx?raw";
import resetPasswordSplit from "@jasro/blocks/reset-password-split.tsx?raw";
import resetPasswordStrength from "@jasro/blocks/reset-password-strength.tsx?raw";
import resetPassword from "@jasro/blocks/reset-password.tsx?raw";
import settingsBilling from "@jasro/blocks/settings-billing.tsx?raw";
import settingsNotifications from "@jasro/blocks/settings-notifications.tsx?raw";
import settingsSecurity from "@jasro/blocks/settings-security.tsx?raw";
import settingsTeam from "@jasro/blocks/settings-team.tsx?raw";
import settings from "@jasro/blocks/settings.tsx?raw";
import signupCompany from "@jasro/blocks/signup-company.tsx?raw";
import signupSocial from "@jasro/blocks/signup-social.tsx?raw";
import signupSplit from "@jasro/blocks/signup-split.tsx?raw";
import signupSteps from "@jasro/blocks/signup-steps.tsx?raw";
import signup from "@jasro/blocks/signup.tsx?raw";
import testimonialsCarousel from "@jasro/blocks/testimonials-carousel.tsx?raw";
import testimonialsSingle from "@jasro/blocks/testimonials-single.tsx?raw";
import testimonialsStory from "@jasro/blocks/testimonials-story.tsx?raw";
import testimonialsWall from "@jasro/blocks/testimonials-wall.tsx?raw";
import testimonials from "@jasro/blocks/testimonials.tsx?raw";
import verifyCodeApp from "@jasro/blocks/verify-code-app.tsx?raw";
import verifyCodeSetup from "@jasro/blocks/verify-code-setup.tsx?raw";
import verifyCodeSplit from "@jasro/blocks/verify-code-split.tsx?raw";
import verifyCode from "@jasro/blocks/verify-code.tsx?raw";
import verifyEmail from "@jasro/blocks/verify-email.tsx?raw";

/** Исходники блоков для вкладки «Код». */
export const blockCode: Record<string, string> = {
  login,
  "login-split": loginSplit,
  "login-code": loginCode,
  "login-steps": loginSteps,
  "login-social": loginSocial,
  signup,
  "signup-split": signupSplit,
  "signup-social": signupSocial,
  "signup-steps": signupSteps,
  "signup-company": signupCompany,
  "verify-code": verifyCode,
  "verify-code-split": verifyCodeSplit,
  "verify-email": verifyEmail,
  "verify-code-app": verifyCodeApp,
  "verify-code-setup": verifyCodeSetup,
  "forgot-password": forgotPassword,
  "forgot-password-split": forgotPasswordSplit,
  "forgot-password-phone": forgotPasswordPhone,
  "forgot-password-code": forgotPasswordCode,
  "forgot-password-dialog": forgotPasswordDialog,
  "reset-password": resetPassword,
  "reset-password-split": resetPasswordSplit,
  "reset-password-strength": resetPasswordStrength,
  "reset-password-current": resetPasswordCurrent,
  "reset-password-expired": resetPasswordExpired,
  dashboard,
  "dashboard-analytics": dashboardAnalytics,
  "dashboard-table": dashboardTable,
  "dashboard-board": dashboardBoard,
  "dashboard-mail": dashboardMail,
  settings,
  "settings-team": settingsTeam,
  "settings-billing": settingsBilling,
  "settings-notifications": settingsNotifications,
  "settings-security": settingsSecurity,
  hero,
  "hero-split": heroSplit,
  "hero-image": heroImage,
  "hero-form": heroForm,
  "hero-features": heroFeatures,
  pricing,
  "pricing-compare": pricingCompare,
  "pricing-single": pricingSingle,
  "pricing-slider": pricingSlider,
  "pricing-questions": pricingQuestions,
  testimonials,
  "testimonials-single": testimonialsSingle,
  "testimonials-carousel": testimonialsCarousel,
  "testimonials-wall": testimonialsWall,
  "testimonials-story": testimonialsStory,
  faq,
  "faq-split": faqSplit,
  "faq-grid": faqGrid,
  "faq-topics": faqTopics,
  "faq-search": faqSearch,
  contact,
  "contact-split": contactSplit,
  "contact-cards": contactCards,
  "contact-support": contactSupport,
  "contact-call": contactCall,
  footer,
  "footer-line": footerLine,
  "footer-subscribe": footerSubscribe,
  "footer-action": footerAction,
  "footer-large": footerLarge,
};
