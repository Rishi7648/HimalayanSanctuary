import { createItemHandlers } from "@/lib/crud";

const fields = ["title","slug","excerpt","content","coverImage","coverAlt","categoryId","authorName","authorRole","isFeatured","status","seoTitle","seoDescription","publishedAt"];
const handlers = createItemHandlers({ modelName: "Blog", editableFields: fields });
export const GET = handlers.GET;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;
