import type { Metadata } from "next";
import { LoginView } from "@/features/admin";

export const metadata: Metadata = {
  title: "Admin Login — BRINE",
  description:
    "Sign in to the BRINE Admin Portal to manage menus, table QR stands, staff roles, and shift analytics.",
};

export default function AdminLoginPage() {
  return <LoginView />;
}
