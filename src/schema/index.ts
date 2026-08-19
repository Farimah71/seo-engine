import { buildWebPageSchema } from "./builders/webpage.js";
import { buildArticleSchema } from "./builders/article.js";
import { buildOrganizationSchema } from "./builders/organization.js";
import { buildBreadcrumbListSchema } from "./builders/breadcrumb.js";
import { buildFaqPageSchema } from "./builders/faqpage.js";
import { buildProductSchema } from "./builders/product.js";
import { buildHowToSchema } from "./builders/howto.js";

export { SchemaTypes, type SchemaType, type SchemaBuilder } from "./types.js";

export const schemaRegistry = {
  WebPage: buildWebPageSchema,
  Article: buildArticleSchema,
  Organization: buildOrganizationSchema,
  BreadcrumbList: buildBreadcrumbListSchema,
  FAQPage: buildFaqPageSchema,
  Product: buildProductSchema,
  HowTo: buildHowToSchema,
};
