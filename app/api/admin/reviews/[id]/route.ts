import { createItemHandlers } from "@/lib/crud";

const fields = ["customerName","country","tripId","tripName","content","rating","source","reviewDate","isVerified","published"];
const handlers = createItemHandlers({ modelName: "Review", editableFields: fields });
export const GET = handlers.GET;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;
