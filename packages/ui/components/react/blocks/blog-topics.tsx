import { twMerge } from "tailwind-merge";
import { Tab, Tabs, TabsList, TabsPanel } from "../tabs";
import { Heading } from "../typography";
import { type BlogProps, PostGrid } from "./blog";

const ALL = "All";

/** Articles divided into topics. */
export function BlogTopics({ posts, className, ...props }: BlogProps) {
  const topics = [ALL, ...new Set(posts.map(({ topic }) => topic))];

  return (
    <section className={twMerge("@container w-full max-w-5xl", className)} {...props}>
      <Tabs defaultValue={ALL} className="min-w-0 gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Heading level={2}>Articles</Heading>
          <TabsList aria-label="Topics">
            {topics.map((topic) => (
              <Tab key={topic} value={topic}>
                {topic}
              </Tab>
            ))}
          </TabsList>
        </div>
        {topics.map((topic) => (
          <TabsPanel key={topic} value={topic}>
            <PostGrid posts={posts.filter((post) => topic === ALL || post.topic === topic)} />
          </TabsPanel>
        ))}
      </Tabs>
    </section>
  );
}
