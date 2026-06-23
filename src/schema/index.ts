import { buildWebPageSchema } from "./builders/webpage.js";
import { buildArticleSchema } from "./builders/article.js";
import { buildOrganizationSchema } from "./builders/organization.js";

export const schemaRegistry = {
  WebPage: buildWebPageSchema,
  Article: buildArticleSchema,
  Organization: buildOrganizationSchema,
};
