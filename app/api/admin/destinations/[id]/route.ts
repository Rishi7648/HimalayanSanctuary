import { createItemHandlers } from "@/lib/crud";

const fields = ["name","slug","country","tagline","description","heroImage","mapImage","sortOrder"];
const handlers = createItemHandlers({ modelName: "Destination", editableFields: fields });
export const GET = handlers.GET;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;
