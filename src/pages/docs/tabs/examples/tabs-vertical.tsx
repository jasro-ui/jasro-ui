import { Tab, Tabs, TabsList, TabsPanel } from "@jasro/tabs.tsx";

export default function TabsVertical() {
  return (
    <Tabs defaultValue="profile" orientation="vertical" className="w-full max-w-sm gap-6">
      <TabsList>
        <Tab value="profile">Profile</Tab>
        <Tab value="password">Password</Tab>
        <Tab value="billing">Billing</Tab>
      </TabsList>
      <TabsPanel value="profile">Your name, photo and a few words about you.</TabsPanel>
      <TabsPanel value="password">You last changed your password in March.</TabsPanel>
      <TabsPanel value="billing">You are on the free plan.</TabsPanel>
    </Tabs>
  );
}
