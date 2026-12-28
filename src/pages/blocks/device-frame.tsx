import { useLayoutEffect, useRef, useState } from "react";

import type { Device } from "@/pages/blocks/devices.ts";
import { localizeHref } from "@/paraglide/runtime.js";

/**
 * Блок в окне шириной с устройство. Это iframe: внутри него свой экран, поэтому блок ведёт себя как на
 * самом устройстве. Высоту берёт у карточки, так что она не меняется, а длинный блок прокручивается.
 */
export function DeviceFrame({ id, device }: { id: string; device: Device }) {
  const { width, title } = device;
  const ref = useRef<HTMLDivElement>(null);
  const [space, setSpace] = useState({ width: 0, height: 0 });
  // Если карточка у́же устройства, окно уменьшается целиком
  const scale = Math.min(1, space.width / width);

  useLayoutEffect(() => {
    const box = ref.current!;
    const measure = () => setSpace({ width: box.clientWidth, height: box.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="visible absolute inset-0 bg-surface p-4">
      <div ref={ref} className="size-full">
        {scale > 0 && (
          <div
            className="mx-auto h-full overflow-hidden rounded-xl bg-background shadow-lg ring-1 shadow-black/10 ring-border transition-[width] duration-(--jasro-speed-slow) ease-(--jasro-ease) motion-reduce:transition-none"
            style={{ width: width * scale }}
          >
            <iframe
              src={localizeHref(`/view/${id}`)}
              title={title()}
              className="origin-top-left"
              style={{ width, height: space.height / scale, scale }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
