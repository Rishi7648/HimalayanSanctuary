import { createListHandlers } from "@/lib/crud";

const handlers = createListHandlers({ modelName: "Destination", searchFields: ["name", "country"] });
export const GET = handlers.GET;
export const POST = handlers.POST;
