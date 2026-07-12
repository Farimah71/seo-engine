import { describe, expect, it } from "vitest";
import { buildOrganizationSchema } from "../../src/schema/builders/organization";
import { organizationDto } from "../fixtures/organization-dto";

describe("buildOrganizationSchema()", () => {
  it("generates an Organization schema with available fields", () => {
    const schema = buildOrganizationSchema(organizationDto);

    expect(schema).toEqual({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "My Company",
      url: "https://example.com",
      logo: "https://example.com/logo.png",
    });
  });

  it("uses title as fallback name when siteName is not provided", () => {
    const schema = buildOrganizationSchema({
      title: "My Company",
    });

    expect(schema).toEqual({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "My Company",
    });
  });
});
