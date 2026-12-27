import { useRouter } from "@tanstack/react-router";
import Lenis from "lenis";
import { useEffect } from "react";

/** Чуть смягчает прокрутку колёсиком. Чем больше lerp (до 1), тем слабее эффект. */
const LERP = 0.18;

export function useSmoothScroll() {
  const router = useRouter();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, lerp: LERP, anchors: true, allowNestedScroll: true });

    // Инерция с прошлой страницы не должна сдвигать новую: положение задаёт роутер
    const stopOnLeave = router.subscribe("onBeforeLoad", ({ pathChanged }) => {
      if (pathChanged) lenis.stop();
    });
    const startOnEnter = router.subscribe("onRendered", () => lenis.start());

    return () => {
      stopOnLeave();
      startOnEnter();
      lenis.destroy();
    };
  }, [router]);
}
