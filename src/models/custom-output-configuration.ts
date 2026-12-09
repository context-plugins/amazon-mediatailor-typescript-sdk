import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomOutputConfiguration = {
  /**
   * The expression language used to evaluate expressions in the function configuration. Set this to
   * JSONata.
   *
   * @default "JSONATA"
   */
  runtime?: "JSONATA";
  /**
   * A map of output bindings. Each key is a namespaced output path (such as
   * player_params.device_type or temp.variant), and each value is an expression that MediaTailor
   * evaluates at runtime against the current session state. For more information about expression
   * syntax, see JSONata expression reference in the MediaTailor User Guide.
   */
  output?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customOutputConfigurationSchema: Schema<CustomOutputConfiguration> =
  s.object<CustomOutputConfiguration>(
    {
      runtime: s.defaulted(s.literal("JSONATA"), "JSONATA"),
      output: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        runtime: "Runtime",
        output: "Output",
      },
    },
    { additionalProperties: s.json() },
  );
