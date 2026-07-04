import { describe, expect, it } from "vitest";
import { buildOrganizationSchema } from "../../src/schema/builders/organization";
import { validDto } from "../fixtures/seo-dto";

describe("buildOrganizationSchema()", () => {
  it("generates an Organization schema using the provided site name", () => {
    const schema = buildOrganizationSchema({
      ...validDto,
      siteName: "SEO Engine",
    });

    expect(schema).toEqual({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "SEO Engine",
      url: "https://example.com",
    });
  });

  it("uses the default site name when one is not provided", () => {
    const schema = buildOrganizationSchema(validDto);

    expect(schema.name).toBe("My App");
  });
});
