import { Tab, Tabs, TabsList, TabsPanel } from "@jasro/tabs.tsx";

export default function TabsDisabled() {
  return (
    <Tabs defaultValue="week" className="w-full max-w-sm">
      <TabsList>
        <Tab value="week">Week</Tab>
        <Tab value="month">Month</Tab>
        <Tab value="year" disabled>
          Year
        </Tab>
      </TabsList>
      <TabsPanel value="week">340 visits this week.</TabsPanel>
      <TabsPanel value="month">1,280 visits this month.</TabsPanel>
    </Tabs>
  );
}
