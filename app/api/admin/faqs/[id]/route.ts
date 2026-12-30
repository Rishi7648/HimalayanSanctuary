import { createItemHandlers } from "@/lib/crud";

const fields = ["question","answer","category","tripId","sortOrder"];
const handlers = createItemHandlers({ modelName: "Faq", editableFields: fields });
export const GET = handlers.GET;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;
