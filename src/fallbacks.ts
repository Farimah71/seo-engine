import type { SeoDTO } from "./types.js";

export const applyFallbacks = (dto: SeoDTO, siteName: string): SeoDTO => {
  return {
    ...dto,

    title: dto.title ?? siteName,

    description: dto.description ?? `Explore ${dto.title ?? siteName}`,

    url: dto.url ?? "",
    image: dto.image ?? "",
  };
};
