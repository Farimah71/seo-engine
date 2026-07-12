import type { SeoDTO } from "../../types.js";

export const buildWebPageSchema = (dto: SeoDTO) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",

  name: dto.title,

  ...(dto.description && {
    description: dto.description,
  }),

  ...(dto.url && {
    url: dto.url,
  }),

  ...(dto.image && {
    image: dto.image,
  }),

  ...(dto.parentUrl && {
    isPartOf: {
      "@type": "WebSite",
      "@id": dto.parentUrl,
    },
  }),

  ...(dto.about && {
    about: {
      "@type": "Thing",
      name: dto.about,
    },
  }),

  ...(dto.publisher && {
    publisher: {
      "@type": "Organization",
      name: dto.publisher,
    },
  }),
});
