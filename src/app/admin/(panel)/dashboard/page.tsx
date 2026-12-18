import type { Metadata } from "next";
import { Dashboard } from "@/features/admin";

export const metadata: Metadata = {
  title: "Dashboard — BRINE",
};

export default function AdminDashboardPage() {
  return <Dashboard />;
}
