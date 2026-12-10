import type { Metadata } from "next";
import "@fontsource-variable/manrope/wght.css";
import { requireLocalWorkspace } from "../../lib/admin/access";
import { AdminShell } from "./admin-shell";
import "./admin-reset.css";

export const metadata: Metadata = {
  title: { default: "Rotaract SAIT Workspace", template: "%s | Rotaract SAIT Workspace" },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const workspace = await requireLocalWorkspace();
  return (
    <html lang="en-CA">
      <body>
        <AdminShell account={workspace.accountLabel}>{children}</AdminShell>
      </body>
    </html>
  );
}
