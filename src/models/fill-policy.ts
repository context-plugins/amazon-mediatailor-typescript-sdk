import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines the policy to apply to the avail suppression mode. BEHIND_LIVE_EDGE will always use the
 * full avail suppression policy. AFTER_LIVE_EDGE mode can be used to invoke partial ad break fills
 * when a session starts mid-break.
 */
export const FillPolicy = {
  FullAvailOnly: "FULL_AVAIL_ONLY",
  PartialAvail: "PARTIAL_AVAIL",
} as const;
export type FillPolicy = (typeof FillPolicy)[keyof typeof FillPolicy] | (string & {});

export const fillPolicySchema: EnumSchema<FillPolicy> = s.enumOf<FillPolicy>(FillPolicy);
