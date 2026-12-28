import { Tab, Tabs, TabsList, TabsPanel } from "@jasro/tabs.tsx";

export default function TabsStill() {
  return (
    <Tabs defaultValue="overview" animated={false} className="w-full max-w-sm">
      <TabsList>
        <Tab value="overview">Overview</Tab>
        <Tab value="activity">Activity</Tab>
        <Tab value="members">Members</Tab>
      </TabsList>
      <TabsPanel value="overview">The project started in May and has 12 files.</TabsPanel>
      <TabsPanel value="activity">Aziza added two files yesterday.</TabsPanel>
      <TabsPanel value="members">Aziza, Timur and Dilnoza work on this project.</TabsPanel>
    </Tabs>
  );
}
