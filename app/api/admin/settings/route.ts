import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { readJson, ok, fail } from "@/lib/api-helpers";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.response;
  const rows = await prisma.siteSetting.findMany({ orderBy: { key: "asc" } });
  return ok({ settings: rows });
}

export async function PUT(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.response;

  const body = await readJson(request);
  if (!body || typeof body !== "object") return fail("Invalid request body.");

  // Cast: the filter above guarantees every entry value is a string.
  const entries = Object.entries(body).filter(
    ([key, value]) => typeof key === "string" && typeof value === "string"
  ) as [string, string][];
  if (!entries.length) return fail("No settings provided.", 422);

  await Promise.all(
    entries.map(([key, value]) =>
      prisma.siteSetting.upsert({ where: { key }, update: { value }, create: { key, value } })
    )
  );
  return ok({ message: "Settings saved." });
}
