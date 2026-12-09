import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { functionRefSchema, type FunctionRef } from "./function-ref.js";

export type SequentialExecutorConfiguration = {
  /**
   * The expression language used to evaluate expressions in the function configuration. Set this to
   * JSONata.
   *
   * @default "JSONATA"
   */
  runtime?: "JSONATA";
  /**
   * An optional map of output bindings that controls which bindings the sequence commits to the
   * session state after all steps complete. If omitted, MediaTailor commits all accumulated output
   * bindings from all child steps.
   */
  output?: Record<string, string>;
  /**
   * An ordered list of 1 to 10 steps. Each step specifies a child function to execute and an
   * optional run condition expression that controls whether the step runs. MediaTailor executes
   * steps in order, passing data between steps through temporary data.
   */
  functionList: FunctionRef[];
  /**
   * The maximum time, in milliseconds, for the entire sequence to complete. This timeout covers all
   * steps, including any HTTP calls made by child functions. If the sequence exceeds this timeout,
   * MediaTailor discards all output from the sequence and proceeds with default behavior.
   */
  timeoutMilliseconds: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequentialExecutorConfigurationSchema: Schema<SequentialExecutorConfiguration> =
  s.object<SequentialExecutorConfiguration>(
    {
      runtime: s.defaulted(s.literal("JSONATA"), "JSONATA"),
      output: s.optional(s.record(s.string(), s.string())),
      functionList: s.array(s.lazy(() => functionRefSchema)),
      timeoutMilliseconds: s.int(),
      _keysMap: {
        runtime: "Runtime",
        output: "Output",
        functionList: "FunctionList",
        timeoutMilliseconds: "TimeoutMilliseconds",
      },
    },
    { additionalProperties: s.json() },
  );
