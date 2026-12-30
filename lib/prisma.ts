import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  __himalayanPrisma?: PrismaClient;
};

export const prisma =
  globalForPrisma.__himalayanPrisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.__himalayanPrisma = prisma;

export default prisma;
