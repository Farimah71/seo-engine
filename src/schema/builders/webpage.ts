import type { SeoDTO } from "../../types.js";

export const buildWebPageSchema = (dto: SeoDTO) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: dto.title,
  description: dto.description,
  url: dto.url,
});
