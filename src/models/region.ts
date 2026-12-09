import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Amazon Publisher Services (APS) region that MediaTailor sends bid requests to. Choose the
 * region closest to your primary audience, because the selection affects both latency and the ad
 * inventory available to you. This setting applies to the entire playback configuration, not to
 * individual viewers. If you serve traffic across multiple regions, create a separate playback
 * configuration for each APS region.
 */
export const Region = {
  Americas: "AMERICAS",
  Europe: "EUROPE",
  AsiaPacific: "ASIA_PACIFIC",
} as const;
export type Region = (typeof Region)[keyof typeof Region] | (string & {});

export const regionSchema: EnumSchema<Region> = s.enumOf<Region>(Region);
