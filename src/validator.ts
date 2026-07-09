import { createSeoEngineError } from "./errors.js";
import type { SeoDTO } from "./types.js";

export const validateSeoDTO = (dto: SeoDTO) => {
  if (!dto) {
    throw createSeoEngineError("SEO input is required", "INVALID_INPUT");
  }

  if (!dto.title?.trim()) {
    throw createSeoEngineError("SEO title is required", "INVALID_INPUT");
  }

  return true;
};
