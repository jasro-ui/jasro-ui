import { Tab, Tabs, TabsList, TabsPanel } from "@jasro/tabs.tsx";
import { CodeIcon, EyeIcon } from "lucide-react";

export default function TabsIcons() {
  return (
    <Tabs defaultValue="preview" className="w-full max-w-sm">
      <TabsList>
        <Tab value="preview">
          <EyeIcon />
          Preview
        </Tab>
        <Tab value="code">
          <CodeIcon />
          Code
        </Tab>
      </TabsList>
      <TabsPanel value="preview">This is how the page looks.</TabsPanel>
      <TabsPanel value="code">This is how the page is made.</TabsPanel>
    </Tabs>
  );
}
