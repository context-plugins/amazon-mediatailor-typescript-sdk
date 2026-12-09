<!-- Generated file — do not edit; regenerated with the SDK. -->

# Alerts — operations

Accessor: `client.alerts` · Source: `src/resources/alerts.ts` · 1 operation · Request types: namespace `Alerts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediatailor`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listAlerts

- **Signature**: `listAlerts(request: Alerts.ListAlertsRequest, options?: RequestOptions): ApiPromise<ListAlertsResponse, ApiError>`
- **Wire**: `GET /alerts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAlertsResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Alerts.ListAlertsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `query` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAlertsResponse` | `listAlertsResponseSchema` | `src/models/list-alerts-response.ts` |

