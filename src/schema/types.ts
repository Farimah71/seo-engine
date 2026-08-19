import type { SeoDTO } from "../types.js";

export const SchemaTypes = {
  WebPage: "WebPage",
  Article: "Article",
  Organization: "Organization",
  BreadcrumbList: "BreadcrumbList",
  FAQPage: "FAQPage",
  Product: "Product",
  HowTo: "HowTo",
} as const;

export type SchemaType = (typeof SchemaTypes)[keyof typeof SchemaTypes];

export type SchemaBuilder = (dto: SeoDTO) => Record<string, unknown>;
