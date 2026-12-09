import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  excludeEventTypeManifestServiceInteractionLogSchema,
  type ExcludeEventTypeManifestServiceInteractionLog,
} from "./exclude-event-type-manifest-service-interaction-log.js";
import {
  publishOptInEventTypeManifestServiceInteractionLogSchema,
  type PublishOptInEventTypeManifestServiceInteractionLog,
} from "./publish-opt-in-event-type-manifest-service-interaction-log.js";

export type ManifestServiceInteractionLog = {
  /**
   * Indicates that MediaTailor will emit the selected events in the logs for playback sessions that
   * are initialized with this configuration. These events are not emitted by default and must be
   * explicitly opted in.
   */
  publishOptInEventTypes?: PublishOptInEventTypeManifestServiceInteractionLog[];
  /**
   * Indicates that MediaTailor won't emit the selected events in the logs for playback sessions
   * that are initialized with this configuration.
   */
  excludeEventTypes?: ExcludeEventTypeManifestServiceInteractionLog[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const manifestServiceInteractionLogSchema: Schema<ManifestServiceInteractionLog> =
  s.object<ManifestServiceInteractionLog>(
    {
      publishOptInEventTypes: s.optional(
        s.array(s.lazy(() => publishOptInEventTypeManifestServiceInteractionLogSchema)),
      ),
      excludeEventTypes: s.optional(
        s.array(s.lazy(() => excludeEventTypeManifestServiceInteractionLogSchema)),
      ),
      _keysMap: {
        publishOptInEventTypes: "PublishOptInEventTypes",
        excludeEventTypes: "ExcludeEventTypes",
      },
    },
    { additionalProperties: s.json() },
  );
