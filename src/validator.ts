import type { SeoDTO } from "./types.js";

export const validateSeoDTO = (dto: SeoDTO) => {
  if (!dto.title) {
    throw new Error("SEO Engine: 'title' is required");
  }

  if (!dto.description) {
    throw new Error("SEO Engine: 'description' is required");
  }
};
