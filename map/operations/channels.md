<!-- Generated file — do not edit; regenerated with the SDK. -->

# Channels — operations

Accessor: `client.channels` · Source: `src/resources/channels.ts` · 5 operations · Request types: namespace `Channels`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediatailor`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createChannel2

- **Signature**: `createChannel2(request: Channels.CreateChannel2Request, options?: RequestOptions): ApiPromise<CreateChannelResponse, ApiError>`
- **Wire**: `POST /channel/{ChannelName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateChannelResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Channels.CreateChannel2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelName` | `path` | `ChannelName` | `string` | yes |
| `body` | `body` | — | `ChannelRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ChannelRequest` | `channelRequestSchema` | `src/models/channel-request.ts` |
| `CreateChannelResponse` | `createChannelResponseSchema` | `src/models/create-channel-response.ts` |

### deleteChannel2

- **Signature**: `deleteChannel2(request: Channels.DeleteChannel2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `DELETE /channel/{ChannelName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Channels.DeleteChannel2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelName` | `path` | `ChannelName` | `string` | yes |

### describeChannel2

- **Signature**: `describeChannel2(request: Channels.DescribeChannel2Request, options?: RequestOptions): ApiPromise<DescribeChannelResponse, ApiError>`
- **Wire**: `GET /channel/{ChannelName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeChannelResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Channels.DescribeChannel2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelName` | `path` | `ChannelName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeChannelResponse` | `describeChannelResponseSchema` | `src/models/describe-channel-response.ts` |

### listChannels

- **Signature**: `listChannels(request?: Channels.ListChannelsRequest, options?: RequestOptions): ApiPromise<ListChannelsResponse, ApiError>`
- **Wire**: `GET /channels`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListChannelsResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Channels.ListChannelsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListChannelsResponse` | `listChannelsResponseSchema` | `src/models/list-channels-response.ts` |

### updateChannel2

- **Signature**: `updateChannel2(request: Channels.UpdateChannel2Request, options?: RequestOptions): ApiPromise<UpdateChannelResponse, ApiError>`
- **Wire**: `PUT /channel/{ChannelName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateChannelResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Channels.UpdateChannel2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelName` | `path` | `ChannelName` | `string` | yes |
| `body` | `body` | — | `ChannelRequestUpdateChannel` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ChannelRequestUpdateChannel` | `channelRequestUpdateChannelSchema` | `src/models/channel-request-update-channel.ts` |
| `UpdateChannelResponse` | `updateChannelResponseSchema` | `src/models/update-channel-response.ts` |

