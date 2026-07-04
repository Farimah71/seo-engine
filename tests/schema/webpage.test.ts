import { describe, expect, it } from "vitest";
import { buildWebPageSchema } from "../../src/schema/builders/webpage";
import { validDto } from "../fixtures/seo-dto";

describe("buildWebPageSchema()", () => {
  it("generates a WebPage schema", () => {
    const schema = buildWebPageSchema(validDto);

    expect(schema).toEqual({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Home",
      description: "Welcome to my website.",
      url: "https://example.com",
    });
  });

  it("includes an undefined URL when one is not provided", () => {
    const schema = buildWebPageSchema({
      ...validDto,
      url: undefined,
    });

    expect(schema.url).toBeUndefined();
  });
});
