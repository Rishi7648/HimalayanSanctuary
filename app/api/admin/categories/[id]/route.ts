import { createItemHandlers } from "@/lib/crud";

const fields = ["name","slug","type","description","image","icon","sortOrder"];
const handlers = createItemHandlers({ modelName: "Category", editableFields: fields });
export const GET = handlers.GET;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;
