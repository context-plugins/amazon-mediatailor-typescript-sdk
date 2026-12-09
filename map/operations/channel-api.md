<!-- Generated file — do not edit; regenerated with the SDK. -->

# ChannelApi — operations

Accessor: `client.channelApi` · Source: `src/resources/channel-api.ts` · 14 operations · Request types: namespace `ChannelApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediatailor`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createChannel

- **Signature**: `createChannel(request: ChannelApi.CreateChannelRequest, options?: RequestOptions): ApiPromise<CreateChannelResponse, ApiError>`
- **Wire**: `POST /channel/{ChannelName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateChannelResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ChannelApi.CreateChannelRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelName` | `path` | `ChannelName` | `string` | yes |
| `body` | `body` | — | `ChannelRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ChannelRequest` | `channelRequestSchema` | `src/models/channel-request.ts` |
| `CreateChannelResponse` | `createChannelResponseSchema` | `src/models/create-channel-response.ts` |

### createProgram

- **Signature**: `createProgram(request: ChannelApi.CreateProgramRequest, options?: RequestOptions): ApiPromise<CreateProgramResponse, ApiError>`
- **Wire**: `POST /channel/{ChannelName}/program/{ProgramName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateProgramResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ChannelApi.CreateProgramRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelName` | `path` | `ChannelName` | `string` | yes |
| `programName` | `path` | `ProgramName` | `string` | yes |
| `body` | `body` | — | `ChannelProgramRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ChannelProgramRequest` | `channelProgramRequestSchema` | `src/models/channel-program-request.ts` |
| `CreateProgramResponse` | `createProgramResponseSchema` | `src/models/create-program-response.ts` |

### deleteChannel

- **Signature**: `deleteChannel(request: ChannelApi.DeleteChannelRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `DELETE /channel/{ChannelName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ChannelApi.DeleteChannelRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelName` | `path` | `ChannelName` | `string` | yes |

### deleteChannelPolicy

- **Signature**: `deleteChannelPolicy(request: ChannelApi.DeleteChannelPolicyRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `DELETE /channel/{ChannelName}/policy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ChannelApi.DeleteChannelPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelName` | `path` | `ChannelName` | `string` | yes |

### deleteProgram

- **Signature**: `deleteProgram(request: ChannelApi.DeleteProgramRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `DELETE /channel/{ChannelName}/program/{ProgramName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ChannelApi.DeleteProgramRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelName` | `path` | `ChannelName` | `string` | yes |
| `programName` | `path` | `ProgramName` | `string` | yes |

### describeChannel

- **Signature**: `describeChannel(request: ChannelApi.DescribeChannelRequest, options?: RequestOptions): ApiPromise<DescribeChannelResponse, ApiError>`
- **Wire**: `GET /channel/{ChannelName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeChannelResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ChannelApi.DescribeChannelRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelName` | `path` | `ChannelName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeChannelResponse` | `describeChannelResponseSchema` | `src/models/describe-channel-response.ts` |

### describeProgram

- **Signature**: `describeProgram(request: ChannelApi.DescribeProgramRequest, options?: RequestOptions): ApiPromise<DescribeProgramResponse, ApiError>`
- **Wire**: `GET /channel/{ChannelName}/program/{ProgramName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeProgramResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ChannelApi.DescribeProgramRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelName` | `path` | `ChannelName` | `string` | yes |
| `programName` | `path` | `ProgramName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeProgramResponse` | `describeProgramResponseSchema` | `src/models/describe-program-response.ts` |

### getChannelPolicy

- **Signature**: `getChannelPolicy(request: ChannelApi.GetChannelPolicyRequest, options?: RequestOptions): ApiPromise<GetChannelPolicyResponse, ApiError>`
- **Wire**: `GET /channel/{ChannelName}/policy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetChannelPolicyResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ChannelApi.GetChannelPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelName` | `path` | `ChannelName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetChannelPolicyResponse` | `getChannelPolicyResponseSchema` | `src/models/get-channel-policy-response.ts` |

### getChannelSchedule

- **Signature**: `getChannelSchedule(request: ChannelApi.GetChannelScheduleRequest, options?: RequestOptions): ApiPromise<GetChannelScheduleResponse, ApiError>`
- **Wire**: `GET /channel/{ChannelName}/schedule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetChannelScheduleResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ChannelApi.GetChannelScheduleRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelName` | `path` | `ChannelName` | `string` | yes |
| `durationMinutes` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |
| `audience` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetChannelScheduleResponse` | `getChannelScheduleResponseSchema` | `src/models/get-channel-schedule-response.ts` |

### putChannelPolicy

- **Signature**: `putChannelPolicy(request: ChannelApi.PutChannelPolicyRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `PUT /channel/{ChannelName}/policy`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ChannelApi.PutChannelPolicyRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelName` | `path` | `ChannelName` | `string` | yes |
| `body` | `body` | — | `ChannelPolicyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ChannelPolicyRequest` | `channelPolicyRequestSchema` | `src/models/channel-policy-request.ts` |

### startChannel

- **Signature**: `startChannel(request: ChannelApi.StartChannelRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `PUT /channel/{ChannelName}/start`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ChannelApi.StartChannelRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelName` | `path` | `ChannelName` | `string` | yes |

### stopChannel

- **Signature**: `stopChannel(request: ChannelApi.StopChannelRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `PUT /channel/{ChannelName}/stop`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ChannelApi.StopChannelRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelName` | `path` | `ChannelName` | `string` | yes |

### updateChannel

- **Signature**: `updateChannel(request: ChannelApi.UpdateChannelRequest, options?: RequestOptions): ApiPromise<UpdateChannelResponse, ApiError>`
- **Wire**: `PUT /channel/{ChannelName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateChannelResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ChannelApi.UpdateChannelRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelName` | `path` | `ChannelName` | `string` | yes |
| `body` | `body` | — | `ChannelRequestUpdateChannel` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ChannelRequestUpdateChannel` | `channelRequestUpdateChannelSchema` | `src/models/channel-request-update-channel.ts` |
| `UpdateChannelResponse` | `updateChannelResponseSchema` | `src/models/update-channel-response.ts` |

### updateProgram

- **Signature**: `updateProgram(request: ChannelApi.UpdateProgramRequest, options?: RequestOptions): ApiPromise<UpdateProgramResponse, ApiError>`
- **Wire**: `PUT /channel/{ChannelName}/program/{ProgramName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateProgramResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ChannelApi.UpdateProgramRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelName` | `path` | `ChannelName` | `string` | yes |
| `programName` | `path` | `ProgramName` | `string` | yes |
| `body` | `body` | — | `ChannelProgramRequestUpdateProgram` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ChannelProgramRequestUpdateProgram` | `channelProgramRequestUpdateProgramSchema` | `src/models/channel-program-request-update-program.ts` |
| `UpdateProgramResponse` | `updateProgramResponseSchema` | `src/models/update-program-response.ts` |

