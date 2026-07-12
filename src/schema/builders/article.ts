import type { SeoDTO } from "../../types.js";

export const buildArticleSchema = (dto: SeoDTO) => ({
  "@context": "https://schema.org",
  "@type": "Article",

  headline: dto.title,

  ...(dto.description && {
    description: dto.description,
  }),

  ...(dto.url && {
    url: dto.url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": dto.url,
    },
  }),

  ...(dto.image && {
    image: dto.image,
  }),

  ...(dto.author && {
    author: {
      "@type": "Person",
      name: dto.author,
    },
  }),

  ...(dto.publisher && {
    publisher: {
      "@type": "Organization",
      name: dto.publisher,
    },
  }),

  ...(dto.publishedAt && {
    datePublished: dto.publishedAt,
  }),

  ...(dto.modifiedAt && {
    dateModified: dto.modifiedAt,
  }),
});
