import type { Metadata } from "next";
import { Login } from "@/features/kitchen";

export const metadata: Metadata = {
  title: "Kitchen Login — BRINE",
  description:
    "Sign in to the BRINE Kitchen Display System (KDS) to view live station tickets and prep timers.",
};

export default function KitchenLoginPage() {
  return <Login />;
}
