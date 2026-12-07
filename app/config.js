import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  MONGODB_URI: z.string().min(1),
  JWT_SECRET: z.string().min(10),
  LOG_LEVEL: z
    .enum(["trace", "info", "warn", "debug", "error", "fatal"])
    .default("warn"),
});

export const env = envSchema.parse(process.env);
