import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PublishOptInEventType = {
  RawAdsResponse: "RAW_ADS_RESPONSE",
  RawAdsRequest: "RAW_ADS_REQUEST",
  RawBidRequest: "RAW_BID_REQUEST",
  RawBidResponse: "RAW_BID_RESPONSE",
  PreAdsRequestHookSummary: "PRE_ADS_REQUEST_HOOK_SUMMARY",
  PreAdsRequestFunctionCompleted: "PRE_ADS_REQUEST_FUNCTION_COMPLETED",
  PostAdsResponseHookSummary: "POST_ADS_RESPONSE_HOOK_SUMMARY",
  PostAdsResponseFunctionCompleted: "POST_ADS_RESPONSE_FUNCTION_COMPLETED",
  PreManifestInsertionHookSummary: "PRE_MANIFEST_INSERTION_HOOK_SUMMARY",
  PreManifestInsertionFunctionCompleted: "PRE_MANIFEST_INSERTION_FUNCTION_COMPLETED",
} as const;
export type PublishOptInEventType =
  | (typeof PublishOptInEventType)[keyof typeof PublishOptInEventType]
  | (string & {});

export const publishOptInEventTypeSchema: EnumSchema<PublishOptInEventType> =
  s.enumOf<PublishOptInEventType>(PublishOptInEventType);
