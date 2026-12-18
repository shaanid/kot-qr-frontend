import { Account, Shell } from "@/features/admin";

export default function AdminPanelLayout({ children }: LayoutProps<"/admin">) {
  return <Shell account={<Account />}>{children}</Shell>;
}
