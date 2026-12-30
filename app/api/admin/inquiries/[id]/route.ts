import { Prisma, InquiryStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { readJson, ok, fail } from "@/lib/api-helpers";

export const runtime = "nodejs";

const STATUSES = ["NEW", "CONTACTED", "FOLLOW_UP", "CLOSED"];

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.response;
  const { id } = await params;
  const inquiry = await prisma.inquiry.findUnique({ where: { id }, include: { trip: true } });
  if (!inquiry) return fail("Inquiry not found.", 404);
  return ok({ inquiry });
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.response;
  const { id } = await params;
  const body = await readJson(request);
  if (!body) return fail("Invalid request body.");

  const existing = await prisma.inquiry.findUnique({ where: { id } });
  if (!existing) return fail("Inquiry not found.", 404);

  const data: Prisma.InquiryUpdateInput = {};
  if (body.status) {
    // Cast: the status arrives as a plain string from JSON; the includes() check above guards it.
    if (!STATUSES.includes(body.status as string)) return fail("Invalid status.", 422);
    data.status = body.status as InquiryStatus;
  }
  if (typeof body.adminNote === "string") data.adminNote = body.adminNote;

  const inquiry = await prisma.inquiry.update({ where: { id }, data });
  return ok({ inquiry });
}
