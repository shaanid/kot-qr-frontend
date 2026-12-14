import type { StaticImageData } from "next/image";
import type { ComponentType } from "react";
import cookArt from "../../../public/images/steps/cook.jpg";
import orderArt from "../../../public/images/steps/order.jpg";
import scanArt from "../../../public/images/steps/scan.jpg";
import serveArt from "../../../public/images/steps/serve.jpg";
import {
  FlameIcon,
  LayoutGridIcon,
  UsersTableIcon,
} from "@/components/ui/Icons";

export type StepId = "scan" | "order" | "cook" | "serve";

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface StepItem {
  id: StepId;
  title: string;
  caption: string;
  body: string;
  image: StaticImageData;
  alt: string;
}

export interface WorkspaceItem {
  role: string;
  tag: string;
  href: string;
  description: string;
  pills: string[];
  Icon: ComponentType<{ className?: string }>;
  image: StaticImageData;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "How it works", href: "#live-flow" },
  { label: "Experience", href: "#story" },
  { label: "Workspaces", href: "#workspaces" },
];

export const STEP_DURATION_MS = 5000;

export const STEPS: StepItem[] = [
  {
    id: "scan",
    title: "Scan",
    caption: "Guest",
    body: "Guests scan the stand on their table. The menu opens instantly, already tied to Table 07.",
    image: scanArt,
    alt: "Minimalist coastal watercolor illustration of a guest scanning a tabletop QR stand with a smartphone beside a glass of mint water",
  },
  {
    id: "order",
    title: "Order",
    caption: "Guest",
    body: "They pick dishes, add notes, and send the order straight from their phone. No app, no waiting.",
    image: orderArt,
    alt: "Minimalist coastal watercolor illustration of a smartphone displaying a digital bistro menu beside ceramic tasting bowls and a citrus spritz",
  },
  {
    id: "cook",
    title: "Cook",
    caption: "Kitchen",
    body: "A ticket lands on the kitchen display, split by station, with a live prep timer.",
    image: cookArt,
    alt: "Minimalist coastal watercolor illustration of a modern kitchen pass with coastal teal and navy order tickets on a rail and a steaming skillet",
  },
  {
    id: "serve",
    title: "Serve",
    caption: "Floor staff",
    body: "When the pass bumps it ready, floor staff get an alert and run the plates to the table.",
    image: serveArt,
    alt: "Minimalist coastal watercolor illustration of a server placing two freshly plated bistro dishes onto a sunlit dining table",
  },
];

export const WORKSPACES: WorkspaceItem[] = [
  {
    role: "Admin",
    tag: "01 / CONTROL",
    href: "/admin/login",
    description:
      "Design dynamic menus, generate table QR codes, manage staff roles, and monitor real-time shift revenue.",
    pills: ["Menu Studio", "QR Generator", "Analytics"],
    Icon: LayoutGridIcon,
    image: scanArt,
  },
  {
    role: "Kitchen",
    tag: "02 / DISPLAY",
    href: "/kitchen/login",
    description:
      "Stream incoming QR orders into station-routed KDS tickets with live prep timers and one-tap bump alerts.",
    pills: ["Station Routing", "Prep Timers", "86'd Sync"],
    Icon: FlameIcon,
    image: cookArt,
  },
  {
    role: "Staff",
    tag: "03 / FLOOR",
    href: "/staff/login",
    description:
      "Track live table occupancy, respond to guest QR requests, edit active checks, and turn tables faster.",
    pills: ["Floor Matrix", "Table Sessions", "Ready Alerts"],
    Icon: UsersTableIcon,
    image: serveArt,
  },
];
