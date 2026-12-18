import { Shell } from "@/features/admin";

export default function AdminPanelLayout({ children }: LayoutProps<"/admin">) {
  return <Shell>{children}</Shell>;
}
