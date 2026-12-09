import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { functionRefSchema, type FunctionRef } from "./function-ref.js";

export type ConcurrentExecutorConfiguration = {
  /**
   * The expression language used to evaluate expressions in the function configuration. Set this to
   * JSONata.
   *
   * @default "JSONATA"
   */
  runtime?: "JSONATA";
  /**
   * A map of output bindings that controls which bindings the executor commits to the session state
   * after all child functions complete. Each key is a namespaced output path, and each value is an
   * expression that MediaTailor evaluates against the combined results of the child functions.
   */
  output: Record<string, string>;
  /**
   * The list of child functions that MediaTailor runs in parallel. Each entry specifies a child
   * function to execute and an optional run condition expression that controls whether the function
   * runs.
   */
  functionList: FunctionRef[];
  /**
   * The maximum time, in milliseconds, for all child functions to complete. This timeout covers
   * every function in the list, including any HTTP calls the child functions make. If the executor
   * exceeds this timeout, MediaTailor discards all output from the executor and proceeds with
   * default behavior.
   */
  timeoutMilliseconds: number;
  /**
   * The maximum number of child functions that MediaTailor runs simultaneously. When the list
   * contains more functions than MaxConcurrency, MediaTailor starts additional functions as running
   * ones complete, so that no more than MaxConcurrency functions run at the same time.
   */
  maxConcurrency: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const concurrentExecutorConfigurationSchema: Schema<ConcurrentExecutorConfiguration> =
  s.object<ConcurrentExecutorConfiguration>(
    {
      runtime: s.defaulted(s.literal("JSONATA"), "JSONATA"),
      output: s.record(s.string(), s.string()),
      functionList: s.array(s.lazy(() => functionRefSchema)),
      timeoutMilliseconds: s.int(),
      maxConcurrency: s.int(),
      _keysMap: {
        runtime: "Runtime",
        output: "Output",
        functionList: "FunctionList",
        timeoutMilliseconds: "TimeoutMilliseconds",
        maxConcurrency: "MaxConcurrency",
      },
    },
    { additionalProperties: s.json() },
  );
