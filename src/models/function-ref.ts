import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FunctionRef = {
  /**
   * An optional expression that evaluates to a boolean. MediaTailor evaluates this expression
   * immediately before running the step, using the accumulated state at that point in the sequence.
   * If the expression evaluates to false, MediaTailor skips the step and moves to the next one. If
   * omitted, the step always runs.
   */
  runCondition?: string;
  /** The identifier of the child function to execute in this step. */
  functionId?: string;
  /**
   * An optional alternate name for the function within the executor. If omitted, MediaTailor uses
   * the function identifier.
   */
  alias?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const functionRefSchema: Schema<FunctionRef> = s.object<FunctionRef>(
  {
    runCondition: s.optional(s.string()),
    functionId: s.optional(s.string()),
    alias: s.optional(s.string()),
    _keysMap: {
      runCondition: "RunCondition",
      functionId: "FunctionId",
      alias: "Alias",
    },
  },
  { additionalProperties: s.json() },
);
