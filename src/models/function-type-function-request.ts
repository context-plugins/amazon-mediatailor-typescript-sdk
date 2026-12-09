import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the function, which determines what the function can do at runtime. Valid values:
 * CUSTOM_OUTPUT – Evaluates expressions and produces output bindings with no external calls.
 * HTTP_REQUEST – Makes an HTTP call to an external service and evaluates output expressions that
 * can reference the response. AWS_SERVICE_REQUEST – Makes an authenticated request to a supported
 * AWS service API and evaluates output expressions that can reference the response. VAST_REQUEST –
 * Calls a VAST endpoint, parses the response as VAST, and makes the parsed ads available to output
 * expressions. SEQUENTIAL_EXECUT
 */
export const FunctionTypeFunctionRequest = {
  HttpRequest: "HTTP_REQUEST",
  AwsServiceRequest: "AWS_SERVICE_REQUEST",
  CustomOutput: "CUSTOM_OUTPUT",
  ConcurrentExecutor: "CONCURRENT_EXECUTOR",
  SequentialExecutor: "SEQUENTIAL_EXECUTOR",
  VastRequest: "VAST_REQUEST",
} as const;
export type FunctionTypeFunctionRequest =
  | (typeof FunctionTypeFunctionRequest)[keyof typeof FunctionTypeFunctionRequest]
  | (string & {});

export const functionTypeFunctionRequestSchema: EnumSchema<FunctionTypeFunctionRequest> =
  s.enumOf<FunctionTypeFunctionRequest>(FunctionTypeFunctionRequest);
