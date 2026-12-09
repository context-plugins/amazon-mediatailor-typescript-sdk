<!-- Generated file — do not edit; regenerated with the SDK. -->

# PlaybackConfigurations — operations

Accessor: `client.playbackConfigurations` · Source: `src/resources/playback-configurations.ts` · 1 operation · Request types: namespace `PlaybackConfigurations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediatailor`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listPlaybackConfigurations2

- **Signature**: `listPlaybackConfigurations2(request?: PlaybackConfigurations.ListPlaybackConfigurations2Request, options?: RequestOptions): ApiPromise<ListPlaybackConfigurationsResponse, ApiError>`
- **Wire**: `GET /playbackConfigurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPlaybackConfigurationsResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `PlaybackConfigurations.ListPlaybackConfigurations2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPlaybackConfigurationsResponse` | `listPlaybackConfigurationsResponseSchema` | `src/models/list-playback-configurations-response.ts` |

