import type { SeoDTO } from "../types.js";

export type SchemaType = "WebPage" | "Article" | "Organization";

export type SchemaBuilder = (dto: SeoDTO) => Record<string, unknown>;
