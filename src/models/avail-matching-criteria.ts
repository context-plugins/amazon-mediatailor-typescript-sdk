import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AvailMatchingCriteria = {
  /**
   * The dynamic variable(s) that MediaTailor should use as avail matching criteria. MediaTailor
   * only places the prefetched ads into the avail if the avail matches the criteria defined by the
   * dynamic variable. For information about dynamic variables, see Using dynamic ad variables in
   * the MediaTailor User Guide. You can include up to 100 dynamic variables.
   */
  dynamicVariable: string;
  /**
   * For the DynamicVariable specified in AvailMatchingCriteria, the Operator that is used for the
   * comparison.
   *
   * @default "EQUALS"
   */
  operator?: "EQUALS";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availMatchingCriteriaSchema: Schema<AvailMatchingCriteria> = s.object<AvailMatchingCriteria>(
  {
    dynamicVariable: s.string(),
    operator: s.defaulted(s.literal("EQUALS"), "EQUALS"),
    _keysMap: {
      dynamicVariable: "DynamicVariable",
      operator: "Operator",
    },
  },
  { additionalProperties: s.json() },
);
