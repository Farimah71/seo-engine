import { describe, expect, it } from "vitest";
import { buildArticleSchema } from "../../src/schema/builders/article";
import { articleDto } from "../fixtures/article-dto";

describe("buildArticleSchema()", () => {
  it("generates an Article schema with all available fields", () => {
    const schema = buildArticleSchema(articleDto);

    expect(schema).toEqual({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Article title",
      description: "Article description",
      url: "https://example.com/article",
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://example.com/article",
      },
      image: "https://example.com/article.png",
      author: {
        "@type": "Person",
        name: "John Doe",
      },
      publisher: {
        "@type": "Organization",
        name: "My App",
      },
      datePublished: "2026-01-01",
      dateModified: "2026-01-02",
    });
  });

  it("omits optional fields when they are not provided", () => {
    const schema = buildArticleSchema({
      title: "Article title",
    });

    expect(schema).toEqual({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Article title",
    });
  });
});
