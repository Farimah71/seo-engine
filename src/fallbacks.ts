import type { SeoDTO } from "./types.js";

export const applyFallbacks = (dto: SeoDTO): SeoDTO => {
  return {
    ...dto,

    url: dto.url ?? "",
    image: dto.image ?? "",
  };
};
