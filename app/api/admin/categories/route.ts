import { createListHandlers } from "@/lib/crud";

const handlers = createListHandlers({ modelName: "Category", searchFields: ["name"] });
export const GET = handlers.GET;
export const POST = handlers.POST;
