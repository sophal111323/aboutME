import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/admin/login");
  }

  return (
    <AdminShell
      adminName={session.user.name || "Admin"}
      adminEmail={session.user.email || ""}
    >
      {children}
    </AdminShell>
  );
}
