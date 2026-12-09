<!-- Generated file — do not edit; regenerated with the SDK. -->

# SourceLocations — operations

Accessor: `client.sourceLocations` · Source: `src/resources/source-locations.ts` · 1 operation · Request types: namespace `SourceLocations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediatailor`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listSourceLocations2

- **Signature**: `listSourceLocations2(request?: SourceLocations.ListSourceLocations2Request, options?: RequestOptions): ApiPromise<ListSourceLocationsResponse, ApiError>`
- **Wire**: `GET /sourceLocations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSourceLocationsResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SourceLocations.ListSourceLocations2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSourceLocationsResponse` | `listSourceLocationsResponseSchema` | `src/models/list-source-locations-response.ts` |

