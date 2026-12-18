import type { Metadata } from "next";
import { Users } from "@/features/admin";

export const metadata: Metadata = {
  title: "Users — BRINE",
};

export default function AdminUsersPage() {
  return <Users />;
}
