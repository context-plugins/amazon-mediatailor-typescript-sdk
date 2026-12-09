import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { playbackConfigurationSchema, type PlaybackConfiguration } from "./playback-configuration.js";

export type ListPlaybackConfigurationsResponse = {
  /**
   * Array of playback configurations. This might be all the available configurations or a subset,
   * depending on the settings that you provide and the total number of configurations stored.
   */
  items?: PlaybackConfiguration[];
  /**
   * Pagination token returned by the GET list request when results exceed the maximum allowed. Use
   * the token to fetch the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPlaybackConfigurationsResponseSchema: Schema<ListPlaybackConfigurationsResponse> =
  s.object<ListPlaybackConfigurationsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => playbackConfigurationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
