export { AmazonMediatailorClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Alerts } from "./resources/alerts.js";
export { ChannelApi } from "./resources/channel-api.js";
export { Channels } from "./resources/channels.js";
export { ConfigureLogs } from "./resources/configure-logs.js";
export { FunctionApi } from "./resources/function-api.js";
export { PlaybackConfigurationApi } from "./resources/playback-configuration-api.js";
export { PlaybackConfigurations } from "./resources/playback-configurations.js";
export { PrefetchScheduleApi } from "./resources/prefetch-schedule-api.js";
export { SourceLocationApi } from "./resources/source-location-api.js";
export { SourceLocations } from "./resources/source-locations.js";
export { Tags } from "./resources/tags.js";

export { accessConfigurationSchema, type AccessConfiguration } from "./models/access-configuration.js";
export { AccessType, accessTypeSchema } from "./models/access-type.js";
export { adBreakSchema, type AdBreak } from "./models/ad-break.js";
export { adBreakOpportunitySchema, type AdBreakOpportunity } from "./models/ad-break-opportunity.js";
export {
  adConditioningConfigurationSchema,
  type AdConditioningConfiguration,
} from "./models/ad-conditioning-configuration.js";
export {
  adDecisionServerConfigurationSchema,
  type AdDecisionServerConfiguration,
} from "./models/ad-decision-server-configuration.js";
export { adMarkerPassthroughSchema, type AdMarkerPassthrough } from "./models/ad-marker-passthrough.js";
export { AdMarkupType, adMarkupTypeSchema } from "./models/ad-markup-type.js";
export { AdSequencingMode, adSequencingModeSchema } from "./models/ad-sequencing-mode.js";
export {
  AdSequencingModePreRollVastResponse,
  adSequencingModePreRollVastResponseSchema,
} from "./models/ad-sequencing-mode-pre-roll-vast-response.js";
export { AdditionalEventType, additionalEventTypeSchema } from "./models/additional-event-type.js";
export { adsInteractionLogSchema, type AdsInteractionLog } from "./models/ads-interaction-log.js";
export {
  adsPersonalizationConcurrencySchema,
  type AdsPersonalizationConcurrency,
} from "./models/ads-personalization-concurrency.js";
export {
  adsPersonalizationTimeoutsSchema,
  type AdsPersonalizationTimeouts,
} from "./models/ads-personalization-timeouts.js";
export { alertSchema, type Alert } from "./models/alert.js";
export { alternateMediaSchema, type AlternateMedia } from "./models/alternate-media.js";
export { audienceMediaSchema, type AudienceMedia } from "./models/audience-media.js";
export { availMatchingCriteriaSchema, type AvailMatchingCriteria } from "./models/avail-matching-criteria.js";
export { availSuppressionSchema, type AvailSuppression } from "./models/avail-suppression.js";
export {
  awsServiceRequestConfigurationSchema,
  type AwsServiceRequestConfiguration,
} from "./models/aws-service-request-configuration.js";
export { badRequestExceptionSchema, type BadRequestException } from "./models/bad-request-exception.js";
export {
  badRequestExceptionErrorSchema,
  type BadRequestExceptionError,
} from "./models/bad-request-exception-error.js";
export {
  beaconingConfigurationSchema,
  type BeaconingConfiguration,
} from "./models/beaconing-configuration.js";
export { bumperSchema, type Bumper } from "./models/bumper.js";
export { Category, categorySchema } from "./models/category.js";
export { cdnConfigurationSchema, type CdnConfiguration } from "./models/cdn-configuration.js";
export { channelSchema, type Channel } from "./models/channel.js";
export { channelPolicyRequestSchema, type ChannelPolicyRequest } from "./models/channel-policy-request.js";
export { channelProgramRequestSchema, type ChannelProgramRequest } from "./models/channel-program-request.js";
export {
  channelProgramRequestUpdateProgramSchema,
  type ChannelProgramRequestUpdateProgram,
} from "./models/channel-program-request-update-program.js";
export { channelRequestSchema, type ChannelRequest } from "./models/channel-request.js";
export {
  channelRequestUpdateChannelSchema,
  type ChannelRequestUpdateChannel,
} from "./models/channel-request-update-channel.js";
export { ChannelState, channelStateSchema } from "./models/channel-state.js";
export {
  ChannelStateUpdateChannelResponse,
  channelStateUpdateChannelResponseSchema,
} from "./models/channel-state-update-channel-response.js";
export {
  clientSideBeaconingConfigurationSchema,
  type ClientSideBeaconingConfiguration,
} from "./models/client-side-beaconing-configuration.js";
export { clipRangeSchema, type ClipRange } from "./models/clip-range.js";
export { CompressRequest, compressRequestSchema } from "./models/compress-request.js";
export {
  concurrentExecutorConfigurationSchema,
  type ConcurrentExecutorConfiguration,
} from "./models/concurrent-executor-configuration.js";
export {
  configureLogsChannelRequestSchema,
  type ConfigureLogsChannelRequest,
} from "./models/configure-logs-channel-request.js";
export {
  configureLogsPlaybackConfigurationRequestSchema,
  type ConfigureLogsPlaybackConfigurationRequest,
} from "./models/configure-logs-playback-configuration-request.js";
export {
  configureLogsForChannelResponseSchema,
  type ConfigureLogsForChannelResponse,
} from "./models/configure-logs-for-channel-response.js";
export {
  configureLogsForPlaybackConfigurationResponseSchema,
  type ConfigureLogsForPlaybackConfigurationResponse,
} from "./models/configure-logs-for-playback-configuration-response.js";
export { createChannelResponseSchema, type CreateChannelResponse } from "./models/create-channel-response.js";
export {
  createLiveSourceResponseSchema,
  type CreateLiveSourceResponse,
} from "./models/create-live-source-response.js";
export {
  createPrefetchScheduleResponseSchema,
  type CreatePrefetchScheduleResponse,
} from "./models/create-prefetch-schedule-response.js";
export { createProgramResponseSchema, type CreateProgramResponse } from "./models/create-program-response.js";
export {
  createSourceLocationResponseSchema,
  type CreateSourceLocationResponse,
} from "./models/create-source-location-response.js";
export {
  createVodSourceResponseSchema,
  type CreateVodSourceResponse,
} from "./models/create-vod-source-response.js";
export {
  customOutputConfigurationSchema,
  type CustomOutputConfiguration,
} from "./models/custom-output-configuration.js";
export { dashConfigurationSchema, type DashConfiguration } from "./models/dash-configuration.js";
export {
  dashConfigurationForPutSchema,
  type DashConfigurationForPut,
} from "./models/dash-configuration-for-put.js";
export { dashPlaylistSettingsSchema, type DashPlaylistSettings } from "./models/dash-playlist-settings.js";
export {
  defaultSegmentDeliveryConfigurationSchema,
  type DefaultSegmentDeliveryConfiguration,
} from "./models/default-segment-delivery-configuration.js";
export {
  describeChannelResponseSchema,
  type DescribeChannelResponse,
} from "./models/describe-channel-response.js";
export {
  describeLiveSourceResponseSchema,
  type DescribeLiveSourceResponse,
} from "./models/describe-live-source-response.js";
export {
  describeProgramResponseSchema,
  type DescribeProgramResponse,
} from "./models/describe-program-response.js";
export {
  describeSourceLocationResponseSchema,
  type DescribeSourceLocationResponse,
} from "./models/describe-source-location-response.js";
export {
  describeVodSourceResponseSchema,
  type DescribeVodSourceResponse,
} from "./models/describe-vod-source-response.js";
export { EnabledLoggingStrategy, enabledLoggingStrategySchema } from "./models/enabled-logging-strategy.js";
export { ExcludeEventType, excludeEventTypeSchema } from "./models/exclude-event-type.js";
export {
  ExcludeEventTypeManifestServiceInteractionLog,
  excludeEventTypeManifestServiceInteractionLogSchema,
} from "./models/exclude-event-type-manifest-service-interaction-log.js";
export { FillPolicy, fillPolicySchema } from "./models/fill-policy.js";
export { functionSchema, type Function } from "./models/function.js";
export { functionRequestSchema, type FunctionRequest } from "./models/function-request.js";
export { functionRefSchema, type FunctionRef } from "./models/function-ref.js";
export { FunctionType, functionTypeSchema } from "./models/function-type.js";
export {
  FunctionTypeFunctionRequest,
  functionTypeFunctionRequestSchema,
} from "./models/function-type-function-request.js";
export {
  getChannelPolicyResponseSchema,
  type GetChannelPolicyResponse,
} from "./models/get-channel-policy-response.js";
export {
  getChannelScheduleResponseSchema,
  type GetChannelScheduleResponse,
} from "./models/get-channel-schedule-response.js";
export { getFunctionResponseSchema, type GetFunctionResponse } from "./models/get-function-response.js";
export {
  getPlaybackConfigurationResponseSchema,
  type GetPlaybackConfigurationResponse,
} from "./models/get-playback-configuration-response.js";
export {
  getPrefetchScheduleResponseSchema,
  type GetPrefetchScheduleResponse,
} from "./models/get-prefetch-schedule-response.js";
export { hlsConfigurationSchema, type HlsConfiguration } from "./models/hls-configuration.js";
export { hlsPlaylistSettingsSchema, type HlsPlaylistSettings } from "./models/hls-playlist-settings.js";
export { httpConfigurationSchema, type HttpConfiguration } from "./models/http-configuration.js";
export {
  httpPackageConfigurationSchema,
  type HttpPackageConfiguration,
} from "./models/http-package-configuration.js";
export { httpRequestSchema, type HttpRequest } from "./models/http-request.js";
export {
  httpRequestCacheConfigurationSchema,
  type HttpRequestCacheConfiguration,
} from "./models/http-request-cache-configuration.js";
export {
  httpRequestConfigurationSchema,
  type HttpRequestConfiguration,
} from "./models/http-request-configuration.js";
export { InsertionMode, insertionModeSchema } from "./models/insertion-mode.js";
export { keyValuePairSchema, type KeyValuePair } from "./models/key-value-pair.js";
export { listAlertsResponseSchema, type ListAlertsResponse } from "./models/list-alerts-response.js";
export { listChannelsResponseSchema, type ListChannelsResponse } from "./models/list-channels-response.js";
export { listFunctionsResponseSchema, type ListFunctionsResponse } from "./models/list-functions-response.js";
export {
  listLiveSourcesResponseSchema,
  type ListLiveSourcesResponse,
} from "./models/list-live-sources-response.js";
export {
  listPlaybackConfigurationsResponseSchema,
  type ListPlaybackConfigurationsResponse,
} from "./models/list-playback-configurations-response.js";
export {
  listPrefetchSchedulesResponseSchema,
  type ListPrefetchSchedulesResponse,
} from "./models/list-prefetch-schedules-response.js";
export {
  listSourceLocationsResponseSchema,
  type ListSourceLocationsResponse,
} from "./models/list-source-locations-response.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export {
  listVodSourcesResponseSchema,
  type ListVodSourcesResponse,
} from "./models/list-vod-sources-response.js";
export {
  livePreRollConfigurationSchema,
  type LivePreRollConfiguration,
} from "./models/live-pre-roll-configuration.js";
export { liveSourceSchema, type LiveSource } from "./models/live-source.js";
export { logConfigurationSchema, type LogConfiguration } from "./models/log-configuration.js";
export {
  logConfigurationForChannelSchema,
  type LogConfigurationForChannel,
} from "./models/log-configuration-for-channel.js";
export { LogType, logTypeSchema } from "./models/log-type.js";
export {
  manifestProcessingRulesSchema,
  type ManifestProcessingRules,
} from "./models/manifest-processing-rules.js";
export {
  manifestServiceInteractionLogSchema,
  type ManifestServiceInteractionLog,
} from "./models/manifest-service-interaction-log.js";
export { MessageType, messageTypeSchema } from "./models/message-type.js";
export { Method, methodSchema } from "./models/method.js";
export { MethodType, methodTypeSchema } from "./models/method-type.js";
export {
  MethodTypeHttpRequestConfiguration,
  methodTypeHttpRequestConfigurationSchema,
} from "./models/method-type-http-request-configuration.js";
export {
  MethodTypeVastRequestConfiguration,
  methodTypeVastRequestConfigurationSchema,
} from "./models/method-type-vast-request-configuration.js";
export { Mode, modeSchema } from "./models/mode.js";
export { OriginManifestType, originManifestTypeSchema } from "./models/origin-manifest-type.js";
export { playbackConfigurationSchema, type PlaybackConfiguration } from "./models/playback-configuration.js";
export {
  playbackConfigurationRequestSchema,
  type PlaybackConfigurationRequest,
} from "./models/playback-configuration-request.js";
export { PlaybackMode, playbackModeSchema } from "./models/playback-mode.js";
export {
  preRollAdDecisionServerConfigurationSchema,
  type PreRollAdDecisionServerConfiguration,
} from "./models/pre-roll-ad-decision-server-configuration.js";
export { preRollVastResponseSchema, type PreRollVastResponse } from "./models/pre-roll-vast-response.js";
export { prefetchConsumptionSchema, type PrefetchConsumption } from "./models/prefetch-consumption.js";
export { prefetchRetrievalSchema, type PrefetchRetrieval } from "./models/prefetch-retrieval.js";
export { prefetchScheduleSchema, type PrefetchSchedule } from "./models/prefetch-schedule.js";
export {
  prefetchScheduleRequestSchema,
  type PrefetchScheduleRequest,
} from "./models/prefetch-schedule-request.js";
export {
  prefetchScheduleRequestListPrefetchSchedulesSchema,
  type PrefetchScheduleRequestListPrefetchSchedules,
} from "./models/prefetch-schedule-request-list-prefetch-schedules.js";
export { PublishOptInEventType, publishOptInEventTypeSchema } from "./models/publish-opt-in-event-type.js";
export {
  PublishOptInEventTypeManifestServiceInteractionLog,
  publishOptInEventTypeManifestServiceInteractionLogSchema,
} from "./models/publish-opt-in-event-type-manifest-service-interaction-log.js";
export { putFunctionResponseSchema, type PutFunctionResponse } from "./models/put-function-response.js";
export {
  putPlaybackConfigurationResponseSchema,
  type PutPlaybackConfigurationResponse,
} from "./models/put-playback-configuration-response.js";
export { recurringConsumptionSchema, type RecurringConsumption } from "./models/recurring-consumption.js";
export {
  recurringPrefetchConfigurationSchema,
  type RecurringPrefetchConfiguration,
} from "./models/recurring-prefetch-configuration.js";
export { recurringRetrievalSchema, type RecurringRetrieval } from "./models/recurring-retrieval.js";
export { Region, regionSchema } from "./models/region.js";
export { RelativePosition, relativePositionSchema } from "./models/relative-position.js";
export { ReportingMode, reportingModeSchema } from "./models/reporting-mode.js";
export { requestOutputItemSchema, type RequestOutputItem } from "./models/request-output-item.js";
export { responseOutputItemSchema, type ResponseOutputItem } from "./models/response-output-item.js";
export { scheduleAdBreakSchema, type ScheduleAdBreak } from "./models/schedule-ad-break.js";
export { scheduleConfigurationSchema, type ScheduleConfiguration } from "./models/schedule-configuration.js";
export { scheduleEntrySchema, type ScheduleEntry } from "./models/schedule-entry.js";
export { ScheduleEntryType, scheduleEntryTypeSchema } from "./models/schedule-entry-type.js";
export { ScheduleType, scheduleTypeSchema } from "./models/schedule-type.js";
export {
  ScheduleTypePrefetchScheduleRequestListPrefetchSchedules,
  scheduleTypePrefetchScheduleRequestListPrefetchSchedulesSchema,
} from "./models/schedule-type-prefetch-schedule-request-list-prefetch-schedules.js";
export {
  ScheduleTypeVariantSrifna,
  scheduleTypeVariantSrifnaSchema,
} from "./models/schedule-type-variant-srifna.js";
export {
  secretsManagerAccessTokenConfigurationSchema,
  type SecretsManagerAccessTokenConfiguration,
} from "./models/secrets-manager-access-token-configuration.js";
export {
  segmentDeliveryConfigurationSchema,
  type SegmentDeliveryConfiguration,
} from "./models/segment-delivery-configuration.js";
export {
  segmentationDescriptorSchema,
  type SegmentationDescriptor,
} from "./models/segmentation-descriptor.js";
export {
  sequentialExecutorConfigurationSchema,
  type SequentialExecutorConfiguration,
} from "./models/sequential-executor-configuration.js";
export { slateSourceSchema, type SlateSource } from "./models/slate-source.js";
export { sourceLocationSchema, type SourceLocation } from "./models/source-location.js";
export {
  sourceLocationLiveSourceRequestSchema,
  type SourceLocationLiveSourceRequest,
} from "./models/source-location-live-source-request.js";
export {
  sourceLocationLiveSourceRequestUpdateLiveSourceSchema,
  type SourceLocationLiveSourceRequestUpdateLiveSource,
} from "./models/source-location-live-source-request-update-live-source.js";
export { sourceLocationRequestSchema, type SourceLocationRequest } from "./models/source-location-request.js";
export {
  sourceLocationRequestUpdateSourceLocationSchema,
  type SourceLocationRequestUpdateSourceLocation,
} from "./models/source-location-request-update-source-location.js";
export {
  sourceLocationVodSourceRequestSchema,
  type SourceLocationVodSourceRequest,
} from "./models/source-location-vod-source-request.js";
export {
  sourceLocationVodSourceRequestUpdateVodSourceSchema,
  type SourceLocationVodSourceRequestUpdateVodSource,
} from "./models/source-location-vod-source-request-update-vod-source.js";
export { spliceInsertMessageSchema, type SpliceInsertMessage } from "./models/splice-insert-message.js";
export {
  StreamingMediaFileConditioning,
  streamingMediaFileConditioningSchema,
} from "./models/streaming-media-file-conditioning.js";
export { tagsRequestSchema, type TagsRequest } from "./models/tags-request.js";
export { Tier, tierSchema } from "./models/tier.js";
export {
  timeShiftConfigurationSchema,
  type TimeShiftConfiguration,
} from "./models/time-shift-configuration.js";
export { timeSignalMessageSchema, type TimeSignalMessage } from "./models/time-signal-message.js";
export {
  trafficShapingRetrievalWindowSchema,
  type TrafficShapingRetrievalWindow,
} from "./models/traffic-shaping-retrieval-window.js";
export {
  trafficShapingTpsConfigurationSchema,
  type TrafficShapingTpsConfiguration,
} from "./models/traffic-shaping-tps-configuration.js";
export { TrafficShapingType, trafficShapingTypeSchema } from "./models/traffic-shaping-type.js";
export { transitionSchema, type Transition } from "./models/transition.js";
export { Type, typeSchema } from "./models/type.js";
export { updateChannelResponseSchema, type UpdateChannelResponse } from "./models/update-channel-response.js";
export {
  updateLiveSourceResponseSchema,
  type UpdateLiveSourceResponse,
} from "./models/update-live-source-response.js";
export { updateProgramResponseSchema, type UpdateProgramResponse } from "./models/update-program-response.js";
export {
  updateProgramScheduleConfigurationSchema,
  type UpdateProgramScheduleConfiguration,
} from "./models/update-program-schedule-configuration.js";
export {
  updateProgramTransitionSchema,
  type UpdateProgramTransition,
} from "./models/update-program-transition.js";
export {
  updateSourceLocationResponseSchema,
  type UpdateSourceLocationResponse,
} from "./models/update-source-location-response.js";
export {
  updateVodSourceResponseSchema,
  type UpdateVodSourceResponse,
} from "./models/update-vod-source-response.js";
export {
  vastRequestConfigurationSchema,
  type VastRequestConfiguration,
} from "./models/vast-request-configuration.js";
export { vastResponseSchema, type VastResponse } from "./models/vast-response.js";
export { vodSourceSchema, type VodSource } from "./models/vod-source.js";
export {
  yieldOptimizationConfigurationSchema,
  type YieldOptimizationConfiguration,
} from "./models/yield-optimization-configuration.js";

export {
  CoreError as AmazonMediatailorError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
