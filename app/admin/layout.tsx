import { getAdminSession } from "@/lib/admin";
import AdminShell from "@/components/admin/AdminShell";

export const metadata = { title: "Admin" };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getAdminSession();

  if (!session) {
    return <div className="min-h-screen">{children}</div>;
  }

  return (
    <AdminShell user={session.user}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </AdminShell>
  );
}
