import { Details } from "@/pages/home/components/details.tsx";
import { Hero } from "@/pages/home/components/hero.tsx";
import { HomeFooter } from "@/pages/home/components/home-footer.tsx";
import { LibraryInfo } from "@/pages/home/components/library-info.tsx";
import { LiveEditor } from "@/pages/home/components/live-editor.tsx";
import { Roadmap } from "@/pages/home/components/roadmap.tsx";

export function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <LiveEditor />
        <LibraryInfo />
        <Details />
        <Roadmap />
      </main>
      <HomeFooter />
    </>
  );
}
