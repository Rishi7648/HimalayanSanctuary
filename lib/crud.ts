import { prisma } from "@/lib/prisma";
import { requireAdmin, canEdit } from "@/lib/admin";
import { readJson, ok, fail, slugify } from "@/lib/api-helpers";

/**
 * Minimal shape of a Prisma model delegate. The CRUD factory below resolves
 * models dynamically by name, so we type the delegate once and cast safely.
 */
type ModelDelegate = {
  count: (args?: Record<string, unknown>) => Promise<number>;
  findMany: (args?: Record<string, unknown>) => Promise<Array<Record<string, unknown>>>;
  findUnique: (args: Record<string, unknown>) => Promise<Record<string, unknown> | null>;
  create: (args: Record<string, unknown>) => Promise<Record<string, unknown>>;
  update: (args: Record<string, unknown>) => Promise<Record<string, unknown>>;
  delete: (args: Record<string, unknown>) => Promise<Record<string, unknown>>;
};

function delegate(modelName: string): ModelDelegate {
  return (prisma as unknown as Record<string, ModelDelegate>)[modelName];
}

type Body = Record<string, unknown>;

/**
 * Small CRUD factory for admin content collections.
 * Each model gets list/create at /api/admin/<model> and get/patch/delete
 * at /api/admin/<model>/<id>.
 */
export function createListHandlers({
  modelName,
  searchFields = [],
  defaultOrderBy = { updatedAt: "desc" },
  mapListItem,
}: {
  modelName: string;
  searchFields?: string[];
  defaultOrderBy?: Record<string, string> | Array<Record<string, string>>;
  mapListItem?: (item: Record<string, unknown>) => Record<string, unknown>;
}) {
  return {
    async GET(request: Request) {
      const auth = await requireAdmin(request);
      if (!auth.authorized) return auth.response;

      const { searchParams } = new URL(request.url);
      const q = searchParams.get("q") || "";
      const page = Math.max(1, Number(searchParams.get("page")) || 1);
      const perPage = 20;

      const where: Record<string, unknown> = {};
      if (q && searchFields.length) {
        where.OR = searchFields.map((field) => ({ [field]: { contains: q, mode: "insensitive" } }));
      }

      const [total, items] = await Promise.all([
        delegate(modelName).count({ where }),
        delegate(modelName).findMany({ where, orderBy: defaultOrderBy, skip: (page - 1) * perPage, take: perPage }),
      ]);

      return ok({
        items: mapListItem ? items.map(mapListItem) : items,
        total,
        page,
        totalPages: Math.max(1, Math.ceil(total / perPage)),
      });
    },

    async POST(request: Request) {
      const auth = await requireAdmin(request);
      if (!auth.authorized) return auth.response;
      if (!canEdit(auth.session)) return fail("You do not have permission to create content.", 403);

      const body = await readJson<Body>(request);
      if (!body) return fail("Invalid request body.");
      if (!body.title && !body.name && !body.question && !body.customerName) {
        return fail("A title or name is required.", 422);
      }

      if (body.slug === undefined && body.title) {
        body.slug = slugify(body.title as string);
      }
      if (body.slug) {
        const existing = await delegate(modelName).findUnique({ where: { slug: body.slug } }).catch(() => null);
        if (existing) body.slug = `${body.slug}-${Date.now().toString(36)}`;
      }

      const item = await delegate(modelName).create({ data: body });
      return ok({ item }, 201);
    },
  };
}

type RouteContext = { params: Promise<{ id: string }> };

export function createItemHandlers({
  modelName,
  editableFields = [],
}: {
  modelName: string;
  editableFields?: string[];
}) {
  return {
    async GET(request: Request, { params }: RouteContext) {
      const auth = await requireAdmin(request);
      if (!auth.authorized) return auth.response;
      const { id } = await params;
      const item = await delegate(modelName).findUnique({ where: { id } });
      if (!item) return fail("Record not found.", 404);
      return ok({ item });
    },

    async PATCH(request: Request, { params }: RouteContext) {
      const auth = await requireAdmin(request);
      if (!auth.authorized) return auth.response;
      if (!canEdit(auth.session)) return fail("You do not have permission to edit content.", 403);

      const { id } = await params;
      const existing = await delegate(modelName).findUnique({ where: { id } });
      if (!existing) return fail("Record not found.", 404);

      const body = await readJson<Body>(request);
      if (!body) return fail("Invalid request body.");

      const data: Body = {};
      for (const field of editableFields) {
        if (field in body) data[field] = body[field] === "" ? null : body[field];
      }

      const item = await delegate(modelName).update({ where: { id }, data });
      return ok({ item });
    },

    async DELETE(request: Request, { params }: RouteContext) {
      const auth = await requireAdmin(request);
      if (!auth.authorized) return auth.response;
      if (!canEdit(auth.session)) return fail("You do not have permission to delete content.", 403);

      const { id } = await params;
      await delegate(modelName).delete({ where: { id } });
      return ok({ message: "Deleted." });
    },
  };
}
