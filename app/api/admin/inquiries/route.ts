import { Prisma, InquiryStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { ok, fail } from "@/lib/api-helpers";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.response;

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") || "";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const perPage = 20;

  const where: Prisma.InquiryWhereInput = {};
  // Cast: the status query param arrives as a plain string; invalid values simply match nothing.
  if (status) where.status = status as InquiryStatus;

  const [total, inquiries] = await Promise.all([
    prisma.inquiry.count({ where }),
    prisma.inquiry.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * perPage,
      take: perPage,
      include: { trip: { select: { title: true, slug: true } } },
    }),
  ]);

  return ok({
    inquiries,
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / perPage)),
    counts: {
      NEW: await prisma.inquiry.count({ where: { status: "NEW" } }),
      CONTACTED: await prisma.inquiry.count({ where: { status: "CONTACTED" } }),
      FOLLOW_UP: await prisma.inquiry.count({ where: { status: "FOLLOW_UP" } }),
      CLOSED: await prisma.inquiry.count({ where: { status: "CLOSED" } }),
    },
  });
}
