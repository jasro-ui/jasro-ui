import { Alert } from "@jasro/alert.tsx";
import { Avatar, AvatarGroup } from "@jasro/avatar.tsx";
import { Badge } from "@jasro/badge.tsx";
import { ContactCall } from "@jasro/blocks/contact-call.tsx";
import { DashboardAnalytics } from "@jasro/blocks/dashboard-analytics.tsx";
import { Faq } from "@jasro/blocks/faq.tsx";
import { Login } from "@jasro/blocks/login.tsx";
import { PricingSlider } from "@jasro/blocks/pricing-slider.tsx";
import { Button } from "@jasro/button.tsx";
import { Card } from "@jasro/card.tsx";
import { Checkbox } from "@jasro/checkbox.tsx";
import { Label } from "@jasro/label.tsx";
import { Progress } from "@jasro/progress.tsx";
import { RadioCard, RadioCards } from "@jasro/radio.tsx";
import { Select, SelectItem } from "@jasro/select.tsx";
import { Switch } from "@jasro/switch.tsx";
import { Tab, Tabs, TabsList, TabsPanel } from "@jasro/tabs.tsx";
import { Text } from "@jasro/typography.tsx";
import { type ReactNode, useId } from "react";

import { localizeHref } from "@/paraglide/runtime.js";

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 1000));
const people = ["Aziza Karimova", "Timur Aliev", "Olga Petrova", "Daniel Kim"];

/** Компоненты и блоки рядом: на них видно всё, что меняет тема. */
export function ThemeExamples() {
  return (
    <div className="@container">
      <div className="gap-4 @2xl:columns-2 @5xl:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid">
        <Buttons />
        <Login
          onLogin={wait}
          forgotHref={localizeHref("/blocks/forgot-password")}
          signupHref={localizeHref("/blocks/signup")}
          className="max-w-none"
        />
        <Choices />
        <PricingSlider startHref={() => localizeHref("/blocks/signup")} className="max-w-none" />
        <States />
        <ContactCall onBook={wait} className="max-w-none" />
        <Card className="p-5">
          <Faq />
        </Card>
      </div>
      <div className="overflow-hidden rounded-(--jasro-radius-xl) border">
        <DashboardAnalytics />
      </div>
    </div>
  );
}

function Buttons() {
  return (
    <Card className="grid gap-5 p-5">
      <div className="flex flex-wrap gap-2">
        <Button>Save</Button>
        <Button variant="outline">Cancel</Button>
        <Button variant="ghost">Later</Button>
        <Button variant="danger">Delete</Button>
      </div>
      <div className="flex flex-wrap gap-2">
        <Badge>New</Badge>
        <Badge variant="soft">Paid</Badge>
        <Badge variant="outline">Draft</Badge>
        <Badge variant="danger">Overdue</Badge>
      </div>
      <Tabs defaultValue="day">
        <TabsList aria-label="Period">
          <Tab value="day">Day</Tab>
          <Tab value="week">Week</Tab>
          <Tab value="month">Month</Tab>
        </TabsList>
        <TabsPanel value="day">12 new orders</TabsPanel>
        <TabsPanel value="week">84 new orders</TabsPanel>
        <TabsPanel value="month">324 new orders</TabsPanel>
      </Tabs>
    </Card>
  );
}

function Choices() {
  return (
    <Card className="grid gap-5 p-5">
      <RadioCards name="theme-plan" aria-label="Plan">
        <RadioCard value="free" defaultChecked>
          <span className="font-medium">Free</span>
          <Text as="span" size="sm" muted className="block">
            For one person
          </Text>
        </RadioCard>
        <RadioCard value="team">
          <span className="font-medium">Team</span>
          <Text as="span" size="sm" muted className="block">
            Up to 20 people
          </Text>
        </RadioCard>
      </RadioCards>
      <Select aria-label="Language" defaultValue="English" className="w-full">
        {["English", "Русский", "Oʻzbekcha"].map((language) => (
          <SelectItem key={language} value={language}>
            {language}
          </SelectItem>
        ))}
      </Select>
      <Row title="Remember me">{(id) => <Checkbox id={id} defaultChecked />}</Row>
      <Row title="Notifications">{(id) => <Switch id={id} defaultChecked />}</Row>
    </Card>
  );
}

function Row({ title, children }: { title: string; children: (id: string) => ReactNode }) {
  const id = useId();
  return (
    <div className="flex items-center justify-between gap-4">
      <Label htmlFor={id}>{title}</Label>
      {children(id)}
    </div>
  );
}

function States() {
  return (
    <Card className="grid gap-5 p-5">
      <Alert title="Your trial ends in 3 days" />
      <Alert variant="danger" title="The payment did not go through" />
      <Progress label="Storage" value={64} showValue />
      <AvatarGroup>
        {people.map((name) => (
          <Avatar key={name} name={name} />
        ))}
      </AvatarGroup>
    </Card>
  );
}
