<!-- Generated file — do not edit; regenerated with the SDK. -->

# PrefetchScheduleApi — operations

Accessor: `client.prefetchScheduleApi` · Source: `src/resources/prefetch-schedule-api.ts` · 4 operations · Request types: namespace `PrefetchScheduleApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediatailor`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPrefetchSchedule

- **Signature**: `createPrefetchSchedule(request: PrefetchScheduleApi.CreatePrefetchScheduleRequest, options?: RequestOptions): ApiPromise<CreatePrefetchScheduleResponse, ApiError>`
- **Wire**: `POST /prefetchSchedule/{PlaybackConfigurationName}/{Name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePrefetchScheduleResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `PrefetchScheduleApi.CreatePrefetchScheduleRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `playbackConfigurationName` | `path` | `PlaybackConfigurationName` | `string` | yes |
| `body` | `body` | — | `PrefetchScheduleRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PrefetchScheduleRequest` | `prefetchScheduleRequestSchema` | `src/models/prefetch-schedule-request.ts` |
| `CreatePrefetchScheduleResponse` | `createPrefetchScheduleResponseSchema` | `src/models/create-prefetch-schedule-response.ts` |

### deletePrefetchSchedule

- **Signature**: `deletePrefetchSchedule(request: PrefetchScheduleApi.DeletePrefetchScheduleRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `DELETE /prefetchSchedule/{PlaybackConfigurationName}/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `PrefetchScheduleApi.DeletePrefetchScheduleRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `playbackConfigurationName` | `path` | `PlaybackConfigurationName` | `string` | yes |

### getPrefetchSchedule

- **Signature**: `getPrefetchSchedule(request: PrefetchScheduleApi.GetPrefetchScheduleRequest, options?: RequestOptions): ApiPromise<GetPrefetchScheduleResponse, ApiError>`
- **Wire**: `GET /prefetchSchedule/{PlaybackConfigurationName}/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPrefetchScheduleResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `PrefetchScheduleApi.GetPrefetchScheduleRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `playbackConfigurationName` | `path` | `PlaybackConfigurationName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPrefetchScheduleResponse` | `getPrefetchScheduleResponseSchema` | `src/models/get-prefetch-schedule-response.ts` |

### listPrefetchSchedules

- **Signature**: `listPrefetchSchedules(request: PrefetchScheduleApi.ListPrefetchSchedulesRequest, options?: RequestOptions): ApiPromise<ListPrefetchSchedulesResponse, ApiError>`
- **Wire**: `POST /prefetchSchedule/{PlaybackConfigurationName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListPrefetchSchedulesResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `PrefetchScheduleApi.ListPrefetchSchedulesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `playbackConfigurationName` | `path` | `PlaybackConfigurationName` | `string` | yes |
| `body` | `body` | — | `PrefetchScheduleRequestListPrefetchSchedules` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PrefetchScheduleRequestListPrefetchSchedules` | `prefetchScheduleRequestListPrefetchSchedulesSchema` | `src/models/prefetch-schedule-request-list-prefetch-schedules.ts` |
| `ListPrefetchSchedulesResponse` | `listPrefetchSchedulesResponseSchema` | `src/models/list-prefetch-schedules-response.ts` |

