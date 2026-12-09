import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyValuePairSchema, type KeyValuePair } from "./key-value-pair.js";
import { messageTypeSchema, type MessageType } from "./message-type.js";
import { slateSourceSchema, type SlateSource } from "./slate-source.js";
import { spliceInsertMessageSchema, type SpliceInsertMessage } from "./splice-insert-message.js";
import { timeSignalMessageSchema, type TimeSignalMessage } from "./time-signal-message.js";

export type AdBreak = {
  /** The SCTE-35 ad insertion type. Accepted value: SPLICE_INSERT, TIME_SIGNAL. */
  messageType?: MessageType;
  /**
   * How long (in milliseconds) after the beginning of the program that an ad starts. This value
   * must fall within 100ms of a segment boundary, otherwise the ad break will be skipped.
   */
  offsetMillis: number;
  slate?: SlateSource;
  spliceInsertMessage?: SpliceInsertMessage;
  timeSignalMessage?: TimeSignalMessage;
  /**
   * Defines a list of key/value pairs that MediaTailor generates within the EXT-X-ASSETtag for
   * SCTE35_ENHANCED output.
   */
  adBreakMetadata?: KeyValuePair[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adBreakSchema: Schema<AdBreak> = s.object<AdBreak>(
  {
    messageType: s.optional(s.lazy(() => messageTypeSchema)),
    offsetMillis: s.int(),
    slate: s.optional(s.lazy(() => slateSourceSchema)),
    spliceInsertMessage: s.optional(s.lazy(() => spliceInsertMessageSchema)),
    timeSignalMessage: s.optional(s.lazy(() => timeSignalMessageSchema)),
    adBreakMetadata: s.optional(s.array(s.lazy(() => keyValuePairSchema))),
    _keysMap: {
      messageType: "MessageType",
      offsetMillis: "OffsetMillis",
      slate: "Slate",
      spliceInsertMessage: "SpliceInsertMessage",
      timeSignalMessage: "TimeSignalMessage",
      adBreakMetadata: "AdBreakMetadata",
    },
  },
  { additionalProperties: s.json() },
);
