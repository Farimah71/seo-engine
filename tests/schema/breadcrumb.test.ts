import { describe, expect, it } from "vitest";
import { buildBreadcrumbListSchema } from "../../src/schema/builders/breadcrumb";
import { breadcrumbDto } from "../fixtures/breadcrumb-dto";

describe("buildBreadcrumbListSchema()", () => {
  it("generates a BreadcrumbList schema with multiple items", () => {
    const schema = buildBreadcrumbListSchema(breadcrumbDto);

    expect(schema).toEqual({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://example.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: "https://example.com/blog",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Article",
          item: "https://example.com/blog/article",
        },
      ],
    });
  });

  it("omits item when breadcrumb url is not provided", () => {
    const schema = buildBreadcrumbListSchema({
      title: "Article",
      breadcrumbs: [
        {
          name: "Home",
        },
      ],
    });

    expect(schema.itemListElement).toEqual([
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
      },
    ]);
  });

  it("generates an empty itemListElement when breadcrumbs are not provided", () => {
    const schema = buildBreadcrumbListSchema({
      title: "Article",
    });

    expect(schema.itemListElement).toEqual([]);
  });
});
