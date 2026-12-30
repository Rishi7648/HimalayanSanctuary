import { createListHandlers } from "@/lib/crud";

const handlers = createListHandlers({ modelName: "Review", searchFields: ["customerName", "tripName", "content"] });
export const GET = handlers.GET;
export const POST = handlers.POST;
