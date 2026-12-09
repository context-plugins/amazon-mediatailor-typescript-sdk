<!-- Generated file — do not edit; regenerated with the SDK. -->

# SourceLocationApi — operations

Accessor: `client.sourceLocationApi` · Source: `src/resources/source-location-api.ts` · 15 operations · Request types: namespace `SourceLocationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediatailor`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLiveSource

- **Signature**: `createLiveSource(request: SourceLocationApi.CreateLiveSourceRequest, options?: RequestOptions): ApiPromise<CreateLiveSourceResponse, ApiError>`
- **Wire**: `POST /sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateLiveSourceResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SourceLocationApi.CreateLiveSourceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `liveSourceName` | `path` | `LiveSourceName` | `string` | yes |
| `sourceLocationName` | `path` | `SourceLocationName` | `string` | yes |
| `body` | `body` | — | `SourceLocationLiveSourceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SourceLocationLiveSourceRequest` | `sourceLocationLiveSourceRequestSchema` | `src/models/source-location-live-source-request.ts` |
| `CreateLiveSourceResponse` | `createLiveSourceResponseSchema` | `src/models/create-live-source-response.ts` |

### createSourceLocation

- **Signature**: `createSourceLocation(request: SourceLocationApi.CreateSourceLocationRequest, options?: RequestOptions): ApiPromise<CreateSourceLocationResponse, ApiError>`
- **Wire**: `POST /sourceLocation/{SourceLocationName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSourceLocationResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SourceLocationApi.CreateSourceLocationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sourceLocationName` | `path` | `SourceLocationName` | `string` | yes |
| `body` | `body` | — | `SourceLocationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SourceLocationRequest` | `sourceLocationRequestSchema` | `src/models/source-location-request.ts` |
| `CreateSourceLocationResponse` | `createSourceLocationResponseSchema` | `src/models/create-source-location-response.ts` |

### createVodSource

- **Signature**: `createVodSource(request: SourceLocationApi.CreateVodSourceRequest, options?: RequestOptions): ApiPromise<CreateVodSourceResponse, ApiError>`
- **Wire**: `POST /sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateVodSourceResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SourceLocationApi.CreateVodSourceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sourceLocationName` | `path` | `SourceLocationName` | `string` | yes |
| `vodSourceName` | `path` | `VodSourceName` | `string` | yes |
| `body` | `body` | — | `SourceLocationVodSourceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SourceLocationVodSourceRequest` | `sourceLocationVodSourceRequestSchema` | `src/models/source-location-vod-source-request.ts` |
| `CreateVodSourceResponse` | `createVodSourceResponseSchema` | `src/models/create-vod-source-response.ts` |

### deleteLiveSource

- **Signature**: `deleteLiveSource(request: SourceLocationApi.DeleteLiveSourceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `DELETE /sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SourceLocationApi.DeleteLiveSourceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `liveSourceName` | `path` | `LiveSourceName` | `string` | yes |
| `sourceLocationName` | `path` | `SourceLocationName` | `string` | yes |

### deleteSourceLocation

- **Signature**: `deleteSourceLocation(request: SourceLocationApi.DeleteSourceLocationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `DELETE /sourceLocation/{SourceLocationName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SourceLocationApi.DeleteSourceLocationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sourceLocationName` | `path` | `SourceLocationName` | `string` | yes |

### deleteVodSource

- **Signature**: `deleteVodSource(request: SourceLocationApi.DeleteVodSourceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `DELETE /sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SourceLocationApi.DeleteVodSourceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sourceLocationName` | `path` | `SourceLocationName` | `string` | yes |
| `vodSourceName` | `path` | `VodSourceName` | `string` | yes |

### describeLiveSource

- **Signature**: `describeLiveSource(request: SourceLocationApi.DescribeLiveSourceRequest, options?: RequestOptions): ApiPromise<DescribeLiveSourceResponse, ApiError>`
- **Wire**: `GET /sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeLiveSourceResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SourceLocationApi.DescribeLiveSourceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `liveSourceName` | `path` | `LiveSourceName` | `string` | yes |
| `sourceLocationName` | `path` | `SourceLocationName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeLiveSourceResponse` | `describeLiveSourceResponseSchema` | `src/models/describe-live-source-response.ts` |

### describeSourceLocation

- **Signature**: `describeSourceLocation(request: SourceLocationApi.DescribeSourceLocationRequest, options?: RequestOptions): ApiPromise<DescribeSourceLocationResponse, ApiError>`
- **Wire**: `GET /sourceLocation/{SourceLocationName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeSourceLocationResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SourceLocationApi.DescribeSourceLocationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sourceLocationName` | `path` | `SourceLocationName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeSourceLocationResponse` | `describeSourceLocationResponseSchema` | `src/models/describe-source-location-response.ts` |

### describeVodSource

- **Signature**: `describeVodSource(request: SourceLocationApi.DescribeVodSourceRequest, options?: RequestOptions): ApiPromise<DescribeVodSourceResponse, ApiError>`
- **Wire**: `GET /sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeVodSourceResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SourceLocationApi.DescribeVodSourceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sourceLocationName` | `path` | `SourceLocationName` | `string` | yes |
| `vodSourceName` | `path` | `VodSourceName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeVodSourceResponse` | `describeVodSourceResponseSchema` | `src/models/describe-vod-source-response.ts` |

### listLiveSources

- **Signature**: `listLiveSources(request: SourceLocationApi.ListLiveSourcesRequest, options?: RequestOptions): ApiPromise<ListLiveSourcesResponse, ApiError>`
- **Wire**: `GET /sourceLocation/{SourceLocationName}/liveSources`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListLiveSourcesResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SourceLocationApi.ListLiveSourcesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sourceLocationName` | `path` | `SourceLocationName` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListLiveSourcesResponse` | `listLiveSourcesResponseSchema` | `src/models/list-live-sources-response.ts` |

### listSourceLocations

- **Signature**: `listSourceLocations(request?: SourceLocationApi.ListSourceLocationsRequest, options?: RequestOptions): ApiPromise<ListSourceLocationsResponse, ApiError>`
- **Wire**: `GET /sourceLocations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSourceLocationsResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SourceLocationApi.ListSourceLocationsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSourceLocationsResponse` | `listSourceLocationsResponseSchema` | `src/models/list-source-locations-response.ts` |

### listVodSources

- **Signature**: `listVodSources(request: SourceLocationApi.ListVodSourcesRequest, options?: RequestOptions): ApiPromise<ListVodSourcesResponse, ApiError>`
- **Wire**: `GET /sourceLocation/{SourceLocationName}/vodSources`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListVodSourcesResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SourceLocationApi.ListVodSourcesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sourceLocationName` | `path` | `SourceLocationName` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListVodSourcesResponse` | `listVodSourcesResponseSchema` | `src/models/list-vod-sources-response.ts` |

### updateLiveSource

- **Signature**: `updateLiveSource(request: SourceLocationApi.UpdateLiveSourceRequest, options?: RequestOptions): ApiPromise<UpdateLiveSourceResponse, ApiError>`
- **Wire**: `PUT /sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateLiveSourceResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SourceLocationApi.UpdateLiveSourceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `liveSourceName` | `path` | `LiveSourceName` | `string` | yes |
| `sourceLocationName` | `path` | `SourceLocationName` | `string` | yes |
| `body` | `body` | — | `SourceLocationLiveSourceRequestUpdateLiveSource` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SourceLocationLiveSourceRequestUpdateLiveSource` | `sourceLocationLiveSourceRequestUpdateLiveSourceSchema` | `src/models/source-location-live-source-request-update-live-source.ts` |
| `UpdateLiveSourceResponse` | `updateLiveSourceResponseSchema` | `src/models/update-live-source-response.ts` |

### updateSourceLocation

- **Signature**: `updateSourceLocation(request: SourceLocationApi.UpdateSourceLocationRequest, options?: RequestOptions): ApiPromise<UpdateSourceLocationResponse, ApiError>`
- **Wire**: `PUT /sourceLocation/{SourceLocationName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSourceLocationResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SourceLocationApi.UpdateSourceLocationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sourceLocationName` | `path` | `SourceLocationName` | `string` | yes |
| `body` | `body` | — | `SourceLocationRequestUpdateSourceLocation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SourceLocationRequestUpdateSourceLocation` | `sourceLocationRequestUpdateSourceLocationSchema` | `src/models/source-location-request-update-source-location.ts` |
| `UpdateSourceLocationResponse` | `updateSourceLocationResponseSchema` | `src/models/update-source-location-response.ts` |

### updateVodSource

- **Signature**: `updateVodSource(request: SourceLocationApi.UpdateVodSourceRequest, options?: RequestOptions): ApiPromise<UpdateVodSourceResponse, ApiError>`
- **Wire**: `PUT /sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateVodSourceResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SourceLocationApi.UpdateVodSourceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sourceLocationName` | `path` | `SourceLocationName` | `string` | yes |
| `vodSourceName` | `path` | `VodSourceName` | `string` | yes |
| `body` | `body` | — | `SourceLocationVodSourceRequestUpdateVodSource` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SourceLocationVodSourceRequestUpdateVodSource` | `sourceLocationVodSourceRequestUpdateVodSourceSchema` | `src/models/source-location-vod-source-request-update-vod-source.ts` |
| `UpdateVodSourceResponse` | `updateVodSourceResponseSchema` | `src/models/update-vod-source-response.ts` |

