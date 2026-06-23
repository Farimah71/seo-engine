import type { SeoDTO, SeoResult, SeoPlugin } from "./types.js";

export const createSeoEngine = (config?: {
  siteName?: string;
  locale?: string;
  twitterCard?: string;
  plugins?: SeoPlugin[];
}) => {
  const settings = {
    siteName: config?.siteName ?? "My App",
    locale: config?.locale ?? "en_US",
    twitterCard: config?.twitterCard ?? "summary_large_image",
  };

  const plugins = config?.plugins ?? [];

  return {
    generate(dto: SeoDTO): SeoResult {
      // STEP 1: run before hooks
      let processedDto = { ...dto };

      for (const plugin of plugins) {
        if (plugin.beforeGenerate) {
          processedDto = plugin.beforeGenerate(processedDto);
        }
      }

      // STEP 2: core generation
      let result: SeoResult = {
        title: `${processedDto.title} | ${settings.siteName}`,

        meta: {
          description: processedDto.description,
        },

        link: {
          canonical: processedDto.url ?? "",
        },

        openGraph: {
          "og:title": processedDto.title,
          "og:description": processedDto.description,
          "og:url": processedDto.url ?? "",
          "og:site_name": settings.siteName,
          "og:locale": settings.locale,
          "og:image": processedDto.image ?? "",
        },

        twitter: {
          "twitter:card": settings.twitterCard,
          "twitter:title": processedDto.title,
          "twitter:description": processedDto.description,
          "twitter:image": processedDto.image ?? "",
        },
      };

      // STEP 3: run after hooks
      for (const plugin of plugins) {
        if (plugin.afterGenerate) {
          result = plugin.afterGenerate(result, processedDto);
        }
      }

      return result;
    },
  };
};
