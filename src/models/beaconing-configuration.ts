import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clientSideBeaconingConfigurationSchema,
  type ClientSideBeaconingConfiguration,
} from "./client-side-beaconing-configuration.js";

export type BeaconingConfiguration = {
  clientSide?: ClientSideBeaconingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const beaconingConfigurationSchema: Schema<BeaconingConfiguration> = s.object<BeaconingConfiguration>(
  {
    clientSide: s.optional(s.lazy(() => clientSideBeaconingConfigurationSchema)),
    _keysMap: {
      clientSide: "ClientSide",
    },
  },
  { additionalProperties: s.json() },
);
