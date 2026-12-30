import { createItemHandlers } from "@/lib/crud";

const fields = ["name","role","bio","image","yearsExperience","certifications","sortOrder","isLeadership"];
const handlers = createItemHandlers({ modelName: "TeamMember", editableFields: fields });
export const GET = handlers.GET;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;
