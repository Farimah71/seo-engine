import type { SeoDTO, SeoResult } from "./types.js";

export const createSeoEngine = () => {
  return {
    generate(dto: SeoDTO): SeoResult {
      return {
        title: dto.title,

        meta: {
          description: dto.description,
        },

        link: {
          canonical: dto.url ?? "",
        },

        openGraph: {
          "og:title": dto.title,
          "og:description": dto.description,
          "og:image": dto.image ?? "",
        },

        twitter: {
          "twitter:card": "summary_large_image",
          "twitter:title": dto.title,
          "twitter:description": dto.description,
        },
      };
    },
  };
};
