import { describe, expect, it } from "vitest";
import { buildOrganizationSchema } from "../../src/schema/builders/organization";
import { organizationDto } from "../fixtures/organization-dto";

describe("buildOrganizationSchema()", () => {
  it("generates an Organization schema with all available fields", () => {
    const schema = buildOrganizationSchema(organizationDto);

    expect(schema).toEqual({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "My Company",
      url: "https://example.com",
      logo: "https://example.com/logo.png",
      sameAs: [
        "https://twitter.com/mycompany",
        "https://www.linkedin.com/company/mycompany",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+1-555-123456",
        contactType: "customer support",
      },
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
