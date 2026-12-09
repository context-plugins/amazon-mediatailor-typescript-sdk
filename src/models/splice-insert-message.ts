import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SpliceInsertMessage = {
  /**
   * This is written to splice_insert.avail_num, as defined in section 9.7.3.1 of the SCTE-35
   * specification. The default value is 0. Values must be between 0 and 256, inclusive.
   */
  availNum?: number;
  /**
   * This is written to splice_insert.avails_expected, as defined in section 9.7.3.1 of the SCTE-35
   * specification. The default value is 0. Values must be between 0 and 256, inclusive.
   */
  availsExpected?: number;
  /**
   * This is written to splice_insert.splice_event_id, as defined in section 9.7.3.1 of the SCTE-35
   * specification. The default value is 1.
   */
  spliceEventId?: number;
  /**
   * This is written to splice_insert.unique_program_id, as defined in section 9.7.3.1 of the
   * SCTE-35 specification. The default value is 0. Values must be between 0 and 256, inclusive.
   */
  uniqueProgramId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spliceInsertMessageSchema: Schema<SpliceInsertMessage> = s.object<SpliceInsertMessage>(
  {
    availNum: s.optional(s.int()),
    availsExpected: s.optional(s.int()),
    spliceEventId: s.optional(s.int()),
    uniqueProgramId: s.optional(s.int()),
    _keysMap: {
      availNum: "AvailNum",
      availsExpected: "AvailsExpected",
      spliceEventId: "SpliceEventId",
      uniqueProgramId: "UniqueProgramId",
    },
  },
  { additionalProperties: s.json() },
);
