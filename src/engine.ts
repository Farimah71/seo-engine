import { validateSeoDTO } from "./validator.js";
import { applyFallbacks } from "./fallbacks.js";
import { scoreSeo } from "./scorer.js";
import { schemaRegistry, SchemaTypes } from "./schema/index.js";
import { renderMetaTags } from "./renderer.js";
import type { SeoDTO, SeoResult, SeoEngineConfig, SeoEngine } from "./types.js";

export const createSeoEngine = (config: SeoEngineConfig = {}): SeoEngine => {
  const defaults = {
    siteName: config.siteName ?? "My App",
    locale: config.locale ?? "en_US",
    twitterCard: config.twitterCard ?? "summary_large_image",
  };

  const plugins = config.plugins ?? [];
  const sortedPlugins = [...plugins].sort(
    (a, b) => (a.priority ?? 0) - (b.priority ?? 0),
  );

  const debug = config.debug ?? false;

  return {
    generate(dto: SeoDTO): SeoResult {
      let processedDto = { ...dto };

      // 1. plugins BEFORE
      for (const plugin of sortedPlugins) {
        if (plugin.beforeGenerate) {
          processedDto = plugin.beforeGenerate(processedDto, defaults);
        }
      }

      // 2. validation
      validateSeoDTO(processedDto);

      // 3. fallback system
      processedDto = applyFallbacks(processedDto);

      // 4. core generation
      let result: SeoResult = {
        title: `${processedDto.title} | ${defaults.siteName}`,

        meta: {
          ...(processedDto.description && {
            description: processedDto.description,
          }),
        },

        link: {
          ...(processedDto.url && {
            canonical: processedDto.url,
          }),
        },

        openGraph: {
          "og:title": processedDto.title,
          "og:site_name": defaults.siteName,
          "og:locale": defaults.locale,
          ...(processedDto.description && {
            "og:description": processedDto.description,
          }),
          ...(processedDto.url && {
            "og:url": processedDto.url,
          }),
          ...(processedDto.image && {
            "og:image": processedDto.image,
          }),
        },

        twitter: {
          "twitter:card": defaults.twitterCard,
          "twitter:title": processedDto.title,
          ...(processedDto.description && {
            "twitter:description": processedDto.description,
          }),
          ...(processedDto.image && {
            "twitter:image": processedDto.image,
          }),
        },
      };

      // 5. plugins AFTER
      for (const plugin of sortedPlugins) {
        if (plugin.afterGenerate) {
          result = plugin.afterGenerate(result, processedDto, defaults);
        }
      }

      // 6: ⭐ SEO scoring
      const seoScore = debug ? scoreSeo(processedDto) : undefined;

      // 7: schema builder
      const schemaBuilder =
        config.schemaBuilder ??
        schemaRegistry[config.schemaType ?? SchemaTypes.WebPage];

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
