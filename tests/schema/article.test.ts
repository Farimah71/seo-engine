import { describe, expect, it } from "vitest";
import { buildArticleSchema } from "../../src/schema/builders/article";
import { validDto } from "../fixtures/seo-dto";

describe("buildArticleSchema()", () => {
  it("generates an Article schema", () => {
    const schema = buildArticleSchema(validDto);

    expect(schema).toEqual({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Home",
      description: "Welcome to my website.",
      url: "https://example.com",
      image: "https://example.com/image.png",
    });
  });

  it("includes an undefined image when one is not provided", () => {
    const schema = buildArticleSchema({
      ...validDto,
      image: undefined,
    });

    expect(schema.image).toBeUndefined();
  });
});
