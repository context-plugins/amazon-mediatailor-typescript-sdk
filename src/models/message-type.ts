import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The SCTE-35 ad insertion type. Accepted value: SPLICE_INSERT, TIME_SIGNAL. */
export const MessageType = {
  SpliceInsert: "SPLICE_INSERT",
  TimeSignal: "TIME_SIGNAL",
} as const;
export type MessageType = (typeof MessageType)[keyof typeof MessageType] | (string & {});

export const messageTypeSchema: EnumSchema<MessageType> = s.enumOf<MessageType>(MessageType);
