import type { SeoDTO } from "../../src/types.js";

export const breadcrumbDto: SeoDTO = {
  title: "Article",
  breadcrumbs: [
    {
      name: "Home",
      url: "https://example.com",
    },
    {
      name: "Blog",
      url: "https://example.com/blog",
    },
    {
      name: "Article",
      url: "https://example.com/blog/article",
    },
  ],
};
