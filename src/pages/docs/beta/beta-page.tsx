import { Badge } from "@jasro/badge.tsx";
import { Button } from "@jasro/button.tsx";
import { Input } from "@jasro/input.tsx";

import { FrameworkPreview } from "@/pages/docs/beta/framework-preview.tsx";
import { PlatformPicker } from "@/pages/docs/beta/platform-picker.tsx";
import { badgeSamples, buttonSamples, inputSamples } from "@/pages/docs/beta/samples.ts";
import { WelcomeDialog } from "@/pages/docs/beta/welcome-dialog.tsx";
import { DocsSection } from "@/pages/docs/components/docs-content.tsx";
import { DocsPage } from "@/pages/docs/components/docs-page.tsx";
import { m } from "@/paraglide/messages.js";

const status = [
  { name: () => "React", text: m.beta_status_react, ready: true },
  { name: () => "HTML", text: m.beta_status_html, ready: true },
  { name: m.beta_status_sample_title, text: m.beta_status_sample, ready: false },
];

/** Пробная страница: выбор платформы и языка для примеров. */
export function BetaPage() {
  return (
    <DocsPage
      title="Beta"
      description={m.beta_description()}
      toc={[
        { id: "how", title: m.beta_how_title() },
        { id: "button", title: "Button" },
        { id: "input", title: "Input" },
        { id: "badge", title: "Badge" },
        { id: "status", title: m.beta_status_title() },
      ]}
      prev={{ title: "Badge", to: "/docs/components/badge" }}
      next={{ title: "Button", to: "/docs/components/button" }}
    >
      <DocsSection id="how" title={m.beta_how_title()}>
        <p>{m.beta_how_text()}</p>
        <PlatformPicker />
        <WelcomeDialog />
      </DocsSection>

      <DocsSection id="button" title="Button">
        <FrameworkPreview samples={buttonSamples}>
          <div className="flex flex-wrap gap-2">
            <Button>Publish</Button>
            <Button variant="soft">Save draft</Button>
          </div>
        </FrameworkPreview>
      </DocsSection>

      <DocsSection id="input" title="Input">
        <FrameworkPreview samples={inputSamples}>
          <label className="flex w-full max-w-xs flex-col gap-2">
            Email
            <Input type="email" placeholder="you@example.com" />
          </label>
        </FrameworkPreview>
      </DocsSection>

      <DocsSection id="badge" title="Badge">
        <FrameworkPreview samples={badgeSamples}>
          <div className="flex flex-wrap gap-2">
            <Badge>New</Badge>
            <Badge variant="soft">Draft</Badge>
          </div>
        </FrameworkPreview>
      </DocsSection>

      <DocsSection id="status" title={m.beta_status_title()}>
        <dl className="w-full divide-y rounded-2xl border">
          {status.map(({ name, text, ready }) => (
            <div key={name()} className="grid gap-x-4 px-4 py-3 sm:grid-cols-[6.5rem_1fr]">
              <dt className={`font-medium ${ready ? "" : "text-muted-foreground"}`}>{name()}</dt>
              <dd className="text-muted-foreground">{text()}</dd>
            </div>
          ))}
        </dl>
      </DocsSection>
    </DocsPage>
  );
}
