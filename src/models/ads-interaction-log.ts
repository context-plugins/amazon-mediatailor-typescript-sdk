import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { excludeEventTypeSchema, type ExcludeEventType } from "./exclude-event-type.js";
import { publishOptInEventTypeSchema, type PublishOptInEventType } from "./publish-opt-in-event-type.js";

export type AdsInteractionLog = {
  /**
   * Indicates that MediaTailor will emit the selected events in the logs for playback sessions that
   * are initialized with this configuration. These events are not emitted by default and must be
   * explicitly opted in. For descriptions of each event type, see MediaTailor ADS logs description
   * and event types in Elemental MediaTailor User Guide.
   */
  publishOptInEventTypes?: PublishOptInEventType[];
  /**
   * Indicates that MediaTailor won't emit the selected events in the logs for playback sessions
   * that are initialized with this configuration.
   */
  excludeEventTypes?: ExcludeEventType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adsInteractionLogSchema: Schema<AdsInteractionLog> = s.object<AdsInteractionLog>(
  {
    publishOptInEventTypes: s.optional(s.array(s.lazy(() => publishOptInEventTypeSchema))),
    excludeEventTypes: s.optional(s.array(s.lazy(() => excludeEventTypeSchema))),
    _keysMap: {
      publishOptInEventTypes: "PublishOptInEventTypes",
      excludeEventTypes: "ExcludeEventTypes",
    },
  },
  { additionalProperties: s.json() },
);
