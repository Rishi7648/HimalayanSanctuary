import { createListHandlers } from "@/lib/crud";

const handlers = createListHandlers({ modelName: "TeamMember", searchFields: ["name", "role"] });
export const GET = handlers.GET;
export const POST = handlers.POST;
