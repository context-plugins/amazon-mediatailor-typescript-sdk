import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categorySchema, type Category } from "./category.js";

export type Alert = {
  /** The code for the alert. For example, NOT_PROCESSED. */
  alertCode: string;
  /** If an alert is generated for a resource, an explanation of the reason for the alert. */
  alertMessage: string;
  /** The timestamp when the alert was last modified. */
  lastModifiedTime: Date;
  /** The Amazon Resource Names (ARNs) related to this alert. */
  relatedResourceArns: string[];
  /** The Amazon Resource Name (ARN) of the resource. */
  resourceArn: string;
  /** The category that MediaTailor assigns to the alert. */
  category?: Category;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const alertSchema: Schema<Alert> = s.object<Alert>(
  {
    alertCode: s.string(),
    alertMessage: s.string(),
    lastModifiedTime: s.dateTime(),
    relatedResourceArns: s.array(s.string()),
    resourceArn: s.string(),
    category: s.optional(s.lazy(() => categorySchema)),
    _keysMap: {
      alertCode: "AlertCode",
      alertMessage: "AlertMessage",
      lastModifiedTime: "LastModifiedTime",
      relatedResourceArns: "RelatedResourceArns",
      resourceArn: "ResourceArn",
      category: "Category",
    },
  },
  { additionalProperties: s.json() },
);
