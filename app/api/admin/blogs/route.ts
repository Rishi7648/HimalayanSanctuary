import { createListHandlers } from "@/lib/crud";

const handlers = createListHandlers({ modelName: "Blog", searchFields: ["title", "excerpt"] });
export const GET = handlers.GET;
export const POST = handlers.POST;
