import type { SeoDTO } from "../../src/types.js";

export const organizationDto: SeoDTO = {
  title: "My Company",
  siteName: "My Company",
  url: "https://example.com",
  image: "https://example.com/logo.png",

  sameAs: [
    "https://twitter.com/mycompany",
    "https://www.linkedin.com/company/mycompany",
  ],

  contactPoint: {
    telephone: "+1-555-123456",
    contactType: "customer support",
  },
};
