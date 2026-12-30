import { createListHandlers } from "@/lib/crud";

const handlers = createListHandlers({ modelName: "Faq", searchFields: ["question", "answer"] });
export const GET = handlers.GET;
export const POST = handlers.POST;
