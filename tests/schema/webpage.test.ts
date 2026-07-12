import { describe, expect, it } from "vitest";
import { buildWebPageSchema } from "../../src/schema/builders/webpage";
import { webpageDto } from "../fixtures/webpage-dto";
import type { SeoDTO } from "../../src/types";

describe("buildWebPageSchema()", () => {
  it("generates a WebPage schema with available fields", () => {
    const schema = buildWebPageSchema(webpageDto);

    expect(schema).toEqual({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Home",
      description: "Homepage description",
      url: "https://example.com",
      image: "https://example.com/logo.png",
      publisher: {
        "@type": "Organization",
        name: "My App",
      },
    });
  });

  it("omits optional fields when they are not provided", () => {
    const dto: SeoDTO = {
      title: "Home",
    };

    const schema = buildWebPageSchema(dto);

    expect(schema).toEqual({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Home",
    });
  });
});
