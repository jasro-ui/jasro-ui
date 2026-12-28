import { type LucideIcon, SmartphoneIcon, TabletIcon } from "lucide-react";

import { m } from "@/paraglide/messages.js";

export interface Device {
  id: string;
  title: () => string;
  icon: LucideIcon;
  /** Ширина экрана в пикселях. */
  width: number;
}

export const devices: Device[] = [
  { id: "phone", title: m.device_phone, icon: SmartphoneIcon, width: 390 },
  { id: "tablet", title: m.device_tablet, icon: TabletIcon, width: 820 },
];
