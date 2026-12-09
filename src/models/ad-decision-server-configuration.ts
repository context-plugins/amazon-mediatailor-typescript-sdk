import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { httpRequestSchema, type HttpRequest } from "./http-request.js";
import { vastResponseSchema, type VastResponse } from "./vast-response.js";

export type AdDecisionServerConfiguration = {
  httpRequest?: HttpRequest;
  vastResponse?: VastResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adDecisionServerConfigurationSchema: Schema<AdDecisionServerConfiguration> =
  s.object<AdDecisionServerConfiguration>(
    {
      httpRequest: s.optional(s.lazy(() => httpRequestSchema)),
      vastResponse: s.optional(s.lazy(() => vastResponseSchema)),
      _keysMap: {
        httpRequest: "HttpRequest",
        vastResponse: "VastResponse",
      },
    },
    { additionalProperties: s.json() },
  );
