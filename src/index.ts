import type { SeoDTO, SeoResult } from "./types.js";

const defaultSeo = {
  siteName: "My App",
  locale: "en_US",
  twitterCard: "summary_large_image",
};

export const createSeoEngine = (config?: Partial<typeof defaultSeo>) => {
  const settings = {
    siteName: config?.siteName ?? "My App",
    locale: config?.locale ?? "en_US",
    twitterCard: config?.twitterCard ?? "summary_large_image",
  };

  return {
    generate(dto: SeoDTO): SeoResult {
      const title = dto.title;
      const description = dto.description;

      const url = dto.url ?? "";

      return {
        title: `${title} | ${settings.siteName}`,

        meta: {
          description,
          viewport: "width=device-width, initial-scale=1",
        },

        link: {
          canonical: url,
        },

        openGraph: {
          "og:title": title,
          "og:description": description,
          "og:url": url,
          "og:site_name": settings.siteName,
          "og:locale": settings.locale,
          "og:image": dto.image ?? "",
        },

        twitter: {
          "twitter:card": settings.twitterCard,
          "twitter:title": title,
          "twitter:description": description,
          "twitter:image": dto.image ?? "",
        },
      };
    },
  };
};
