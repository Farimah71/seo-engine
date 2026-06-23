import { validateSeoDTO } from "./validator.js";
import { applyFallbacks } from "./fallbacks.js";
import { scoreSeo } from "./scorer.js";
import { schemaRegistry } from "./schema/index.js";
import { renderMetaTags } from "./renderer.js";
import type { SeoDTO, SeoResult, SeoPlugin } from "./types.js";

export const createSeoEngine = (config?: {
  siteName?: string;
  locale?: string;
  twitterCard?: string;
  plugins?: SeoPlugin[];
  debug?: boolean;
  schemaType?: "WebPage" | "Article" | "Organization";
}) => {
  const settings = {
    siteName: config?.siteName ?? "My App",
    locale: config?.locale ?? "en_US",
    twitterCard: config?.twitterCard ?? "summary_large_image",
  };

  const plugins = config?.plugins ?? [];

  return {
    generate(dto: SeoDTO): SeoResult {
      let processedDto = { ...dto };

      // 1. plugins BEFORE
      for (const plugin of plugins) {
        if (plugin.beforeGenerate) {
          processedDto = plugin.beforeGenerate(processedDto);
        }
      }

      // 2. validation
      validateSeoDTO(processedDto);

      // 3. fallback system
      processedDto = applyFallbacks(processedDto, settings.siteName);

      // 4. core generation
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

      // 5. plugins AFTER
      for (const plugin of plugins) {
        if (plugin.afterGenerate) {
          result = plugin.afterGenerate(result, processedDto);
        }
      }

      // 6: ⭐ SEO scoring
      const seoScore = config?.debug ? scoreSeo(processedDto) : undefined;

      // 7: schema builder
      const schemaBuilder = config?.schemaType
        ? schemaRegistry[config.schemaType]
        : schemaRegistry.WebPage;

      const structuredData = schemaBuilder(processedDto);

      // 8: return final output
      return {
        ...result,
        seoScore,
        structuredData,
        html: renderMetaTags({
          ...result,
          seoScore,
          structuredData,
        }),
      };
    },
  };
};
