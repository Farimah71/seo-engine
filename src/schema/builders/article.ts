import type { SeoDTO } from "../../types.js";

export const buildArticleSchema = (dto: SeoDTO) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: dto.title,
  description: dto.description,
  url: dto.url,
  image: dto.image,
});
