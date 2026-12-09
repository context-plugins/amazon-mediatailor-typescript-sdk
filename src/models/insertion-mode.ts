import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The setting that controls whether players can use stitched or guided ad insertion. The default,
 * STITCHED_ONLY, forces all player sessions to use stitched (server-side) ad insertion. Choosing
 * PLAYER_SELECT allows players to select either stitched or guided ad insertion at
 * session-initialization time. The default for players that do not specify an insertion mode is
 * stitched.
 */
export const InsertionMode = {
  StitchedOnly: "STITCHED_ONLY",
  PlayerSelect: "PLAYER_SELECT",
} as const;
export type InsertionMode = (typeof InsertionMode)[keyof typeof InsertionMode] | (string & {});

export const insertionModeSchema: EnumSchema<InsertionMode> = s.enumOf<InsertionMode>(InsertionMode);
