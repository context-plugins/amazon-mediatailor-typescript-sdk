import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ExcludeEventTypeManifestServiceInteractionLog = {
  GeneratedManifest: "GENERATED_MANIFEST",
  OriginManifest: "ORIGIN_MANIFEST",
  SessionInitialized: "SESSION_INITIALIZED",
  TrackingResponse: "TRACKING_RESPONSE",
  ConfigSyntaxError: "CONFIG_SYNTAX_ERROR",
  ConfigSecurityError: "CONFIG_SECURITY_ERROR",
  UnknownHost: "UNKNOWN_HOST",
  TimeoutError: "TIMEOUT_ERROR",
  ConnectionError: "CONNECTION_ERROR",
  IoError: "IO_ERROR",
  UnknownError: "UNKNOWN_ERROR",
  HostDisallowed: "HOST_DISALLOWED",
  ParsingError: "PARSING_ERROR",
  ManifestError: "MANIFEST_ERROR",
  NoMasterOrMediaPlaylist: "NO_MASTER_OR_MEDIA_PLAYLIST",
  NoMasterPlaylist: "NO_MASTER_PLAYLIST",
  NoMediaPlaylist: "NO_MEDIA_PLAYLIST",
  IncompatibleHlsVersion: "INCOMPATIBLE_HLS_VERSION",
  Scte35ParsingError: "SCTE35_PARSING_ERROR",
  InvalidSinglePeriodDashManifest: "INVALID_SINGLE_PERIOD_DASH_MANIFEST",
  UnsupportedSinglePeriodDashManifest: "UNSUPPORTED_SINGLE_PERIOD_DASH_MANIFEST",
  LastPeriodMissingAudio: "LAST_PERIOD_MISSING_AUDIO",
  LastPeriodMissingAudioWarning: "LAST_PERIOD_MISSING_AUDIO_WARNING",
  ErrorOriginPrefixInterpolation: "ERROR_ORIGIN_PREFIX_INTERPOLATION",
  ErrorAdsInterpolation: "ERROR_ADS_INTERPOLATION",
  ErrorLivePreRollAdsInterpolation: "ERROR_LIVE_PRE_ROLL_ADS_INTERPOLATION",
  ErrorCdnAdSegmentInterpolation: "ERROR_CDN_AD_SEGMENT_INTERPOLATION",
  ErrorCdnContentSegmentInterpolation: "ERROR_CDN_CONTENT_SEGMENT_INTERPOLATION",
  ErrorSlateAdUrlInterpolation: "ERROR_SLATE_AD_URL_INTERPOLATION",
  ErrorProfileNameInterpolation: "ERROR_PROFILE_NAME_INTERPOLATION",
  ErrorBumperStartInterpolation: "ERROR_BUMPER_START_INTERPOLATION",
  ErrorBumperEndInterpolation: "ERROR_BUMPER_END_INTERPOLATION",
  PreSessionInitHookError: "PRE_SESSION_INIT_HOOK_ERROR",
  PreSessionInitFunctionError: "PRE_SESSION_INIT_FUNCTION_ERROR",
} as const;
export type ExcludeEventTypeManifestServiceInteractionLog =
  | (typeof ExcludeEventTypeManifestServiceInteractionLog)[keyof typeof ExcludeEventTypeManifestServiceInteractionLog]
  | (string & {});

export const excludeEventTypeManifestServiceInteractionLogSchema: EnumSchema<ExcludeEventTypeManifestServiceInteractionLog> =
  s.enumOf<ExcludeEventTypeManifestServiceInteractionLog>(ExcludeEventTypeManifestServiceInteractionLog);
