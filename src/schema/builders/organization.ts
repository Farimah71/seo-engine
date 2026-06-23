import type { SeoDTO } from "../../types.js";

export const buildOrganizationSchema = (dto: SeoDTO) => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: dto.siteName ?? "My App",
  url: dto.url,
});
