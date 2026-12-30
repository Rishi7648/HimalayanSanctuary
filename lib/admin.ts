import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import type { AdminSession } from "@/types";

/** Server-side guard for admin pages. Returns the session or null. */
export async function getAdminSession(): Promise<AdminSession | null> {
  const session = (await getServerSession(authOptions)) as AdminSession | null;
  if (!session?.user) return null;
  return session;
}

type GuardResult =
  | { authorized: true; session: AdminSession }
  | { authorized: false; response: Response };

/** Guard for API route handlers. Returns a Response when unauthorized. */
export async function requireAdmin(_request: Request): Promise<GuardResult> {
  const session = (await getServerSession(authOptions)) as AdminSession | null;
  if (!session?.user) {
    return { authorized: false, response: Response.json({ error: "Unauthorized" }, { status: 401 }) };
  }
  return { authorized: true, session };
}

export function canEdit(session: AdminSession | null): boolean {
  const role = session?.user?.role;
  return ["SUPER_ADMIN", "ADMIN", "EDITOR"].includes(role ?? "");
}

export function canManageAdmins(session: AdminSession | null): boolean {
  return session?.user?.role === "SUPER_ADMIN";
}
