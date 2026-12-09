import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the function. */
export const FunctionType = {
  HttpRequest: "HTTP_REQUEST",
  AwsServiceRequest: "AWS_SERVICE_REQUEST",
  CustomOutput: "CUSTOM_OUTPUT",
  ConcurrentExecutor: "CONCURRENT_EXECUTOR",
  SequentialExecutor: "SEQUENTIAL_EXECUTOR",
  VastRequest: "VAST_REQUEST",
} as const;
export type FunctionType = (typeof FunctionType)[keyof typeof FunctionType] | (string & {});

export const functionTypeSchema: EnumSchema<FunctionType> = s.enumOf<FunctionType>(FunctionType);
