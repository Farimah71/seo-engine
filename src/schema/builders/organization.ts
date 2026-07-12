import type { SeoDTO } from "../../types.js";

export const buildOrganizationSchema = (dto: SeoDTO) => ({
  "@context": "https://schema.org",
  "@type": "Organization",

  name: dto.siteName ?? dto.title,

  ...(dto.url && {
    url: dto.url,
  }),

  ...(dto.image && {
    logo: dto.image,
  }),

  ...(dto.sameAs && {
    sameAs: dto.sameAs,
  }),

  ...(dto.contactPoint && {
    contactPoint: {
      "@type": "ContactPoint",
      ...dto.contactPoint,
    },
  }),
});
