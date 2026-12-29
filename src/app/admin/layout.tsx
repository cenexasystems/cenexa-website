import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { getAdminSession } from "@/lib/auth/actions";
import "./admin-workspace.css";

// Prevent private admin data from ever being statically cached or pre-rendered
export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Cenexa Admin Workspace",
  description: "Executive business and financial operations management portal.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const requestHeaders = await headers();
  const pathname = requestHeaders.get("x-cenexa-admin-path");
  const isAuthenticationScreen =
    pathname === "/admin/login" || pathname === "/admin/reset-password";

  if (!isAuthenticationScreen) {
    const session = await getAdminSession();
    if (!session) redirect("/admin/login");
  }

  return <AdminShell>{children}</AdminShell>;
}
