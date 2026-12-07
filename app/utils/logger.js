import { env } from "../config.js";
import pino from "pino";

const apiLogger = pino({
  level: env.LOG_LEVEL,
  redact: ["err.body"],
});

export default apiLogger;
