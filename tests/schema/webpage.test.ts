import { describe, expect, it } from "vitest";
import { buildWebPageSchema } from "../../src/schema/builders/webpage";
import { webpageDto } from "../fixtures/webpage-dto";

describe("buildWebPageSchema()", () => {
  it("generates a WebPage schema with all available fields", () => {
    const schema = buildWebPageSchema(webpageDto);

    expect(schema).toEqual({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Home",
      description: "Homepage description",
      url: "https://example.com",
      image: "https://example.com/logo.png",
      isPartOf: {
        "@type": "WebSite",
        "@id": "https://example.com",
      },
      about: {
        "@type": "Thing",
        name: "Technology",
      },
      publisher: {
        "@type": "Organization",
        name: "My App",
      },
    });
  });

  it("omits optional fields when they are not provided", () => {
    const schema = buildWebPageSchema({
      title: "Home",
    });

    expect(schema).toEqual({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Home",
    });
  });
});
