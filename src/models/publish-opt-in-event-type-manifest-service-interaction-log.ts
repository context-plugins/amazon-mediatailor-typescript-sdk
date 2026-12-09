import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PublishOptInEventTypeManifestServiceInteractionLog = {
  PreSessionInitHookSummary: "PRE_SESSION_INIT_HOOK_SUMMARY",
  PreSessionInitFunctionCompleted: "PRE_SESSION_INIT_FUNCTION_COMPLETED",
} as const;
export type PublishOptInEventTypeManifestServiceInteractionLog =
  | (typeof PublishOptInEventTypeManifestServiceInteractionLog)[keyof typeof PublishOptInEventTypeManifestServiceInteractionLog]
  | (string & {});

export const publishOptInEventTypeManifestServiceInteractionLogSchema: EnumSchema<PublishOptInEventTypeManifestServiceInteractionLog> =
  s.enumOf<PublishOptInEventTypeManifestServiceInteractionLog>(
    PublishOptInEventTypeManifestServiceInteractionLog,
  );
