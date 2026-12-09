<!-- Generated file — do not edit; regenerated with the SDK. -->

# FunctionApi — operations

Accessor: `client.functionApi` · Source: `src/resources/function-api.ts` · 4 operations · Request types: namespace `FunctionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediatailor`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteFunction

- **Signature**: `deleteFunction(request: FunctionApi.DeleteFunctionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `DELETE /function/{FunctionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `FunctionApi.DeleteFunctionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `functionId` | `path` | `FunctionId` | `string` | yes |

### getFunction

- **Signature**: `getFunction(request: FunctionApi.GetFunctionRequest, options?: RequestOptions): ApiPromise<GetFunctionResponse, ApiError>`
- **Wire**: `GET /function/{FunctionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetFunctionResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `FunctionApi.GetFunctionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `functionId` | `path` | `FunctionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetFunctionResponse` | `getFunctionResponseSchema` | `src/models/get-function-response.ts` |

### listFunctions

- **Signature**: `listFunctions(request?: FunctionApi.ListFunctionsRequest, options?: RequestOptions): ApiPromise<ListFunctionsResponse, ApiError>`
- **Wire**: `GET /functions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListFunctionsResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `FunctionApi.ListFunctionsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListFunctionsResponse` | `listFunctionsResponseSchema` | `src/models/list-functions-response.ts` |

### putFunction

- **Signature**: `putFunction(request: FunctionApi.PutFunctionRequest, options?: RequestOptions): ApiPromise<PutFunctionResponse, ApiError>`
- **Wire**: `PUT /function/{FunctionId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutFunctionResponse`
- **Error**: `AmazonMediatailorError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `FunctionApi.PutFunctionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `functionId` | `path` | `FunctionId` | `string` | yes |
| `body` | `body` | — | `FunctionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FunctionRequest` | `functionRequestSchema` | `src/models/function-request.ts` |
| `PutFunctionResponse` | `putFunctionResponseSchema` | `src/models/put-function-response.ts` |

