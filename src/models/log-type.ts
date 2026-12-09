import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const LogType = {
  AsRun: "AS_RUN",
} as const;
export type LogType = (typeof LogType)[keyof typeof LogType] | (string & {});

export const logTypeSchema: EnumSchema<LogType> = s.enumOf<LogType>(LogType);
