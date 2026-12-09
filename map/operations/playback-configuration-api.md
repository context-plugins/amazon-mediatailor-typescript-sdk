<!-- Generated file — do not edit; regenerated with the SDK. -->

# PlaybackConfigurationApi — operations

Accessor: `client.playbackConfigurationApi` · Source: `src/resources/playback-configuration-api.ts` · 4 operations · Request types: namespace `PlaybackConfigurationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediatailor`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deletePlaybackConfiguration

- **Signature**: `deletePlaybackConfiguration(request: PlaybackConfigurationApi.DeletePlaybackConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `DELETE /playbackConfiguration/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `PlaybackConfigurationApi.DeletePlaybackConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

### getPlaybackConfiguration

- **Signature**: `getPlaybackConfiguration(request: PlaybackConfigurationApi.GetPlaybackConfigurationRequest, options?: RequestOptions): ApiPromise<GetPlaybackConfigurationResponse, ApiError>`
- **Wire**: `GET /playbackConfiguration/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPlaybackConfigurationResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `PlaybackConfigurationApi.GetPlaybackConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPlaybackConfigurationResponse` | `getPlaybackConfigurationResponseSchema` | `src/models/get-playback-configuration-response.ts` |

### listPlaybackConfigurations

- **Signature**: `listPlaybackConfigurations(request?: PlaybackConfigurationApi.ListPlaybackConfigurationsRequest, options?: RequestOptions): ApiPromise<ListPlaybackConfigurationsResponse, ApiError>`
- **Wire**: `GET /playbackConfigurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPlaybackConfigurationsResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `PlaybackConfigurationApi.ListPlaybackConfigurationsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPlaybackConfigurationsResponse` | `listPlaybackConfigurationsResponseSchema` | `src/models/list-playback-configurations-response.ts` |

### putPlaybackConfiguration

- **Signature**: `putPlaybackConfiguration(request?: PlaybackConfigurationApi.PutPlaybackConfigurationRequest, options?: RequestOptions): ApiPromise<PutPlaybackConfigurationResponse, ApiError>`
- **Wire**: `PUT /playbackConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutPlaybackConfigurationResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `PlaybackConfigurationApi.PutPlaybackConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PlaybackConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PlaybackConfigurationRequest` | `playbackConfigurationRequestSchema` | `src/models/playback-configuration-request.ts` |
| `PutPlaybackConfigurationResponse` | `putPlaybackConfigurationResponseSchema` | `src/models/put-playback-configuration-response.ts` |

