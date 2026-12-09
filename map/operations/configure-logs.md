<!-- Generated file — do not edit; regenerated with the SDK. -->

# ConfigureLogs — operations

Accessor: `client.configureLogs` · Source: `src/resources/configure-logs.ts` · 2 operations · Request types: namespace `ConfigureLogs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediatailor`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### configureLogsForChannel

- **Signature**: `configureLogsForChannel(request?: ConfigureLogs.ConfigureLogsForChannelRequest, options?: RequestOptions): ApiPromise<ConfigureLogsForChannelResponse, ApiError>`
- **Wire**: `PUT /configureLogs/channel`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConfigureLogsForChannelResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ConfigureLogs.ConfigureLogsForChannelRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ConfigureLogsChannelRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfigureLogsChannelRequest` | `configureLogsChannelRequestSchema` | `src/models/configure-logs-channel-request.ts` |
| `ConfigureLogsForChannelResponse` | `configureLogsForChannelResponseSchema` | `src/models/configure-logs-for-channel-response.ts` |

### configureLogsForPlaybackConfiguration

- **Signature**: `configureLogsForPlaybackConfiguration(request?: ConfigureLogs.ConfigureLogsForPlaybackConfigurationRequest, options?: RequestOptions): ApiPromise<ConfigureLogsForPlaybackConfigurationResponse, ApiError>`
- **Wire**: `PUT /configureLogs/playbackConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConfigureLogsForPlaybackConfigurationResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ConfigureLogs.ConfigureLogsForPlaybackConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ConfigureLogsPlaybackConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfigureLogsPlaybackConfigurationRequest` | `configureLogsPlaybackConfigurationRequestSchema` | `src/models/configure-logs-playback-configuration-request.ts` |
| `ConfigureLogsForPlaybackConfigurationResponse` | `configureLogsForPlaybackConfigurationResponseSchema` | `src/models/configure-logs-for-playback-configuration-response.ts` |

